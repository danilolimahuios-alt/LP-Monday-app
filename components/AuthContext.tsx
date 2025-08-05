"use client";

import { createContext, useContext, useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface User {
  id: string;
  email: string;
  name?: string;
  temp_signup?: boolean;
  teamId?: string;
  onboarding_completed?: boolean;
  user_metadata?: {
    name?: string;
    onboarding_completed?: boolean;
  };
}

interface Team {
  id: string;
  name: string;
  mainGoal: string;
  teamSize: string;
  ownerId: string;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  team: Team | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  serverHealthy: boolean;
  accessToken: string | null;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  quickSignUp: (email: string) => Promise<void>;
  saveOnboarding: (data: OnboardingData) => Promise<void>;
  signOut: () => void;
  refreshProfile: () => Promise<void>;
  checkServerHealth: () => Promise<boolean>;
  checkEmailExists: (email: string) => Promise<boolean>;
}

interface OnboardingData {
  teamName: string;
  mainGoal: string;
  teamSize: string;
  inviteEmails: string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [team, setTeam] = useState<Team | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [serverHealthy, setServerHealthy] = useState(true);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-91132be8`;
  
  // Debug info - only log if in development
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    console.log('AuthContext initialized:', {
      projectId: projectId ? 'present' : 'missing',
      publicAnonKey: publicAnonKey ? 'present' : 'missing',
      baseUrl
    });
  }

  useEffect(() => {
    // Periodic profile refresh when user is authenticated
    let profileRefreshInterval: NodeJS.Timeout | null = null;

    const startProfileRefresh = () => {
      if (profileRefreshInterval) {
        clearInterval(profileRefreshInterval);
      }

      // Refresh profile every 5 minutes when authenticated
      profileRefreshInterval = setInterval(() => {
        if (accessToken && serverHealthy) {
          if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
            console.log('Periodic profile refresh triggered');
          }
          refreshProfile().catch((error) => {
            console.warn('Periodic profile refresh failed:', error);
          });
        }
      }, 5 * 60 * 1000); // 5 minutes
    };

    if (accessToken && serverHealthy) {
      startProfileRefresh();
    }

    return () => {
      if (profileRefreshInterval) {
        clearInterval(profileRefreshInterval);
      }
    };
  }, [accessToken, serverHealthy]);

  useEffect(() => {
    // Health check with retry and detailed logging
    const checkServerHealth = async (retryCount = 0) => {
      const maxRetries = 2; // Reduced retries for faster feedback
      const retryDelay = 2000 * (retryCount + 1); // 2s, 4s
      
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log(`=== Server Health Check (Attempt ${retryCount + 1}/${maxRetries + 1}) ===`);
        console.log('Health check URL:', `${baseUrl}/health`);
      }
      
      // Validate required environment variables
      if (!projectId || !publicAnonKey) {
        if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
          console.error('❌ Missing required environment variables');
          console.error('Project ID:', projectId ? 'present' : 'MISSING');
          console.error('Public Anon Key:', publicAnonKey ? 'present' : 'MISSING');
        }
        setServerHealthy(false);
        return false;
      }
      
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000); // Reduced to 8s timeout
        
        const response = await fetch(`${baseUrl}/health`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (response.ok) {
          const data = await response.json();
          if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
            console.log('✅ Server health check: SUCCESS', data);
          }
          setServerHealthy(true);
          localStorage.removeItem('server_health_failed');
          return true;
        } else {
          if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
            console.error('❌ Server health check: HTTP ERROR');
            console.error('Status:', response.status, response.statusText);
          }
          
          // Try to get response body for more details
          let responseBody = '';
          try {
            responseBody = await response.text();
            console.error('Response body:', responseBody);
          } catch (bodyError) {
            console.error('Could not read response body:', bodyError.message);
          }
          
          // Special handling for 401 errors
          if (response.status === 401) {
            console.error('401 Unauthorized - this may indicate:');
            console.error('1. Invalid or missing API key');
            console.error('2. Server requiring different authentication');
            console.error('3. Supabase Edge Functions configuration issue');
            
            // Try a simple connectivity test
            try {
              console.log('Attempting simple connectivity test...');
              const simpleResponse = await fetch(`https://${projectId}.supabase.co/functions/v1/`, {
                method: 'GET',
                signal: controller.signal
              });
              console.log('Simple connectivity test status:', simpleResponse.status);
            } catch (connectError) {
              console.error('Simple connectivity test failed:', connectError.message);
            }
          }
          
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
      } catch (error) {
        console.error('❌ Server health check: NETWORK ERROR');
        console.error('Error type:', error.name);
        console.error('Error message:', error.message);
        
        if (error.name === 'AbortError') {
          console.error('Health check timed out (10s)');
        } else if (error.name === 'TypeError' && error.message.includes('fetch')) {
          console.error('Network connectivity issue - check if server is running');
        }
        
        // Update server health status
        setServerHealthy(false);
        
        // Retry logic
        if (retryCount < maxRetries) {
          console.log(`Retrying health check in ${retryDelay}ms...`);
          setTimeout(() => checkServerHealth(retryCount + 1), retryDelay);
          return false;
        } else {
          console.error('🚨 All health check attempts failed. Server may be down.');
          console.error('The application will continue but may have limited functionality.');
          console.error('');
          console.error('💡 Possible solutions:');
          console.error('1. Check if Supabase project is active and deployed');
          console.error('2. Verify environment variables (SUPABASE_URL, SUPABASE_ANON_KEY)');
          console.error('3. Check if Edge Functions are properly deployed');
          console.error('4. Verify API keys have correct permissions');
          
          // Set a flag to indicate server issues
          localStorage.setItem('server_health_failed', 'true');
        }
        
        return false;
      }
    };

    // Run health check
    checkServerHealth();

    // Check for existing session
    const token = localStorage.getItem('access_token');
    if (token) {
      setAccessToken(token);
      refreshProfile();
    } else {
      setIsLoading(false);
    }
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    try {
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log(`AuthContext: Attempting signup for ${email}`);
      }
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout
      
      const response = await fetch(`${baseUrl}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email, password, name }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      const data = await response.json();
      
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log('AuthContext: Signup response:', response.ok ? 'success' : 'error', data);
      }
      
      if (!response.ok) {
        // Enhanced error handling for user already exists
        let errorMessage = data.error || 'Erro no cadastro';
        
        if (errorMessage.includes('already been registered') || 
            errorMessage.includes('already registered') ||
            errorMessage.includes('já está cadastrado') ||
            errorMessage.includes('User already registered') ||
            errorMessage.includes('email_exists') ||
            errorMessage.includes('A user with this email address has already been registered')) {
          
          // Create a special error object to indicate user already exists
          const userExistsError = new Error('Este e-mail já possui uma conta. Faça login para continuar.');
          userExistsError.name = 'UserAlreadyExistsError';
          (userExistsError as any).email = email;
          (userExistsError as any).code = 'email_exists';
          throw userExistsError;
        }
        
        throw new Error(errorMessage);
      }

      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log('AuthContext: Signup successful, attempting signin');
      }
      
      // After signup, sign in to get access token
      await signIn(email, password);
    } catch (error) {
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.error('AuthContext: Signup error:', error);
      }
      
      if (error.name === 'AbortError') {
        setServerHealthy(false);
        throw new Error('Tempo limite esgotado. Servidor pode estar indisponível.');
      } else if (error.name === 'TypeError' && error.message.includes('fetch')) {
        setServerHealthy(false);
        throw new Error('Erro de conexão. Verifique sua internet ou se o servidor está funcionando.');
      }
      
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log(`AuthContext: Attempting signin for ${email}`);
      }
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout
      
      const response = await fetch(`${baseUrl}/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email, password }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      const data = await response.json();
      
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log('AuthContext: Signin response:', response.ok ? 'success' : 'error', {
          status: response.status,
          hasToken: !!data.access_token,
          hasUser: !!data.user,
          error: data.error,
          debug: data.debug
        });
      }
      
      if (!response.ok) {
        // Enhanced error with debug info
        let errorMessage = data.error || 'Erro no login';
        
        if (data.debug) {
          if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
            console.log('Debug info from server:', data.debug);
          }
          
          // For test user, provide more specific guidance
          if (email === 'test@workflow.com' && data.debug.originalError) {
            errorMessage += ' (Tente resetar o usuário de teste)';
          }
        }
        
        throw new Error(errorMessage);
      }

      if (!data.access_token) {
        throw new Error('Token de acesso não recebido');
      }

      setAccessToken(data.access_token);
      setUser(data.user);
      localStorage.setItem('access_token', data.access_token);
      
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log('AuthContext: Signin successful, user set:', data.user.email);
      }
      
      // Mark server as healthy since signin worked
      setServerHealthy(true);
      
      // Get full profile
      await refreshProfile();
    } catch (error) {
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.error('AuthContext: Signin error:', error);
      }
      
      if (error.name === 'AbortError') {
        setServerHealthy(false);
        throw new Error('Tempo limite esgotado. Servidor pode estar indisponível.');
      } else if (error.name === 'TypeError' && error.message.includes('fetch')) {
        setServerHealthy(false);
        throw new Error('Erro de conexão. Verifique sua internet ou se o servidor está funcionando.');
      }
      
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const quickSignUp = async (email: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${baseUrl}/quick-signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Erro no cadastro rápido');
      }

      setAccessToken(data.access_token);
      setUser(data.user);
      localStorage.setItem('access_token', data.access_token);
    } catch (error) {
      console.error('Quick signup error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const saveOnboarding = async (data: OnboardingData) => {
    if (!accessToken) {
      throw new Error('Usuário não autenticado');
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${baseUrl}/onboarding`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Erro ao salvar onboarding');
      }

      // Refresh profile to get updated data
      await refreshProfile();
      return result;
    } catch (error) {
      console.error('Save onboarding error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const refreshProfile = async (retryCount = 0) => {
    const maxRetries = 2;
    
    if (!accessToken) {
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log('AuthContext: No access token for profile refresh');
      }
      setIsLoading(false);
      return;
    }

    if (!serverHealthy && retryCount === 0) {
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log('AuthContext: Skipping profile refresh - server unhealthy');
      }
      setIsLoading(false);
      return;
    }

    try {
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log(`AuthContext: Refreshing profile (attempt ${retryCount + 1}/${maxRetries + 1})`);
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout for profile
      
      const response = await fetch(`${baseUrl}/profile`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      // Try to parse response data
      let data;
      try {
        data = await response.json();
      } catch (parseError) {
        console.error('Failed to parse profile response as JSON:', parseError);
        throw new Error('Resposta inválida do servidor');
      }

      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        console.log('AuthContext: Profile refresh response:', {
          status: response.status,
          ok: response.ok,
          hasUser: !!data?.user,
          hasTeam: !!data?.team,
          error: data?.error,
          debug: data?.debug
        });
      }
      
      if (response.ok) {
        if (data.user) {
          setUser(data.user);
          if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
            console.log('AuthContext: User profile updated:', data.user.email);
          }
        } else {
          console.warn('Profile refresh succeeded but no user data received');
        }
        
        if (data.team) {
          setTeam(data.team);
          if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
            console.log('AuthContext: Team data updated:', data.team.name);
          }
        }

        // Mark server as healthy since profile refresh worked
        setServerHealthy(true);
        
        // If we had a message (like profile created from auth data), log it
        if (data.message && typeof window !== 'undefined' && window.location.hostname === 'localhost') {
          console.log('Profile refresh message:', data.message);
        }
      } else {
        const errorMessage = data?.error || `HTTP ${response.status}: ${response.statusText}`;
        
        // Handle specific error cases
        if (response.status === 401) {
          console.log('AuthContext: Invalid/expired token detected, signing out');
          signOut();
          return;
        } else if (response.status === 404) {
          console.warn('Profile not found - user may need to complete registration');
          // Don't retry 404 errors
          throw new Error(errorMessage);
        } else if (response.status >= 500) {
          console.error('Server error during profile refresh');
          setServerHealthy(false);
          
          // Retry server errors
          if (retryCount < maxRetries) {
            const retryDelay = 2000 * (retryCount + 1); // 2s, 4s
            console.log(`Retrying profile refresh in ${retryDelay}ms...`);
            setTimeout(() => refreshProfile(retryCount + 1), retryDelay);
            return;
          }
        }
        
        throw new Error(errorMessage);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      
      if (error.name === 'AbortError') {
        console.error('Profile refresh timed out (10s)');
        setServerHealthy(false);
        
        // Retry timeout errors
        if (retryCount < maxRetries) {
          const retryDelay = 3000 * (retryCount + 1);
          console.log(`Retrying profile refresh after timeout in ${retryDelay}ms...`);
          setTimeout(() => refreshProfile(retryCount + 1), retryDelay);
          return;
        }
      } else if (error.name === 'TypeError' && error.message.includes('fetch')) {
        console.error('Network error during profile refresh');
        setServerHealthy(false);
        
        // Retry network errors
        if (retryCount < maxRetries) {
          const retryDelay = 2000 * (retryCount + 1);
          console.log(`Retrying profile refresh after network error in ${retryDelay}ms...`);
          setTimeout(() => refreshProfile(retryCount + 1), retryDelay);
          return;
        }
      }
      
      console.error('AuthContext: Profile refresh error:', errorMessage);
      
      // Don't sign out on network errors - keep the user logged in
      // Only sign out on explicit 401 errors handled above
    } finally {
      // Only set loading to false if this is not a retry
      if (retryCount === 0) {
        setIsLoading(false);
      }
    }
  };

  const signOut = () => {
    setUser(null);
    setTeam(null);
    setAccessToken(null);
    localStorage.removeItem('access_token');
    setIsLoading(false);
  };

  // Expose health check function
  const manualHealthCheck = async () => {
    console.log('=== Manual Health Check Requested ===');
    
    if (!projectId || !publicAnonKey) {
      console.error('❌ Cannot perform health check - missing environment variables');
      setServerHealthy(false);
      return false;
    }
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    try {
      console.log('Making manual health check request...');
      console.log('URL:', `${baseUrl}/health`);
      console.log('Authorization header:', `Bearer ${publicAnonKey.substring(0, 20)}...`);
      
      const response = await fetch(`${baseUrl}/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      console.log('Manual health check response:', {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries())
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Manual health check: SUCCESS', data);
        setServerHealthy(true);
        localStorage.removeItem('server_health_failed');
        return true;
      } else {
        const errorText = await response.text();
        console.error('❌ Manual health check: HTTP ERROR');
        console.error('Status:', response.status, response.statusText);
        console.error('Response:', errorText);
        
        if (response.status === 401) {
          console.error('🔑 Authorization issue detected');
          console.error('This could indicate:');
          console.error('- Invalid API key');
          console.error('- Server configuration problem');
          console.error('- Edge Functions deployment issue');
        }
        
        setServerHealthy(false);
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
    } catch (error) {
      console.error('❌ Manual health check: FAILED', error);
      console.error('Error details:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      setServerHealthy(false);
      return false;
    }
  };

  // Function to check if email already exists
  const checkEmailExists = async (email: string): Promise<boolean> => {
    if (!serverHealthy) {
      return false; // If server is down, we can't check
    }

    try {
      // Use the signin endpoint with a dummy password to check if user exists
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch(`${baseUrl}/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email, password: 'dummy-password-check' }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      // If we get a 400 with credentials error, user exists but password is wrong
      if (response.status === 400) {
        const data = await response.json();
        if (data.error && (
          data.error.includes('incorretos') || 
          data.error.includes('Invalid login credentials') ||
          data.error.includes('incorrect')
        )) {
          return true; // User exists but password is wrong
        }
      }

      return false; // User doesn't exist or other error
    } catch (error) {
      // On network errors, assume user doesn't exist
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        team,
        isLoading,
        isAuthenticated: !!user && !!accessToken,
        serverHealthy,
        accessToken,
        signUp,
        signIn,
        quickSignUp,
        saveOnboarding,
        signOut,
        refreshProfile,
        checkServerHealth: manualHealthCheck,
        checkEmailExists,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
}