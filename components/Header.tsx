"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  X, 
  ChevronDown,
  Zap,
  BarChart3,
  Users,
  Calendar,
  MessageSquare,
  Settings,
  Star,
  Play,
  Bot,
  Shield,
  CreditCard,
  Building2,
  HelpCircle,
  Home,
  Package,
  LogIn
} from "lucide-react";

interface HeaderProps {
  onGetStarted: () => void;
  onNavigateToHome?: () => void;
  onNavigateToProduct?: () => void;
  onNavigateToPricing?: () => void;
  onNavigateToClients?: () => void;
  onNavigateToFAQ?: () => void;
  onLogin?: () => void;
}

const productFeatures = [
  { name: 'Gerador de Propostas', icon: BarChart3, description: 'Crie propostas em minutos' },
  { name: 'Pacotes de Serviços', icon: Calendar, description: 'Web design, social e branding' },
  { name: 'Chat com Cliente', icon: MessageSquare, description: 'Ajustes rápidos no briefing' },
  { name: 'Aprovação & Assinatura', icon: BarChart3, description: 'Feche projetos sem fricção' },
  { name: 'Automação de Follow-up', icon: Bot, description: 'Lembretes e próximos passos' },
  { name: 'Gestão de Clientes', icon: Users, description: 'Pipeline e histórico completo' },
];

