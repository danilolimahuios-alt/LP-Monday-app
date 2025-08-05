import { Hono } from 'npm:hono';
import { logger } from 'npm:hono/logger';
import { cors } from 'npm:hono/cors';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Only enable logger in development - reduce noise in production
if (Deno.env.get('ENVIRONMENT') === 'development') {
  app.use('*', logger());
}

// Create Supabase clients
const supabaseAdmin = createClient(
  Deno.env.get('SUPABASE_URL') || '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''
);

const supabaseAnon = createClient(
  Deno.env.get('SUPABASE_URL') || '',
  Deno.env.get('SUPABASE_ANON_KEY') || ''
);

// Environment validation
const requiredEnvVars = ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'SUPABASE_ANON_KEY'];
const missingVars = requiredEnvVars.filter(varName => !Deno.env.get(varName));

if (missingVars.length > 0) {
  console.error('Missing required environment variables:', missingVars);
}

// Health check - simplified
app.get('/make-server-91132be8/health', (c) => {
  try {
    return c.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      server: 'Hono/Deno Edge Function',
      version: '1.0.0'
    });
  } catch (error) {
    return c.json({ 
      status: 'error', 
      error: 'Health check failed',
      timestamp: new Date().toISOString()
    }, 500);
  }
});

// User signup
app.post('/make-server-91132be8/signup', async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name } = body;

    if (!email || !password || !name) {
      return c.json({ error: 'Email, password e nome são obrigatórios' }, 400);
    }

    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      email_confirm: true
    });

    if (error) {
      return c.json({ error: error.message }, 400);
    }

    if (!data.user) {
      return c.json({ error: 'Erro na criação da conta' }, 400);
    }

    // Store user profile in KV store
    const userProfile = {
      id: data.user.id,
      email: data.user.email,
      name,
      created_at: new Date().toISOString(),
      user_metadata: { name },
    };
    
    await kv.set(`user:${data.user.id}`, userProfile);

    return c.json({ 
      user: {
        id: data.user.id,
        email: data.user.email,
        name,
        user_metadata: { name }
      }
    });
  } catch (error) {
    console.error('Signup error:', error.message);
    return c.json({ error: 'Erro interno do servidor durante criação de usuário' }, 500);
  }
});

