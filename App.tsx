"use client";

import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ClientLogos } from './components/ClientLogos';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { Screenshots } from './components/Screenshots';
import { Testimonials } from './components/Testimonials';
import { Integrations } from './components/Integrations';
import { ComparisonFAQ } from './components/ComparisonFAQ';
import { ProductPage } from './components/ProductPage';
import { FeaturesPage } from './components/FeaturesPage';
import { IntegrationsPage } from './components/IntegrationsPage';
import { APIPage } from './components/APIPage';
import { AutomationsPage } from './components/AutomationsPage';
import { AboutPage } from './components/AboutPage';
import { CareersPage } from './components/CareersPage';
import { PressPage } from './components/PressPage';
import { PartnersPage } from './components/PartnersPage';
import { HelpCenterPage } from './components/HelpCenterPage';
import { CommunityPage } from './components/CommunityPage';
import { ContactPage } from './components/ContactPage';
import { StatusPage } from './components/StatusPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TermsOfServicePage } from './components/TermsOfServicePage';
import { CookiePolicyPage } from './components/CookiePolicyPage';
import { SecurityPage } from './components/SecurityPage';
import { PricingPage } from './components/PricingPage';
import { ClientsPage } from './components/ClientsPage';
import { FAQPage } from './components/FAQPage';
import { OnboardingModal } from './components/OnboardingModal';
import { Footer } from './components/Footer';
import { Dashboard } from './components/Dashboard';
import { BoardScreen } from './components/BoardScreen';
import { LoginScreen } from './components/LoginScreen';
import { CreateAccountScreen } from './components/CreateAccountScreen';
import { AuthProvider, useAuth } from './components/AuthContext';
import { AppDataProvider } from './components/AppDataContext';
import { Toaster } from './components/ui/sonner';
import { motion, AnimatePresence } from 'motion/react';
import { Alert, AlertDescription } from './components/ui/alert';
import { AlertTriangle, CheckCircle } from 'lucide-react';

type AppState = 'landing' | 'product' | 'features' | 'integrations' | 'api' | 'automations' | 'about' | 'careers' | 'press' | 'partners' | 'help' | 'community' | 'contact' | 'status' | 'privacy' | 'terms' | 'cookies' | 'security' | 'pricing' | 'clients' | 'faq' | 'login' | 'create-account' | 'onboarding' | 'dashboard' | 'board';