export function Header({ 
  onGetStarted, 
  onNavigateToHome,
  onNavigateToProduct, 
  onNavigateToPricing, 
  onNavigateToClients, 
  onNavigateToFAQ,
  onLogin
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProductOpen(false);
  };

  const handleHomeClick = () => {
    if (onNavigateToHome) {
      onNavigateToHome();
    }
    closeMenu();
  };

  const handleProductClick = () => {
    if (onNavigateToProduct) {
      onNavigateToProduct();
    }
    closeMenu();
  };

  const handlePricingClick = () => {
    if (onNavigateToPricing) {
      onNavigateToPricing();
    }
    closeMenu();
  };

  const handleClientsClick = () => {
    if (onNavigateToClients) {
      onNavigateToClients();
    }
    closeMenu();
  };

  const handleFAQClick = () => {
    if (onNavigateToFAQ) {
      onNavigateToFAQ();
    }
    closeMenu();
  };

  const handleLoginClick = () => {
    if (onLogin) {
      onLogin();
    } else {
      onGetStarted();
    }
    closeMenu();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-soft">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3 cursor-pointer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={handleHomeClick}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-[16px] flex items-center justify-center shadow-soft">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">ProjectFlow</h1>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="text-xs px-2 py-0.5 rounded-full">Beta</Badge>
                <div className="flex items-center">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-3 h-3 fill-[var(--monday-yellow)] text-[var(--monday-yellow)]" />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">4.9</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={handleHomeClick}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2 px-3 rounded-lg hover:bg-accent/50"
            >
              Home
            </button>

            {/* Produto Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsProductOpen(true)}
              onMouseLeave={() => setIsProductOpen(false)}
            >
              <button 
                onClick={handleProductClick}
                className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2 px-3 rounded-lg hover:bg-accent/50"
              >
                <span>Produto</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isProductOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isProductOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-80 bg-white border border-border rounded-[24px] shadow-soft-lg p-6 z-50"
                  >
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold mb-3 text-foreground">Funcionalidades Principais</h3>
                        <div className="grid grid-cols-1 gap-2">
                          {productFeatures.map((feature) => (
                            <div 
                              key={feature.name} 
                              onClick={handleProductClick}
                              className="flex items-start space-x-3 p-3 rounded-[16px] hover:bg-accent/50 transition-colors duration-200 cursor-pointer group"
                            >
                              <div className="w-8 h-8 bg-[var(--monday-blue)]/10 rounded-[12px] flex items-center justify-center group-hover:bg-[var(--monday-blue)]/20 transition-colors duration-200">
                                <feature.icon className="w-4 h-4 text-[var(--monday-blue)]" />
                              </div>
                              <div>
                                <h4 className="font-medium text-sm text-foreground group-hover:text-[var(--monday-blue)] transition-colors duration-200">{feature.name}</h4>
                                <p className="text-xs text-muted-foreground">{feature.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-border">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={handleProductClick}
                          className="w-full justify-start text-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/10 rounded-[12px]"
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Ver Página Completa do Produto
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <button 
              onClick={handlePricingClick}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2 px-3 rounded-lg hover:bg-accent/50"
            >
              Preços
            </button>
            
            <button 
              onClick={handleClientsClick}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2 px-3 rounded-lg hover:bg-accent/50"
            >
              Clientes
            </button>
            
            <button 
              onClick={handleFAQClick}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2 px-3 rounded-lg hover:bg-accent/50"
            >
              FAQ
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button 
              variant="ghost" 
              onClick={handleLoginClick}
              className="text-muted-foreground hover:text-foreground font-medium py-2 px-4 rounded-[12px] hover:bg-accent/50"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Login
            </Button>
            <Button 
              onClick={onGetStarted}
              className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft font-semibold py-3 px-6 rounded-[16px]"
            >
              Comece grátis
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden w-10 h-10 rounded-[12px]"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-border mt-4 pt-6 pb-6 bg-white/95 backdrop-blur-md rounded-b-[24px]"
            >
              <div className="space-y-1">
                {/* Main Navigation */}
                <div className="space-y-1">
                  <button 
                    onClick={handleHomeClick}
                    className="flex items-center w-full text-left font-medium text-foreground py-3 px-4 rounded-[16px] hover:bg-accent/50 transition-colors duration-200"
                  >
                    <Home className="w-5 h-5 mr-3 text-[var(--monday-blue)]" />
                    Home
                  </button>
                  
                  {/* Product Section */}
                  <div className="py-2">
                    <button 
                      onClick={handleProductClick}
                      className="flex items-center w-full text-left font-medium text-foreground py-3 px-4 rounded-[16px] hover:bg-accent/50 transition-colors duration-200"
                    >
                      <Package className="w-5 h-5 mr-3 text-[var(--monday-blue)]" />
                      Produto
                    </button>
                    <div className="ml-8 mt-2 space-y-1">
                      {productFeatures.slice(0, 4).map((feature) => (
                        <div 
                          key={feature.name} 
                          onClick={handleProductClick}
                          className="flex items-center py-2 px-3 cursor-pointer rounded-[12px] hover:bg-accent/30 transition-colors duration-200"
                        >
                          <feature.icon className="w-4 h-4 mr-3 text-[var(--monday-blue)]" />
                          <span className="text-sm text-muted-foreground">{feature.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button 
                    onClick={handlePricingClick}
                    className="flex items-center w-full text-left font-medium text-foreground py-3 px-4 rounded-[16px] hover:bg-accent/50 transition-colors duration-200"
                  >
                    <CreditCard className="w-5 h-5 mr-3 text-[var(--monday-green)]" />
                    Preços
                  </button>
                  
                  <button 
                    onClick={handleClientsClick}
                    className="flex items-center w-full text-left font-medium text-foreground py-3 px-4 rounded-[16px] hover:bg-accent/50 transition-colors duration-200"
                  >
                    <Building2 className="w-5 h-5 mr-3 text-[var(--monday-purple)]" />
                    Clientes
                  </button>
                  
                  <button 
                    onClick={handleFAQClick}
                    className="flex items-center w-full text-left font-medium text-foreground py-3 px-4 rounded-[16px] hover:bg-accent/50 transition-colors duration-200"
                  >
                    <HelpCircle className="w-5 h-5 mr-3 text-[var(--monday-yellow)]" />
                    FAQ
                  </button>
                </div>
                
                {/* Action Buttons */}
                <div className="pt-6 space-y-3 border-t border-border mt-4">
                  <Button 
                    variant="outline" 
                    onClick={handleLoginClick}
                    className="w-full rounded-[16px] font-medium py-3 border-2"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                  <Button 
                    onClick={() => { onGetStarted(); closeMenu(); }}
                    className="w-full bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white font-semibold py-3 rounded-[16px] shadow-soft"
                  >
                    Comece grátis
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