// User signin with comprehensive validation and detailed logging
app.post('/make-server-91132be8/signin', async (c) => {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    if (!email || !password) {
      console.log('Signin attempt with missing credentials');
      return c.json({ 
        error: 'Email e senha são obrigatórios',
        details: { email: !!email, password: !!password }
      }, 400);
    }

    console.log('=== Enhanced Signin Attempt ===');
    console.log('Email:', email);
    console.log('Password length:', password.length);
    console.log('Timestamp:', new Date().toISOString());

    let userExistsData = null;
    let validationResults = {
      userExists: false,
      emailConfirmed: false,
      userActive: false,
      lastSignIn: null,
      createdAt: null
    };

    // Pre-validation: Check if user exists and get details
    try {
      const { data: users, error: listError } = await supabaseAdmin.auth.admin.listUsers();
      if (!listError && users?.users) {
        userExistsData = users.users.find(u => u.email === email);
        if (userExistsData) {
          validationResults = {
            userExists: true,
            emailConfirmed: !!userExistsData.email_confirmed_at,
            userActive: !userExistsData.banned_until,
            lastSignIn: userExistsData.last_sign_in_at,
            createdAt: userExistsData.created_at,
            providers: userExistsData.identities?.map(i => i.provider) || ['email']
          };
          console.log('Pre-validation results:', validationResults);
        } else {
          console.log('❌ User does not exist in Supabase');
          return c.json({ 
            error: 'Usuário não encontrado. Verifique o e-mail ou crie uma conta.',
            code: 'user_not_found',
            suggestion: 'Clique em "Criar conta" ou verifique se o e-mail está correto'
          }, 404);
        }
      }
    } catch (listError) {
      console.log('Could not validate user existence:', listError.message);
    }

    // If user doesn't exist, return early
    if (!validationResults.userExists) {
      return c.json({ 
        error: 'Usuário não encontrado',
        code: 'user_not_found',
        details: 'Nenhum usuário encontrado com este e-mail'
      }, 404);
    }

    // If user exists but email not confirmed
    if (!validationResults.emailConfirmed) {
      console.log('⚠️ User exists but email not confirmed');
      return c.json({ 
        error: 'E-mail não confirmado. Verifique sua caixa de entrada.',
        code: 'email_not_confirmed',
        suggestion: 'Clique no link de confirmação enviado para seu e-mail'
      }, 400);
    }

    // Attempt signin with enhanced error handling
    console.log('✅ User validation passed, attempting authentication...');
    const { data, error } = await supabaseAnon.auth.signInWithPassword({
      email,
      password,
    });

    console.log('Authentication result:');
    console.log('- Error:', error?.message || 'none');
    console.log('- Error status:', error?.status || 'none');
    console.log('- Has user:', !!data?.user);
    console.log('- Has session:', !!data?.session);
    console.log('- Has access token:', !!data?.session?.access_token);

    if (error) {
      console.log('🚨 Authentication failed:', {
        message: error.message,
        status: error.status,
        code: error.__isAuthError
      });

      // Enhanced error mapping with specific suggestions
      let userMessage = 'Erro na autenticação';
      let errorCode = 'auth_failed';
      let suggestion = 'Verifique suas credenciais e tente novamente';

      if (error.message.includes('Invalid login credentials')) {
        userMessage = 'E-mail ou senha incorretos. Verifique suas credenciais.';
        errorCode = 'invalid_credentials';
        suggestion = 'Verifique se a senha está correta ou clique em "Esqueci minha senha"';
      } else if (error.message.includes('Email not confirmed')) {
        userMessage = 'E-mail não confirmado. Verifique sua caixa de entrada.';
        errorCode = 'email_not_confirmed';
        suggestion = 'Procure por um e-mail de confirmação em sua caixa de entrada';
      } else if (error.message.includes('Too many requests')) {
        userMessage = 'Muitas tentativas. Tente novamente em alguns minutos.';
        errorCode = 'rate_limited';
        suggestion = 'Aguarde alguns minutos antes de tentar novamente';
      } else if (error.message.includes('signup_disabled')) {
        userMessage = 'Conta desabilitada. Entre em contato com o suporte.';
        errorCode = 'account_disabled';
        suggestion = 'Entre em contato com o administrador do sistema';
      }
      
      return c.json({ 
        error: userMessage,
        code: errorCode,
        suggestion: suggestion,
        debug: {
          originalError: error.message,
          email: email,
          timestamp: new Date().toISOString(),
          userExists: validationResults.userExists,
          emailConfirmed: validationResults.emailConfirmed,
          lastSignIn: validationResults.lastSignIn
        }
      }, 400);
    }

    if (!data.user) {
      console.log('❌ No user data returned despite no error');
      return c.json({ 
        error: 'Erro na autenticação - dados de usuário não recebidos',
        code: 'no_user_data',
        suggestion: 'Tente fazer login novamente'
      }, 500);
    }

    if (!data.session) {
      console.log('❌ No session created');
      return c.json({ 
        error: 'Erro na criação da sessão',
        code: 'no_session',
        suggestion: 'Tente fazer login novamente'
      }, 500);
    }

    if (!data.session.access_token) {
      console.log('❌ No access token in session');
      return c.json({ 
        error: 'Token de acesso não criado',
        code: 'no_token',
        suggestion: 'Tente fazer login novamente'
      }, 500);
    }

    console.log('✅ User signed in successfully:', data.user.id);

    // Get/create user profile from KV store
    let userProfile = await kv.get(`user:${data.user.id}`);
    
    if (!userProfile) {
      console.log('Creating user profile in KV store');
      userProfile = {
        id: data.user.id,
        email: data.user.email,
        name: data.user.user_metadata?.name || data.user.email?.split('@')[0],
        user_metadata: data.user.user_metadata || {},
        created_at: data.user.created_at,
        last_sign_in: new Date().toISOString()
      };
      await kv.set(`user:${data.user.id}`, userProfile);
    } else {
      // Update last sign in
      userProfile.last_sign_in = new Date().toISOString();
      await kv.set(`user:${data.user.id}`, userProfile);
    }

    console.log('✅ Login successful, returning user data');
    console.log('Session expires at:', data.session.expires_at);

    return c.json({
      success: true,
      access_token: data.session.access_token,
      expires_at: data.session.expires_at,
      user: userProfile,
      session_info: {
        type: data.session.token_type,
        expires_in: data.session.expires_in
      }
    });

  } catch (error) {
    console.error('🚨 Signin critical error:', error.message);
    console.error('Error stack:', error.stack);
    return c.json({ 
      error: 'Erro interno do servidor durante login',
      code: 'server_error',
      details: error.message,
      suggestion: 'Tente novamente em alguns minutos ou entre em contato com o suporte'
    }, 500);
  }
});

// Get user profile with enhanced error handling
app.get('/make-server-91132be8/profile', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      console.log('Profile request missing access token');
      return c.json({ error: 'Token de acesso necessário' }, 401);
    }

    console.log('=== Profile Request ===');
    console.log('Token length:', accessToken.length);
    console.log('Token prefix:', accessToken.substring(0, 20) + '...');

    // Validate token with Supabase
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(accessToken);
    
    if (authError) {
      console.log('Token validation error:', authError.message);
      return c.json({ 
        error: 'Token inválido ou expirado',
        debug: { 
          originalError: authError.message,
          timestamp: new Date().toISOString()
        }
      }, 401);
    }

    if (!user?.id) {
      console.log('No user ID found in token');
      return c.json({ error: 'Token não contém dados válidos de usuário' }, 401);
    }

    console.log('Token validation successful for user:', user.id);

    // Get user data from KV store
    const userData = await kv.get(`user:${user.id}`);
    console.log('KV store user data:', userData ? 'found' : 'not found');
    
    if (!userData) {
      console.log('User data not found in KV store for:', user.id);
      
      // Create basic user data from Supabase user info
      const basicUserData = {
        id: user.id,
        email: user.email,
        name: user.user_metadata?.name || user.email?.split('@')[0],
        user_metadata: user.user_metadata || {},
        created_at: user.created_at,
        onboarding_completed: !!user.user_metadata?.onboarding_completed
      };

      // Store it for future use
      await kv.set(`user:${user.id}`, basicUserData);
      console.log('Created basic user data in KV store');

      return c.json({
        user: basicUserData,
        team: null,
        message: 'Profile created from authentication data'
      });
    }

    // Get team data if user has a team
    let teamData = null;
    if (userData.teamId) {
      teamData = await kv.get(`team:${userData.teamId}`);
      console.log('Team data:', teamData ? `found (${teamData.name})` : 'not found');
    }

    console.log('Profile request successful');

    return c.json({
      user: userData,
      team: teamData,
    });
  } catch (error) {
    console.error('Profile unexpected error:', error.message);
    console.error('Error stack:', error.stack);
    return c.json({ 
      error: 'Erro interno do servidor ao buscar perfil',
      debug: {
        originalError: error.message,
        timestamp: new Date().toISOString()
      }
    }, 500);
  }
});