function AppContent() {
  const [currentState, setCurrentState] = useState<AppState>('landing');
  const [previousState, setPreviousState] = useState<AppState>('landing'); // Track previous state for back navigation
  const [userEmail, setUserEmail] = useState('');
  const [showServerStatus, setShowServerStatus] = useState(false);
  const [loginEmail, setLoginEmail] = useState(''); // For pre-filling login when coming from create account
  const { user, isAuthenticated, serverHealthy } = useAuth();

  useEffect(() => {
    if (isAuthenticated && user) {
      // Check if user has completed onboarding
      const hasCompletedOnboarding = user.user_metadata?.onboarding_completed;
      if (hasCompletedOnboarding) {
        setCurrentState('dashboard');
      } else {
        setCurrentState('onboarding');
      }
    } else {
      // Only reset to landing if not explicitly on login/create-account/product/features/integrations/api/automations/about/careers/press/partners/help/community/contact/status/privacy/terms/cookies/security/pricing/clients/faq
      if (currentState === 'dashboard' || currentState === 'onboarding' || currentState === 'board') {
        setCurrentState('landing');
      }
    }
  }, [isAuthenticated, user, currentState]);

  // Scroll to top on route change - Universal scroll reset for all browsers and devices
  useEffect(() => {
    const scrollToTop = () => {
      // Multiple methods to ensure cross-browser compatibility
      try {
        // Method 1: Standard window.scrollTo (works on most modern browsers)
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant' // No smooth scrolling, immediate jump
        });
        
        // Method 2: Fallback for older browsers
        window.scrollTo(0, 0);
        
        // Method 3: Document element scroll (for some mobile browsers)
        if (document.documentElement) {
          document.documentElement.scrollTop = 0;
        }
        
        // Method 4: Body scroll (additional fallback)
        if (document.body) {
          document.body.scrollTop = 0;
        }
        
        // Method 5: Force scroll on next frame (for iOS Safari and other edge cases)
        requestAnimationFrame(() => {
          window.scrollTo(0, 0);
          if (document.documentElement) {
            document.documentElement.scrollTop = 0;
          }
        });
      } catch (error) {
        // Silent fallback - just log the error without breaking the app
        console.warn('Scroll to top failed:', error);
      }
    };

    // Execute scroll to top immediately when currentState changes
    scrollToTop();
    
    // Additional scroll to top after a brief delay to catch any async rendering
    const timeoutId = setTimeout(scrollToTop, 50);
    
    return () => clearTimeout(timeoutId);
  }, [currentState]); // Trigger on every route change

  // Show server status notifications
  useEffect(() => {
    if (!serverHealthy) {
      setShowServerStatus(true);
      const timer = setTimeout(() => setShowServerStatus(false), 10000); // Hide after 10 seconds
      return () => clearTimeout(timer);
    } else {
      setShowServerStatus(false);
    }
  }, [serverHealthy]);

  // Helper function to update state and track previous state
  const navigateToState = (newState: AppState) => {
    setPreviousState(currentState);
    setCurrentState(newState);
    // Note: Scroll to top is handled automatically by the useEffect above
  };

  const handleEmailSubmit = (email: string) => {
    setUserEmail(email);
    navigateToState('create-account'); // Go to create account instead of onboarding directly
  };

  const handleGetStarted = () => {
    setLoginEmail(''); // Clear any pre-filled email
    navigateToState('login');
  };

  const handleCreateAccount = () => {
    setLoginEmail(''); // Clear any pre-filled email
    navigateToState('create-account');
  };

  const handleNavigateToHome = () => {
    navigateToState('landing');
  };

  const handleNavigateToProduct = () => {
    navigateToState('product');
  };

  const handleNavigateToFeatures = () => {
    navigateToState('features');
  };

  const handleNavigateToIntegrations = () => {
    navigateToState('integrations');
  };

  const handleNavigateToAPI = () => {
    navigateToState('api');
  };

  const handleNavigateToAutomations = () => {
    navigateToState('automations');
  };

  const handleNavigateToAbout = () => {
    navigateToState('about');
  };

  const handleNavigateToCareers = () => {
    navigateToState('careers');
  };

  const handleNavigateToPress = () => {
    navigateToState('press');
  };

  const handleNavigateToPartners = () => {
    navigateToState('partners');
  };

  const handleNavigateToHelp = () => {
    navigateToState('help');
  };

  const handleNavigateToCommunity = () => {
    navigateToState('community');
  };

  const handleNavigateToContact = () => {
    navigateToState('contact');
  };

  const handleNavigateToStatus = () => {
    navigateToState('status');
  };

  const handleNavigateToPrivacy = () => {
    navigateToState('privacy');
  };

  const handleNavigateToTerms = () => {
    navigateToState('terms');
  };

  const handleNavigateToCookies = () => {
    navigateToState('cookies');
  };

  const handleNavigateToSecurity = () => {
    navigateToState('security');
  };

  const handleNavigateToPricing = () => {
    navigateToState('pricing');
  };

  const handleNavigateToClients = () => {
    navigateToState('clients');
  };

  const handleNavigateToFAQ = () => {
    navigateToState('faq');
  };

  const handleLogin = () => {
    setLoginEmail(''); // Clear any pre-filled email
    navigateToState('login');
  };

  const handleBackFromLogin = () => {
    // Go back to the previous state, or landing if no previous state
    const targetState = previousState || 'landing';
    setCurrentState(targetState);
  };

  const handleBackToLogin = (email?: string) => {
    if (email) {
      setLoginEmail(email);
    }
    navigateToState('login');
  };

  const handleAccountCreated = (email: string) => {
    setUserEmail(email);
    // Account creation automatically triggers onboarding via useEffect
  };

  const handleForgotPassword = () => {
    // TODO: Implement forgot password flow
    console.log('Forgot password clicked');
  };

  const handleOnboardingClose = () => {
    setCurrentState('dashboard');
  };

  const handleNavigateToBoard = () => {
    setCurrentState('board');
  };

  const handleBackToDashboard = () => {
    setCurrentState('dashboard');
  };

  const handleJoinTeam = () => {
    navigateToState('careers');
  };

  const handleApply = () => {
    console.log('Application submitted - show success message');
    // TODO: Show success toast or modal
  };

  const handlePressContact = () => {
    console.log('Press contact clicked - show contact form or redirect');
    // TODO: Implement press contact flow
  };

  const handleSubmitPartnership = () => {
    console.log('Partnership submitted - show success message');
    // TODO: Show success toast or modal
  };

  const handleContactSupport = () => {
    console.log('Support contact submitted - show success message');
    // TODO: Show success toast or modal
  };

  const handleCreateTopic = () => {
    console.log('Create topic clicked - show topic creation modal');
    // TODO: Show topic creation modal or form
  };

  const handleJoinEvent = (eventId: string) => {
    console.log('Join event clicked:', eventId);
    // TODO: Show event registration modal or redirect
  };

  const handleSubmitContact = () => {
    console.log('Contact form submitted - show success message');
    // TODO: Show success toast or modal
  };

  const handleReportProblem = () => {
    console.log('Report problem clicked - show problem report form');
    // TODO: Show problem report form or modal
  };

  const handleContactDPO = () => {
    console.log('Contact DPO clicked - show DPO contact form');
    // TODO: Show DPO contact form or redirect to contact page
  };

  const handleManagePreferences = () => {
    console.log('Cookie preferences managed - show success message');
    // TODO: Show success toast and update cookie consent
  };

  const handleReportVulnerability = () => {
    console.log('Report vulnerability clicked - show vulnerability report form');
    // TODO: Show vulnerability report form or redirect to security contact
  };

  const handleContactSecurity = () => {
    console.log('Contact security clicked - show security contact form');
    // TODO: Show security contact form or redirect to security team
  };

  const renderCurrentState = () => {
    switch (currentState) {
      case 'product':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <ProductPage onGetStarted={handleGetStarted} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'features':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <FeaturesPage onGetStarted={handleGetStarted} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'integrations':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <IntegrationsPage onGetStarted={handleGetStarted} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'api':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <APIPage onGetStarted={handleGetStarted} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'automations':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <AutomationsPage onGetStarted={handleGetStarted} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'about':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <AboutPage onJoinTeam={handleJoinTeam} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'careers':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <CareersPage onApply={handleApply} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'press':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <PressPage onContact={handlePressContact} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'partners':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <PartnersPage onSubmitPartnership={handleSubmitPartnership} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'help':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <HelpCenterPage onContactSupport={handleContactSupport} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'community':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <CommunityPage onCreateTopic={handleCreateTopic} onJoinEvent={handleJoinEvent} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'contact':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <ContactPage onSubmitContact={handleSubmitContact} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'status':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <StatusPage onReportProblem={handleReportProblem} onContactSupport={handleContactSupport} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'privacy':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <PrivacyPolicyPage onContactDPO={handleContactDPO} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'terms':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <TermsOfServicePage onContactSupport={handleContactSupport} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'cookies':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <CookiePolicyPage onManagePreferences={handleManagePreferences} onContactSupport={handleContactSupport} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'security':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <SecurityPage onReportVulnerability={handleReportVulnerability} onContactSecurity={handleContactSecurity} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'pricing':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <PricingPage onGetStarted={handleGetStarted} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'clients':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <ClientsPage onGetStarted={handleGetStarted} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'faq':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            <FAQPage onGetStarted={handleGetStarted} />
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );

      case 'login':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <LoginScreen
              onForgotPassword={handleForgotPassword}
              onCreateAccount={handleCreateAccount}
              onBack={handleBackFromLogin}
              initialEmail={loginEmail}
            />
          </motion.div>
        );

      case 'create-account':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CreateAccountScreen
              onBackToLogin={handleBackToLogin}
              onAccountCreated={handleAccountCreated}
              initialEmail={userEmail} // Pre-fill with email from hero
            />
          </motion.div>
        );

      case 'dashboard':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AppDataProvider>
              <Dashboard onNavigateToBoard={handleNavigateToBoard} />
            </AppDataProvider>
          </motion.div>
        );

      case 'board':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AppDataProvider>
              <BoardScreen onBackToDashboard={handleBackToDashboard} />
            </AppDataProvider>
          </motion.div>
        );

      case 'onboarding':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-background"
          >
            <OnboardingModal
              isOpen={true}
              onClose={handleOnboardingClose}
              initialEmail={userEmail}
            />
          </motion.div>
        );

      case 'landing':
      default:
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-background"
          >
            <Header 
              onGetStarted={handleGetStarted}
              onNavigateToHome={handleNavigateToHome}
              onNavigateToProduct={handleNavigateToProduct}
              onNavigateToPricing={handleNavigateToPricing}
              onNavigateToClients={handleNavigateToClients}
              onNavigateToFAQ={handleNavigateToFAQ}
              onLogin={handleLogin}
            />
            
            <main>
              <HeroSection onEmailSubmit={handleEmailSubmit} />
              <ClientLogos />
              <HowItWorks />
              <Features />
              <Screenshots />
              <Testimonials />
              <Integrations />
              <ComparisonFAQ />
            </main>
            
            <Footer 
              onNavigateToFeatures={handleNavigateToFeatures}
              onNavigateToIntegrations={handleNavigateToIntegrations}
              onNavigateToAPI={handleNavigateToAPI}
              onNavigateToAutomations={handleNavigateToAutomations}
              onNavigateToAbout={handleNavigateToAbout}
              onNavigateToCareers={handleNavigateToCareers}
              onNavigateToPress={handleNavigateToPress}
              onNavigateToPartners={handleNavigateToPartners}
              onNavigateToHelp={handleNavigateToHelp}
              onNavigateToCommunity={handleNavigateToCommunity}
              onNavigateToContact={handleNavigateToContact}
              onNavigateToStatus={handleNavigateToStatus}
              onNavigateToPrivacy={handleNavigateToPrivacy}
              onNavigateToTerms={handleNavigateToTerms}
              onNavigateToCookies={handleNavigateToCookies}
              onNavigateToSecurity={handleNavigateToSecurity}
            />
          </motion.div>
        );
    }
  };

  return (
    <>
      {/* Global Server Status Indicator */}
      <AnimatePresence>
        {showServerStatus && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full mx-4"
          >
            <Alert variant={serverHealthy ? "default" : "destructive"}>
              {serverHealthy ? (
                <CheckCircle className="h-4 w-4" />
              ) : (
                <AlertTriangle className="h-4 w-4" />
              )}
              <AlertDescription>
                {serverHealthy 
                  ? "Conexão com servidor restaurada" 
                  : "Servidor temporariamente indisponível"
                }
              </AlertDescription>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {renderCurrentState()}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'hsl(var(--card))',
            color: 'hsl(var(--card-foreground))',
            border: '1px solid hsl(var(--border))',
          },
        }}
      />
    </AuthProvider>
  );
}