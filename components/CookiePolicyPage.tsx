"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Cookie,
  Shield,
  Eye,
  BarChart3,
  Target,
  Settings,
  CheckCircle,
  XCircle,
  AlertCircle,
  Info,
  ExternalLink,
  Calendar,
  FileText,
  Globe,
  Users,
  Database,
  Monitor,
  Smartphone,
  ArrowRight,
  ToggleLeft,
  ToggleRight,
  RefreshCw,
  MessageSquare
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Switch } from "./ui/switch";

interface CookieCategory {
  id: string;
  name: string;
  description: string;
  essential: boolean;
  examples: string[];
  purpose: string;
  retention: string;
  icon: React.ElementType;
  enabled: boolean;
}

interface BrowserGuide {
  name: string;
  icon: React.ElementType;
  steps: string[];
}

interface CookiePolicyPageProps {
  onManagePreferences: () => void;
  onContactSupport: () => void;
}

export function CookiePolicyPage({ onManagePreferences, onContactSupport }: CookiePolicyPageProps) {
  const [cookiePreferences, setCookiePreferences] = useState<Record<string, boolean>>({
    essential: true, // Always true, can't be disabled
    analytics: true,
    marketing: false,
    functional: true
  });

  const cookieCategories: CookieCategory[] = [
    {
      id: "essential",
      name: "Cookies Essenciais",
      description: "Necessários para o funcionamento básico da plataforma",
      essential: true,
      examples: ["Sessão de login", "Preferências de idioma", "Carrinho de compras", "Segurança CSRF"],
      purpose: "Garantir funcionalidades básicas e segurança da plataforma",
      retention: "Até o fim da sessão ou 1 ano",
      icon: Shield,
      enabled: cookiePreferences.essential
    },
    {
      id: "analytics",
      name: "Cookies Analíticos",
      description: "Nos ajudam a entender como você usa a plataforma",
      essential: false,
      examples: ["Google Analytics", "Métricas de performance", "Mapas de calor", "Tempo de sessão"],
      purpose: "Melhorar a experiência do usuário e performance da plataforma",
      retention: "24 meses",
      icon: BarChart3,
      enabled: cookiePreferences.analytics
    },
    {
      id: "functional",
      name: "Cookies Funcionais",
      description: "Melhoram a funcionalidade e personalização",
      essential: false,
      examples: ["Tema escuro/claro", "Layout personalizado", "Chat ao vivo", "Integrações"],
      purpose: "Lembrar suas preferências e personalizar a experiência",
      retention: "12 meses",
      icon: Settings,
      enabled: cookiePreferences.functional
    },
    {
      id: "marketing",
      name: "Cookies de Marketing",
      description: "Utilizados para publicidade direcionada",
      essential: false,
      examples: ["Facebook Pixel", "Google Ads", "LinkedIn Insight", "Remarketing"],
      purpose: "Mostrar anúncios relevantes e medir eficácia de campanhas",
      retention: "13 meses",
      icon: Target,
      enabled: cookiePreferences.marketing
    }
  ];

  const browserGuides: BrowserGuide[] = [
    {
      name: "Google Chrome",
      icon: Globe,
      steps: [
        "Clique em ⋮ (três pontos) no canto superior direito",
        "Selecione 'Configurações'",
        "Clique em 'Privacidade e segurança'",
        "Selecione 'Cookies e outros dados do site'",
        "Escolha suas preferências de cookies"
      ]
    },
    {
      name: "Mozilla Firefox",
      icon: Monitor,
      steps: [
        "Clique em ☰ (três linhas) no canto superior direito",
        "Selecione 'Configurações'",
        "Vá para 'Privacidade e Segurança'",
        "Em 'Cookies e dados de sites', clique em 'Gerenciar dados'",
        "Configure suas preferências"
      ]
    },
    {
      name: "Safari",
      icon: Globe,
      steps: [
        "No menu Safari, clique em 'Preferências'",
        "Selecione a aba 'Privacidade'",
        "Em 'Cookies e dados de websites', escolha sua opção",
        "Clique em 'Gerenciar dados de websites' para mais controle"
      ]
    }
  ];

  const handleCookieToggle = (categoryId: string, enabled: boolean) => {
    if (categoryId === 'essential') return; // Can't disable essential cookies
    
    setCookiePreferences(prev => ({
      ...prev,
      [categoryId]: enabled
    }));
  };

  const handleSavePreferences = () => {
    // Here you would save preferences to localStorage and update cookie consent
    localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences));
    
    // Trigger actual cookie management
    onManagePreferences();
    
    // Show success message
    console.log('Cookie preferences saved:', cookiePreferences);
  };

  const handleAcceptAll = () => {
    const allAccepted = {
      essential: true,
      analytics: true,
      marketing: true,
      functional: true
    };
    setCookiePreferences(allAccepted);
    localStorage.setItem('cookiePreferences', JSON.stringify(allAccepted));
    onManagePreferences();
  };

  const handleRejectAll = () => {
    const onlyEssential = {
      essential: true,
      analytics: false,
      marketing: false,
      functional: false
    };
    setCookiePreferences(onlyEssential);
    localStorage.setItem('cookiePreferences', JSON.stringify(onlyEssential));
    onManagePreferences();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-orange)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-yellow)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-orange)]/10 text-[var(--monday-orange)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Cookie className="w-4 h-4" />
              <span>Política de Cookies</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Política de
              <br />
              <span className="text-gradient-primary">Cookies</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Explicamos de forma transparente como utilizamos cookies para melhorar 
              sua experiência e como você pode controlá-los.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Atualizado: 1º de fevereiro de 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Versão 1.2</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What are Cookies */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-soft-lg">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[var(--monday-orange)] to-[var(--monday-yellow)] rounded-full flex items-center justify-center">
                    <Cookie className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground mb-4">O que são Cookies?</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    Cookies são pequenos arquivos de texto armazenados em seu dispositivo quando 
                    você visita nosso site. Eles nos ajudam a lembrar suas preferências e 
                    melhorar sua experiência.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      title: "Temporários",
                      description: "Removidos quando você fecha o navegador",
                      icon: RefreshCw,
                      color: "var(--monday-blue)"
                    },
                    {
                      title: "Persistentes",
                      description: "Permanecem até data de expiração definida",
                      icon: Database,
                      color: "var(--monday-green)"
                    },
                    {
                      title: "Terceiros",
                      description: "Criados por serviços externos integrados",
                      icon: Globe,
                      color: "var(--monday-purple)"
                    }
                  ].map((type, index) => {
                    const TypeIcon = type.icon;
                    return (
                      <Card key={index} className="border-border text-center">
                        <CardContent className="p-6">
                          <div 
                            className="w-12 h-12 mx-auto mb-4 rounded-[12px] flex items-center justify-center"
                            style={{ backgroundColor: `${type.color}15` }}
                          >
                            <TypeIcon className="w-6 h-6" style={{ color: type.color }} />
                          </div>
                          <h3 className="font-bold text-foreground mb-2">{type.title}</h3>
                          <p className="text-sm text-muted-foreground">{type.description}</p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Cookie Categories */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Tipos de <span className="text-gradient-primary">Cookies</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Utilizamos diferentes tipos de cookies para diferentes finalidades
            </p>
          </motion.div>

          <div className="space-y-6">
            {cookieCategories.map((category, index) => {
              const CategoryIcon = category.icon;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border-border">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div 
                            className="w-12 h-12 rounded-[12px] flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `var(--monday-orange)15` }}
                          >
                            <CategoryIcon className="w-6 h-6 text-[var(--monday-orange)]" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-xl font-bold text-foreground">{category.name}</h3>
                              {category.essential && (
                                <Badge className="bg-[var(--monday-green)]/10 text-[var(--monday-green)] text-xs">
                                  Essencial
                                </Badge>
                              )}
                            </div>
                            <p className="text-muted-foreground">{category.description}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={category.enabled}
                            onCheckedChange={(checked) => handleCookieToggle(category.id, checked)}
                            disabled={category.essential}
                          />
                          <span className="text-sm text-muted-foreground">
                            {category.enabled ? 'Ativado' : 'Desativado'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Exemplos:</h4>
                          <ul className="space-y-1">
                            {category.examples.map((example, idx) => (
                              <li key={idx} className="flex items-center space-x-2 text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-[var(--monday-orange)] rounded-full" />
                                <span>{example}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Finalidade:</h4>
                          <p className="text-sm text-muted-foreground">{category.purpose}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Retenção:</h4>
                          <p className="text-sm text-muted-foreground">{category.retention}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cookie Preferences */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-[var(--monday-orange)]/5 via-[var(--monday-yellow)]/5 to-[var(--monday-orange)]/5 border-border rounded-[32px] shadow-soft-lg">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[var(--monday-orange)] to-[var(--monday-yellow)] rounded-full flex items-center justify-center">
                    <Settings className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Gerencie suas
                    <br />
                    <span className="text-gradient-primary">Preferências</span>
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    Você tem controle total sobre quais cookies aceitar. 
                    Suas preferências serão salvas e respeitadas.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <Button 
                    size="lg"
                    onClick={handleAcceptAll}
                    className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 px-8 py-3 rounded-[16px]"
                  >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Aceitar todos
                  </Button>
                  
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={handleSavePreferences}
                    className="border-2 px-8 py-3 rounded-[16px]"
                  >
                    <Settings className="w-5 h-5 mr-2" />
                    Salvar preferências
                  </Button>
                  
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={handleRejectAll}
                    className="border-2 px-8 py-3 rounded-[16px]"
                  >
                    <XCircle className="w-5 h-5 mr-2" />
                    Apenas essenciais
                  </Button>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Lembre-se:</strong> Você pode alterar suas preferências a qualquer momento 
                    revisitando esta página ou clicando no ícone de cookies no rodapé.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Browser Settings */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Configurações do <span className="text-gradient-primary">Navegador</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Como desativar cookies diretamente no seu navegador
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {browserGuides.map((browser, index) => {
              const BrowserIcon = browser.icon;
              return (
                <motion.div
                  key={browser.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border-border h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-blue)]/15 flex items-center justify-center">
                          <BrowserIcon className="w-5 h-5 text-[var(--monday-blue)]" />
                        </div>
                        <h3 className="font-bold text-foreground">{browser.name}</h3>
                      </div>
                      
                      <ol className="space-y-3">
                        {browser.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                              {stepIndex + 1}
                            </div>
                            <span className="text-sm text-muted-foreground leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8"
          >
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Importante:</strong> Desativar todos os cookies pode afetar a funcionalidade 
                de muitos sites, incluindo o ProjectFlow. Recomendamos manter pelo menos os cookies essenciais.
              </AlertDescription>
            </Alert>
          </motion.div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-[var(--monday-orange)]/5 via-[var(--monday-yellow)]/5 to-[var(--monday-green)]/5 border-border rounded-[32px] shadow-soft-lg overflow-hidden">
              <CardContent className="p-12 text-center relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="grid grid-cols-12 grid-rows-8 w-full h-full">
                    {[...Array(96)].map((_, i) => (
                      <div key={i} className="border border-[var(--monday-orange)]" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-orange)] to-[var(--monday-yellow)] rounded-full flex items-center justify-center">
                    <MessageSquare className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Dúvidas sobre
                    <br />
                    <span className="text-gradient-primary">cookies?</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Nossa equipe está disponível para esclarecer qualquer dúvida sobre 
                    o uso de cookies e suas preferências de privacidade.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      size="lg"
                      onClick={onContactSupport}
                      className="bg-gradient-to-r from-[var(--monday-orange)] to-[var(--monday-yellow)] text-white hover:opacity-90 transition-opacity duration-200 px-8 py-4 text-lg rounded-[16px]"
                    >
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Falar com suporte
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>

                    <Button 
                      size="lg"
                      variant="outline"
                      className="border-2 px-8 py-4 text-lg rounded-[16px]"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Mais sobre privacidade
                    </Button>
                  </div>

                  <div className="mt-8 text-sm text-muted-foreground">
                    <p>
                      <strong>Atendimento:</strong> Segunda a sexta, 9h às 18h | 
                      <strong> E-mail:</strong> cookies@projectflow.com
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}