// Save onboarding data
app.post('/make-server-91132be8/onboarding', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'Token de acesso necessário' }, 401);
    }

    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(accessToken);
    
    if (authError || !user?.id) {
      return c.json({ error: 'Token inválido' }, 401);
    }

    const body = await c.req.json();
    const { teamName, mainGoal, teamSize, inviteEmails } = body;

    // Create team data
    const teamId = crypto.randomUUID();
    const teamData = {
      id: teamId,
      name: teamName,
      mainGoal,
      teamSize,
      ownerId: user.id,
      created_at: new Date().toISOString(),
    };

    // Save team data
    await kv.set(`team:${teamId}`, teamData);
    
    // Update user with team reference
    const userData = await kv.get(`user:${user.id}`) || {};
    await kv.set(`user:${user.id}`, {
      ...userData,
      teamId,
      onboarding_completed: true,
      onboarding_completed_at: new Date().toISOString(),
      user_metadata: {
        ...userData.user_metadata,
        onboarding_completed: true,
      }
    });

    // Process invite emails if provided
    const invites = [];
    if (inviteEmails && inviteEmails.length > 0) {
      for (const email of inviteEmails.filter(e => e.trim())) {
        const inviteId = crypto.randomUUID();
        const inviteData = {
          id: inviteId,
          teamId,
          email: email.trim(),
          invitedBy: user.id,
          status: 'pending',
          created_at: new Date().toISOString(),
        };
        
        await kv.set(`invite:${inviteId}`, inviteData);
        invites.push(inviteData);
      }
    }

    return c.json({
      team: teamData,
      invites,
      message: 'Dados do onboarding salvos com sucesso!'
    });
  } catch (error) {
    console.error('Onboarding error:', error.message);
    return c.json({ error: 'Erro interno do servidor durante onboarding' }, 500);
  }
});

// Quick signup for landing page
app.post('/make-server-91132be8/quick-signup', async (c) => {
  try {
    const body = await c.req.json();
    const { email } = body;

    if (!email) {
      return c.json({ error: 'Email é obrigatório' }, 400);
    }

    // Generate a temporary password
    const tempPassword = crypto.randomUUID();
    
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password: tempPassword,
      user_metadata: { temp_signup: true, name: email.split('@')[0] },
      email_confirm: true
    });

    if (error) {
      return c.json({ error: error.message }, 400);
    }

    // Store user profile in KV store
    if (data.user) {
      await kv.set(`user:${data.user.id}`, {
        id: data.user.id,
        email: data.user.email,
        name: email.split('@')[0],
        temp_signup: true,
        temp_password: tempPassword,
        created_at: new Date().toISOString(),
      });
    }

    // Sign in the user to get access token
    const { data: signInData, error: signInError } = await supabaseAnon.auth.signInWithPassword({
      email,
      password: tempPassword,
    });

    if (signInError) {
      return c.json({ error: signInError.message }, 400);
    }

    return c.json({ 
      access_token: signInData.session?.access_token,
      user: {
        id: data.user?.id,
        email: data.user?.email,
        name: email.split('@')[0],
        temp_signup: true,
      }
    });
  } catch (error) {
    console.error('Quick signup error:', error.message);
    return c.json({ error: 'Erro interno do servidor durante cadastro rápido' }, 500);
  }
});

// Create test user with comprehensive validation
app.post('/make-server-91132be8/create-test-user', async (c) => {
  try {
    const testEmail = 'test@workflow.com';
    const testPassword = 'test123456789'; // Stronger password
    const testName = 'Usuário Teste';

    console.log('=== Creating/Checking Test User ===');
    console.log('Email:', testEmail);
    console.log('Password length:', testPassword.length);

    // Step 1: Check environment variables
    if (!Deno.env.get('SUPABASE_URL') || !Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')) {
      console.error('Missing required environment variables');
      return c.json({ 
        error: 'Server configuration error - missing environment variables',
        details: 'SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY not found'
      }, 500);
    }

    // Step 2: Check if user already exists and handle appropriately
    let existingUser = null;
    try {
      const { data: users, error: listError } = await supabaseAdmin.auth.admin.listUsers();
      if (!listError && users?.users) {
        existingUser = users.users.find(u => u.email === testEmail);
        
        if (existingUser) {
          console.log('Found existing test user:', existingUser.id);
          
          // Try to update the existing user instead of deleting
          console.log('Attempting to update existing user password...');
          const { data: updateData, error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
            existingUser.id,
            {
              password: testPassword,
              user_metadata: { 
                name: testName,
                updated_via: 'test_endpoint',
                updated_at: new Date().toISOString()
              },
              email_confirm: true
            }
          );

          if (updateError) {
            console.log('Failed to update existing user, attempting deletion...');
            
            // Delete from KV store first
            await kv.del(`user:${existingUser.id}`);
            
            // Delete from Supabase
            const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(existingUser.id);
            if (deleteError) {
              console.error('Failed to delete existing user:', deleteError.message);
              return c.json({ 
                error: 'Cannot update or delete existing test user',
                details: `Update error: ${updateError.message}, Delete error: ${deleteError.message}`,
                suggestion: 'Try using a different email or contact administrator'
              }, 400);
            } else {
              console.log('Existing user deleted successfully');
              existingUser = null; // Mark as deleted so we can create new
            }
          } else {
            console.log('Existing user updated successfully');
            // Use the updated user data
            const userId = existingUser.id;
            
            // Update KV store
            const userData = {
              id: userId,
              email: testEmail,
              name: testName,
              created_at: existingUser.created_at,
              updated_at: new Date().toISOString(),
              user_metadata: { name: testName },
              test_user: true,
              auth_provider: 'supabase'
            };
            
            await kv.set(`user:${userId}`, userData);
            
            // Test the updated user login immediately
            const { data: loginData, error: loginError } = await supabaseAnon.auth.signInWithPassword({
              email: testEmail,
              password: testPassword,
            });

            const loginSuccess = !loginError && !!loginData?.session?.access_token;
            
            return c.json({
              success: loginSuccess,
              message: loginSuccess ? 'Test user updated and verified' : 'Test user updated but login failed',
              credentials: { email: testEmail, password: testPassword },
              userId: userId,
              wasUpdated: true,
              verification: {
                userExists: true,
                emailConfirmed: !!updateData.user.email_confirmed_at,
                kvStoreData: true
              },
              loginTest: {
                success: loginSuccess,
                attempts: 1,
                error: loginError?.message,
                hasUser: !!loginData?.user,
                hasSession: !!loginData?.session,
                hasToken: !!loginData?.session?.access_token
              }
            });
          }
        }
      }
    } catch (cleanupError) {
      console.log('Error checking/updating existing user:', cleanupError.message);
      // Continue with creation attempt
    }

    // Step 3: Wait a moment for any deletion to complete
    if (existingUser === null) {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Increased wait time
    }

    // Step 4: Create fresh user with detailed configuration and error handling
    console.log('Creating fresh test user...');
    let createData, createError;
    let retryCount = 0;
    const maxRetries = 3;

    // Retry logic for user creation
    while (retryCount < maxRetries) {
      try {
        const result = await supabaseAdmin.auth.admin.createUser({
          email: testEmail,
          password: testPassword, 
          user_metadata: { 
            name: testName,
            created_via: 'test_endpoint',
            created_at: new Date().toISOString(),
            retry_attempt: retryCount + 1
          },
          email_confirm: true,
          phone_confirm: true
        });

        createData = result.data;
        createError = result.error;

        if (!createError) {
          console.log(`User created successfully on attempt ${retryCount + 1}`);
          break;
        }

        // Handle specific error cases
        if (createError.message?.includes('already been registered') || 
            createError.code === 'email_exists') {
          
          console.log(`Attempt ${retryCount + 1}: User still exists, trying alternative approach...`);
          
          if (retryCount === maxRetries - 1) {
            // Last attempt - try to find and use the existing user
            console.log('Final attempt: Looking for existing user to update...');
            
            try {
              const { data: users } = await supabaseAdmin.auth.admin.listUsers();
              const stillExistingUser = users?.users?.find(u => u.email === testEmail);
              
              if (stillExistingUser) {
                console.log('Found persistent existing user, attempting to use it...');
                
                // Force update password
                const { error: forceUpdateError } = await supabaseAdmin.auth.admin.updateUserById(
                  stillExistingUser.id,
                  { 
                    password: testPassword,
                    user_metadata: { 
                      name: testName,
                      force_updated: new Date().toISOString()
                    }
                  }
                );

                if (!forceUpdateError) {
                  // Simulate successful creation with existing user
                  createData = { user: stillExistingUser };
                  createError = null;
                  console.log('Successfully updated persistent existing user');
                  break;
                }
              }
            } catch (fallbackError) {
              console.log('Fallback approach failed:', fallbackError.message);
            }

            // If we get here, return a specific error about the persistent user
            return c.json({ 
              error: 'Test user already exists and cannot be updated',
              details: `User ${testEmail} persists in the system despite deletion attempts`,
              code: 'persistent_user_exists',
              suggestion: 'Try using a different email address or wait a few minutes and try again',
              troubleshooting: {
                attempts: maxRetries,
                lastError: createError.message,
                possibleCauses: [
                  'Supabase Auth database replication delay',
                  'User has active sessions preventing deletion',
                  'Database constraint preventing immediate recreation',
                  'Rate limiting on user operations'
                ]
              }
            }, 409); // Conflict status code
          } else {
            // Wait longer between attempts
            const waitTime = 3000 * (retryCount + 1); // 3s, 6s, 9s
            console.log(`Waiting ${waitTime}ms before retry...`);
            await new Promise(resolve => setTimeout(resolve, waitTime));
          }
        } else {
          // Other types of errors - don't retry
          break;
        }

      } catch (createException) {
        console.error(`Creation attempt ${retryCount + 1} failed with exception:`, createException.message);
        createError = createException;
        break;
      }

      retryCount++;
    }

    if (createError) {
      console.error('User creation failed after all attempts:', createError);
      
      let errorMessage = 'Failed to create test user';
      let statusCode = 400;
      
      if (createError.message?.includes('already been registered') || createError.code === 'email_exists') {
        errorMessage = 'Test user already exists and cannot be recreated';
        statusCode = 409;
      } else if (createError.message?.includes('rate limit')) {
        errorMessage = 'Too many requests. Please wait a moment and try again.';
        statusCode = 429;
      }
      
      return c.json({ 
        error: errorMessage,
        details: createError.message,
        code: createError.code || createError.status,
        attempts: retryCount + 1,
        suggestion: statusCode === 409 ? 
          'The user exists but cannot be updated. Try the "Reset Test User" option instead.' :
          'Please try again in a few moments.'
      }, statusCode);
    }

    if (!createData?.user) {
      console.error('No user data returned from creation');
      return c.json({ 
        error: 'User creation succeeded but no user data returned' 
      }, 500);
    }

    const userId = createData.user.id;
    console.log('User created successfully:', userId);
    console.log('User email confirmed:', !!createData.user.email_confirmed_at);

    // Step 5: Store comprehensive user data in KV
    const userData = {
      id: createData.user.id,
      email: createData.user.email,
      name: testName,
      created_at: new Date().toISOString(),
      user_metadata: { name: testName },
      test_user: true,
      auth_provider: 'supabase'
    };
    
    await kv.set(`user:${userId}`, userData);
    console.log('User data stored in KV');

    // Step 6: Wait a moment for user to be fully ready
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Step 7: Test authentication multiple times
    let loginAttempts = 0;
    let loginSuccess = false;
    let lastLoginError = null;
    let loginData = null;

    for (let attempt = 1; attempt <= 3; attempt++) {
      console.log(`Login attempt ${attempt}/3...`);
      
      try {
        const { data: attemptData, error: attemptError } = await supabaseAnon.auth.signInWithPassword({
          email: testEmail,
          password: testPassword,
        });

        loginAttempts = attempt;
        lastLoginError = attemptError;
        loginData = attemptData;

        if (!attemptError && attemptData?.session?.access_token) {
          loginSuccess = true;
          console.log(`✅ Login successful on attempt ${attempt}`);
          break;
        } else {
          console.log(`❌ Login failed on attempt ${attempt}:`, attemptError?.message);
          if (attempt < 3) {
            await new Promise(resolve => setTimeout(resolve, 1000));
          }
        }
      } catch (attemptException) {
        console.log(`💥 Login exception on attempt ${attempt}:`, attemptException.message);
        lastLoginError = { message: attemptException.message };
      }
    }

    // Step 8: Verify user exists in Supabase
    const { data: verifyData, error: verifyError } = await supabaseAdmin.auth.admin.getUserById(userId);
    const userExists = !verifyError && !!verifyData?.user;

    console.log('Final verification:');
    console.log('- User exists in Supabase:', userExists);
    console.log('- Login successful:', loginSuccess);
    console.log('- Login attempts made:', loginAttempts);

    // Step 9: Return comprehensive result
    return c.json({
      success: loginSuccess,
      message: loginSuccess ? 'Test user created and verified' : 'Test user created but login failed',
      credentials: { email: testEmail, password: testPassword },
      userId: userId,
      verification: {
        userExists,
        emailConfirmed: !!createData.user.email_confirmed_at,
        kvStoreData: !!userData
      },
      loginTest: {
        success: loginSuccess,
        attempts: loginAttempts,
        error: lastLoginError?.message,
        hasUser: !!loginData?.user,
        hasSession: !!loginData?.session,
        hasToken: !!loginData?.session?.access_token,
        sessionDetails: loginData?.session ? {
          expires_at: loginData.session.expires_at,
          token_type: loginData.session.token_type,
          user_id: loginData.session.user?.id
        } : null
      },
      troubleshooting: loginSuccess ? null : {
        possibleCauses: [
          'Supabase Auth configuration issue',
          'Network connectivity problem',
          'User confirmation not processed yet',
          'Password policy restrictions',
          'Rate limiting in effect'
        ],
        recommendations: [
          'Try the login again in a few seconds',
          'Check Supabase project settings',
          'Verify Auth providers are enabled',
          'Check network connection'
        ]
      }
    });

  } catch (error) {
    console.error('Test user creation critical error:', error);
    return c.json({ 
      error: 'Critical error during test user creation',
      details: error.message,
      stack: error.stack?.split('\n').slice(0, 5).join('\n')
    }, 500);
  }
});

// Create demo users with different credentials for testing
app.post('/make-server-91132be8/create-demo-users', async (c) => {
  try {
    const demoUsers = [
      { email: 'demo@workflow.com', password: 'demo123456', name: 'Demo User' },
      { email: 'admin@workflow.com', password: 'admin123456', name: 'Admin User' },
      { email: 'user@workflow.com', password: 'user123456', name: 'Regular User' }
    ];

    const results = [];

    for (const user of demoUsers) {
      try {
        console.log(`Creating demo user: ${user.email}`);
        
        // Check if user already exists
        const { data: users, error: listError } = await supabaseAdmin.auth.admin.listUsers();
        const existingUser = users?.users?.find(u => u.email === user.email);
        
        if (existingUser) {
          console.log(`User ${user.email} already exists`);
          results.push({
            email: user.email,
            status: 'exists',
            message: 'User already exists'
          });
          continue;
        }

        // Create user
        const { data, error } = await supabaseAdmin.auth.admin.createUser({
          email: user.email,
          password: user.password,
          user_metadata: { name: user.name },
          email_confirm: true
        });

        if (error) {
          console.log(`Error creating ${user.email}:`, error.message);
          results.push({
            email: user.email,
            status: 'error',
            error: error.message
          });
          continue;
        }

        // Store in KV
        await kv.set(`user:${data.user.id}`, {
          id: data.user.id,
          email: data.user.email,
          name: user.name,
          created_at: new Date().toISOString(),
          user_metadata: { name: user.name },
        });

        results.push({
          email: user.email,
          status: 'created',
          userId: data.user.id,
          credentials: { email: user.email, password: user.password }
        });

      } catch (userError) {
        console.error(`Error with user ${user.email}:`, userError.message);
        results.push({
          email: user.email,
          status: 'error',
          error: userError.message
        });
      }
    }

    return c.json({
      message: 'Demo users creation completed',
      results
    });
  } catch (error) {
    console.error('Demo users creation error:', error.message);
    return c.json({ error: error.message }, 500);
  }
});

// Force cleanup all test users (comprehensive reset)
app.post('/make-server-91132be8/force-cleanup-test-users', async (c) => {
  try {
    console.log('=== Force Cleanup All Test Users ===');
    
    const testEmails = ['test@workflow.com', 'demo@workflow.com', 'admin@workflow.com', 'user@workflow.com'];
    const results = [];

    // Get all users first
    const { data: users, error: listError } = await supabaseAdmin.auth.admin.listUsers();
    if (listError) {
      return c.json({ 
        error: 'Cannot list users for cleanup',
        details: listError.message 
      }, 500);
    }

    // Find and delete all test users
    for (const email of testEmails) {
      const existingUser = users?.users?.find(u => u.email === email);
      
      if (existingUser) {
        console.log(`Found test user to delete: ${email} (${existingUser.id})`);
        
        try {
          // Delete from KV store
          await kv.del(`user:${existingUser.id}`);
          console.log(`Deleted KV data for ${email}`);
          
          // Force delete from Supabase auth with should_soft_delete: false
          const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(
            existingUser.id, 
            false // should_soft_delete = false for immediate hard delete
          );
          
          if (deleteError) {
            console.log(`Failed to delete ${email}:`, deleteError.message);
            results.push({
              email,
              status: 'delete_failed',
              error: deleteError.message
            });
          } else {
            console.log(`Successfully deleted ${email}`);
            results.push({
              email,
              status: 'deleted',
              userId: existingUser.id
            });
          }
        } catch (deleteException) {
          console.log(`Exception deleting ${email}:`, deleteException.message);
          results.push({
            email,
            status: 'exception',
            error: deleteException.message
          });
        }
      } else {
        results.push({
          email,
          status: 'not_found'
        });
      }
    }

    // Wait longer for all deletions to process
    console.log('Waiting for deletions to complete...');
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Verify deletions
    const { data: verifyUsers } = await supabaseAdmin.auth.admin.listUsers();
    const remainingTestUsers = verifyUsers?.users?.filter(u => 
      testEmails.includes(u.email)
    ) || [];

    return c.json({
      message: 'Force cleanup completed',
      results,
      verification: {
        remainingTestUsers: remainingTestUsers.length,
        remainingEmails: remainingTestUsers.map(u => u.email),
        allCleared: remainingTestUsers.length === 0
      },
      recommendation: remainingTestUsers.length === 0 ? 
        'All test users cleared. You can now create fresh test users.' :
        'Some users still remain. You may need to wait longer or contact administrator.'
    });

  } catch (error) {
    console.error('Force cleanup error:', error.message);
    return c.json({ 
      error: 'Critical error during force cleanup',
      details: error.message 
    }, 500);
  }
});

// Reset test user (improved with better error handling)
app.post('/make-server-91132be8/reset-test-user', async (c) => {
  try {
    const testEmail = 'test@workflow.com';
    const testPassword = 'test123456789'; // Use stronger password
    const testName = 'Usuário Teste';

    console.log('=== Resetting Test User ===');

    // Step 1: Try gentle reset first (update existing user)
    const { data: users, error: listError } = await supabaseAdmin.auth.admin.listUsers();
    if (!listError && users?.users) {
      const existingUser = users.users.find(u => u.email === testEmail);
      
      if (existingUser) {
        console.log('Found existing user, attempting gentle reset...');
        
        // Try to update the existing user
        const { data: updateData, error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
          existingUser.id,
          {
            password: testPassword,
            user_metadata: { 
              name: testName,
              reset_at: new Date().toISOString(),
              reset_method: 'gentle'
            },
            email_confirm: true
          }
        );

        if (!updateError) {
          console.log('Gentle reset successful');
          
          // Update KV store
          await kv.set(`user:${existingUser.id}`, {
            id: existingUser.id,
            email: testEmail,
            name: testName,
            created_at: existingUser.created_at,
            reset_at: new Date().toISOString(),
            user_metadata: { name: testName },
            test_user: true
          });

          // Test login
          const { data: loginData, error: loginError } = await supabaseAnon.auth.signInWithPassword({
            email: testEmail,
            password: testPassword,
          });

          return c.json({
            success: true,
            message: 'Test user reset successfully (gentle reset)',
            method: 'update_existing',
            credentials: { email: testEmail, password: testPassword },
            userId: existingUser.id,
            loginTest: {
              success: !loginError,
              error: loginError?.message,
              hasToken: !!loginData?.session?.access_token
            }
          });
        } else {
          console.log('Gentle reset failed, proceeding with hard reset...');
        }
      }
    }

    // Step 2: Hard reset (delete and recreate)
    console.log('Performing hard reset...');
    
    // Delete existing user if found
    if (!listError && users?.users) {
      const existingUser = users.users.find(u => u.email === testEmail);
      if (existingUser) {
        console.log('Deleting existing test user for hard reset:', existingUser.id);
        
        await kv.del(`user:${existingUser.id}`);
        
        const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(existingUser.id, false);
        if (deleteError) {
          console.log('Delete error (continuing anyway):', deleteError.message);
        }
      }
    }

    // Wait for deletion to complete
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Create fresh user
    console.log('Creating fresh test user...');
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: testEmail,
      password: testPassword,
      user_metadata: { 
        name: testName,
        reset_at: new Date().toISOString(),
        reset_method: 'hard'
      },
      email_confirm: true
    });

    if (error) {
      console.log('Hard reset creation error:', error.message);
      
      // If creation still fails, return helpful error
      return c.json({ 
        success: false,
        error: 'Hard reset failed - user creation error',
        details: error.message,
        suggestion: 'Try the "Force Cleanup" option to completely remove all test users first'
      }, 400);
    }

    if (!data?.user) {
      return c.json({ 
        success: false,
        error: 'Hard reset failed - no user data returned' 
      }, 500);
    }

    console.log('Fresh user created:', data.user.id);

    // Store in KV
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email: data.user.email,
      name: testName,
      created_at: new Date().toISOString(),
      reset_at: new Date().toISOString(),
      user_metadata: { name: testName },
      test_user: true
    });

    // Test login
    const { data: loginData, error: loginError } = await supabaseAnon.auth.signInWithPassword({
      email: testEmail,
      password: testPassword,
    });

    return c.json({
      success: true,
      message: 'Test user reset successfully (hard reset)',
      method: 'delete_and_recreate',
      credentials: { email: testEmail, password: testPassword },
      userId: data.user.id,
      loginTest: {
        success: !loginError,
        error: loginError?.message,
        hasToken: !!loginData?.session?.access_token
      }
    });

  } catch (error) {
    console.error('Reset test user error:', error.message);
    return c.json({ 
      success: false,
      error: 'Critical error during reset',
      details: error.message 
    }, 500);
  }
});

// Comprehensive auth diagnostic endpoint
app.get('/make-server-91132be8/auth-diagnostic', async (c) => {
  try {
    console.log('=== Complete Auth Diagnostic Started ===');
    
    const results = {
      timestamp: new Date().toISOString(),
      server: 'Healthy',
      environment: {},
      supabaseConfig: {},
      testUsers: {},
      authTests: {},
      kvStore: null,
      recommendations: []
    };

    // Environment check
    results.environment = {
      hasSupabaseUrl: !!Deno.env.get('SUPABASE_URL'),
      hasServiceKey: !!Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
      hasAnonKey: !!Deno.env.get('SUPABASE_ANON_KEY'),
      supabaseUrl: Deno.env.get('SUPABASE_URL')?.substring(0, 30) + '...' || 'Missing',
      nodeEnv: Deno.env.get('NODE_ENV') || 'undefined'
    };

    // Supabase configuration test
    try {
      const { data: adminTest, error: adminError } = await supabaseAdmin.auth.admin.listUsers(1, 1);
      results.supabaseConfig = {
        adminConnection: !adminError,
        adminError: adminError?.message,
        canListUsers: !!adminTest?.users
      };
    } catch (configError) {
      results.supabaseConfig = {
        adminConnection: false,
        error: configError.message,
        type: 'connection_error'
      };
    }

    // Test KV store
    try {
      await kv.set('diagnostic-test', { test: true, timestamp: new Date().toISOString() });
      const testData = await kv.get('diagnostic-test');
      results.kvStore = {
        working: !!testData,
        canWrite: true,
        canRead: !!testData,
        testData: testData
      };
      await kv.del('diagnostic-test');
    } catch (kvError) {
      results.kvStore = {
        working: false,
        error: kvError.message
      };
    }

    // Check all potential test users
    const testEmails = ['test@workflow.com', 'demo@workflow.com', 'admin@workflow.com'];
    
    try {
      const { data: users, error: listError } = await supabaseAdmin.auth.admin.listUsers();
      
      if (!listError && users?.users) {
        for (const email of testEmails) {
          const user = users.users.find(u => u.email === email);
          
          if (user) {
            results.testUsers[email] = {
              exists: true,
              id: user.id,
              emailConfirmed: !!user.email_confirmed_at,
              createdAt: user.created_at,
              lastSignIn: user.last_sign_in_at,
              providers: user.identities?.map(i => i.provider) || [],
              metadata: user.user_metadata
            };

            // Test authentication for each found user
            const testPasswords = ['test123456', 'test123456789', 'demo123456', 'admin123456'];
            
            for (const password of testPasswords) {
              try {
                console.log(`Testing auth for ${email} with password length ${password.length}`);
                
                const { data: authData, error: authError } = await supabaseAnon.auth.signInWithPassword({
                  email,
                  password,
                });

                if (!authError && authData?.session) {
                  results.authTests[email] = {
                    success: true,
                    workingPassword: password,
                    hasUser: !!authData.user,
                    hasSession: !!authData.session,
                    hasToken: !!authData.session.access_token,
                    sessionExpiry: authData.session.expires_at,
                    userConfirmed: !!authData.user.email_confirmed_at
                  };
                  
                  // Sign out to clean up
                  try {
                    await supabaseAnon.auth.signOut();
                  } catch (signoutError) {
                    console.log('Signout error (non-critical):', signoutError.message);
                  }
                  
                  break; // Found working password
                }
              } catch (authException) {
                console.log(`Auth exception for ${email}:`, authException.message);
              }
            }

            // If no working password found
            if (!results.authTests[email]) {
              results.authTests[email] = {
                success: false,
                testedPasswords: testPasswords.length,
                lastError: 'No working password found',
                userExists: true
              };
            }
          } else {
            results.testUsers[email] = {
              exists: false,
              checked: true
            };
          }
        }
      } else {
        results.testUsers = {
          error: listError?.message || 'Could not list users',
          adminAccessible: false
        };
      }
    } catch (userError) {
      results.testUsers = {
        error: userError.message,
        type: 'exception'
      };
    }

    // Generate recommendations
    if (!results.environment.hasSupabaseUrl) {
      results.recommendations.push('❌ SUPABASE_URL environment variable is missing');
    }
    if (!results.environment.hasServiceKey) {
      results.recommendations.push('❌ SUPABASE_SERVICE_ROLE_KEY environment variable is missing');
    }
    if (!results.environment.hasAnonKey) {
      results.recommendations.push('❌ SUPABASE_ANON_KEY environment variable is missing');
    }
    if (!results.supabaseConfig.adminConnection) {
      results.recommendations.push('❌ Cannot connect to Supabase as admin - check service role key');
    }
    if (!results.kvStore?.working) {
      results.recommendations.push('❌ KV store is not working - database issues detected');
    }

    const workingAuth = Object.values(results.authTests).some(test => test.success);
    if (!workingAuth) {
      results.recommendations.push('❌ No working authentication found - users may need to be created/reset');
    }

    if (results.recommendations.length === 0) {
      results.recommendations.push('✅ All systems operational');
    }

    console.log('Complete diagnostic results:', results);
    return c.json(results);

  } catch (error) {
    console.error('Diagnostic critical error:', error);
    return c.json({
      timestamp: new Date().toISOString(),
      server: 'Critical Error',
      error: error.message,
      stack: error.stack?.split('\n').slice(0, 10).join('\n'),
      recommendations: [
        'Server has critical configuration issues',
        'Check environment variables and Supabase setup',
        'Verify Edge Functions deployment'
      ]
    }, 500);
  }
});

// Simple credential validation endpoint
app.post('/make-server-91132be8/validate-credentials', async (c) => {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    if (!email || !password) {
      return c.json({ error: 'Email and password required' }, 400);
    }

    console.log(`=== Validating credentials for ${email} ===`);

    // First check if user exists in Supabase
    const { data: users, error: listError } = await supabaseAdmin.auth.admin.listUsers();
    const userExists = users?.users?.find(u => u.email === email);

    if (!userExists) {
      return c.json({
        valid: false,
        reason: 'user_not_found',
        message: `User ${email} does not exist in Supabase`,
        suggestion: 'Create the user first using the test user creation endpoint'
      });
    }

    // Try to authenticate
    const { data: authData, error: authError } = await supabaseAnon.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      return c.json({
        valid: false,
        reason: 'auth_failed',
        message: authError.message,
        userExists: true,
        emailConfirmed: !!userExists.email_confirmed_at,
        suggestion: authError.message.includes('Invalid login credentials') ? 
          'Password is incorrect or user needs to be reset' : 
          'Check user confirmation status and try again'
      });
    }

    if (authData?.session) {
      // Clean up by signing out
      await supabaseAnon.auth.signOut();

      return c.json({
        valid: true,
        message: 'Credentials are valid',
        userExists: true,
        emailConfirmed: !!userExists.email_confirmed_at,
        hasSession: true,
        hasToken: !!authData.session.access_token
      });
    }

    return c.json({
      valid: false,
      reason: 'no_session',
      message: 'Authentication succeeded but no session created',
      userExists: true
    });

  } catch (error) {
    console.error('Credential validation error:', error);
    return c.json({
      valid: false,
      reason: 'server_error',
      message: error.message
    }, 500);
  }
});

// Global error handler
app.onError((err, c) => {
  console.error('Server error:', err.message);
  return c.json({ 
    error: 'Erro interno do servidor',
    timestamp: new Date().toISOString()
  }, 500);
});

// 404 handler
app.notFound((c) => {
  return c.json({ 
    error: 'Rota não encontrada',
    path: c.req.path,
    timestamp: new Date().toISOString()
  }, 404);
});

// Start server
Deno.serve(app.fetch);