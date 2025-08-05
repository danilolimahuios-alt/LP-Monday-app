"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { 
  Check, 
  X,
  Star,
  ArrowRight,
  ChevronDown,
  Users,
  Zap,
  Shield,
  CreditCard,
  HelpCircle,
  Phone,
  Crown,
  Building2,
  Rocket,
  Heart
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";

const plans = [
  {
    id: 'free',
    name: 'Grátis',
    price: 'R$ 0',
    period: 'sempre',
    description: 'Perfeito para equipes pequenas começando a se organizar',
    icon: Heart,
    color: 'var(--monday-green)',
    popular: false,
    features: [
      'Até 5 usuários',
      '3 projetos ativos',
      '100 tarefas por projeto',
      '1 workspace',
      'Boards básicos (Kanban)',
      'Suporte por email',
      'Templates básicos',
      'Mobile app',
      '1GB de armazenamento'
    ],
    limitations: [
      'Sem automações',
      'Sem relatórios avançados',
      'Sem integrações',
      'Suporte limitado'
    ],
    ctaText: 'Comece grátis',
    ctaVariant: 'outline' as const
  },
  {
    id: 'professional',
    name: 'Profissional',
    price: 'R$ 29',
    period: 'por usuário/mês',
    description: 'Ideal para equipes que querem maximizar produtividade',
    icon: Rocket,
    color: 'var(--monday-blue)',
    popular: true,
    features: [
      'Usuários ilimitados',
      'Projetos ilimitados',
      'Tarefas ilimitadas',
      'Workspaces ilimitados',
      'Todas as visualizações (Kanban, Gantt, Calendário)',
      'Automações avançadas',
      'Relatórios e analytics',
      'Integrações (100+ apps)',
      'Suporte prioritário',
      'Templates premium',
      'Time tracking',
      '50GB por usuário',
      'Histórico completo'
    ],
    limitations: [],
    ctaText: 'Teste grátis por 14 dias',
    ctaVariant: 'default' as const
  },
  {
    id: 'enterprise',
    name: 'Empresa',
    price: 'R$ 69',
    period: 'por usuário/mês',
    description: 'Solução completa para organizações que precisam de controle total',
    icon: Building2,
    color: 'var(--monday-purple)',
    popular: false,
    features: [
      'Tudo do Profissional',
      'Onboarding dedicado',
      'Gerente de sucesso',
      'Permissões avançadas',
      'Single Sign-On (SSO)',
      'Auditoria completa',
      'SLA garantido (99.9%)',
      'Integrações customizadas',
      'Suporte 24/7',
      'Backup personalizado',
      'Compliance (LGPD/GDPR)',
      'Armazenamento ilimitado',
      'White-label opcional'
    ],
    limitations: [],
    ctaText: 'Solicitar demo',
    ctaVariant: 'outline' as const
  }
];

const comparisonFeatures = [
  { name: 'Usuários', free: '5', professional: 'Ilimitados', enterprise: 'Ilimitados' },
  { name: 'Projetos', free: '3', professional: 'Ilimitados', enterprise: 'Ilimitados' },
  { name: 'Armazenamento', free: '1GB', professional: '50GB/usuário', enterprise: 'Ilimitado' },
  { name: 'Boards Kanban', free: true, professional: true, enterprise: true },
  { name: 'Gantt & Timeline', free: false, professional: true, enterprise: true },
  { name: 'Automações', free: false, professional: true, enterprise: true },
  { name: 'Relatórios', free: false, professional: true, enterprise: true },
  { name: 'Integrações', free: false, professional: true, enterprise: true },
  { name: 'SSO', free: false, professional: false, enterprise: true },
  { name: 'SLA', free: false, professional: false, enterprise: true },
  { name: 'Suporte 24/7', free: false, professional: false, enterprise: true }
];

const pricingFAQ = [
  {
    question: 'Como funciona a cobrança?',
    answer: 'A cobrança é mensal ou anual, por usuário ativo. Usuários inativos não são cobrados. O plano Grátis é sempre gratuito. Você pode cancelar a qualquer momento sem taxas de cancelamento.'
  },
  {
    question: 'O período de teste é realmente grátis?',
    answer: 'Sim! 14 dias completamente grátis com acesso total ao plano Profissional. Não pedimos cartão de crédito no cadastro. Após o período, você pode escolher continuar com um plano pago ou usar o plano Grátis.'
  },
  {
    question: 'Quais são as formas de pagamento?',
    answer: 'Aceitamos cartões de crédito (Visa, Mastercard, American Express), PIX, boleto bancário e transferência. Para planos Enterprise, também oferecemos faturamento personalizado e contratos anuais.'
  },
  {
    question: 'Posso fazer upgrade ou downgrade a qualquer momento?',
    answer: 'Sim! Você pode alterar seu plano a qualquer momento. No upgrade, a diferença é cobrada proporcionalmente. No downgrade, o valor é creditado para o próximo ciclo. Sem taxas ou penalidades.'
  },
  {
    question: 'Há desconto para pagamento anual?',
    answer: 'Sim! Oferecemos 20% de desconto para pagamentos anuais. Para o plano Profissional, fica R$ 278,40 por usuário/ano (equivale a R$ 23,20/mês). Entre em contato para descontos corporativos.'
  },
  {
    question: 'E se eu cancelar?',
    answer: 'Não há fidelidade ou taxas de cancelamento. Você pode cancelar a qualquer momento e continuar usando até o final do período pago. Oferecemos exportação completa dos seus dados antes do cancelamento.'
  }
];

interface PricingPageProps {
  onGetStarted: () => void;
}

export function PricingPage({ onGetStarted }: PricingPageProps) {
  const [openFAQ, setOpenFAQ] = useState<string[]>([]);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const toggleFAQ = (value: string) => {
    setOpenFAQ(prev => 
      prev.includes(value) 
        ? prev.filter(item => item !== value)
        : [...prev, value]
    );
  };

  const getPrice = (plan: typeof plans[0]) => {
    if (plan.id === 'free') return plan.price;
    
    const basePrice = parseInt(plan.price.replace('R$ ', ''));
    if (billingCycle === 'yearly') {
      const yearlyPrice = Math.round(basePrice * 12 * 0.8); // 20% discount
      return `R$ ${yearlyPrice}`;
    }
    return plan.price;
  };

  const getPeriod = (plan: typeof plans[0]) => {
    if (plan.id === 'free') return plan.period;
    return billingCycle === 'yearly' ? 'por usuário/ano' : plan.period;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <CreditCard className="w-4 h-4" />
              <span>Preços</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Escolha o plano ideal
              <br />
              <span className="text-gradient-primary">para sua equipe</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Comece gratuitamente e escale conforme sua equipe cresce. 
              Teste todos os recursos premium por 14 dias, sem cartão de crédito.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center bg-card border border-border rounded-full p-1 mb-12">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  billingCycle === 'monthly'
                    ? 'bg-[var(--monday-blue)] text-white shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Mensal
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 text-sm font-medium rounded-full transition-all duration-200 relative ${
                  billingCycle === 'yearly'
                    ? 'bg-[var(--monday-blue)] text-white shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Anual
                <Badge className="absolute -top-2 -right-2 bg-[var(--monday-green)] text-white text-xs px-2 py-1">
                  -20%
                </Badge>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative group ${plan.popular ? 'lg:-mt-8 lg:mb-8' : ''}`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white px-4 py-2 text-sm">
                      <Crown className="w-4 h-4 mr-2" />
                      Mais Popular
                    </Badge>
                  </div>
                )}

                <Card className={`h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 ${
                  plan.popular 
                    ? 'border-[var(--monday-blue)]/20 shadow-soft-lg scale-105' 
                    : 'border-border'
                } overflow-hidden`}>
                  <CardHeader className="text-center p-8">
                    {/* Icon */}
                    <div 
                      className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${plan.color}15` }}
                    >
                      <plan.icon className="w-8 h-8" style={{ color: plan.color }} />
                    </div>

                    {/* Plan Name */}
                    <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{plan.description}</p>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-foreground">{getPrice(plan)}</span>
                        {plan.id !== 'free' && billingCycle === 'yearly' && (
                          <span className="text-lg text-muted-foreground ml-1">/ano</span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{getPeriod(plan)}</p>
                      {billingCycle === 'yearly' && plan.id !== 'free' && (
                        <p className="text-xs text-[var(--monday-green)] mt-1 font-medium">
                          Economize 20% no pagamento anual
                        </p>
                      )}
                    </div>

                    {/* CTA Button */}
                    <Button
                      onClick={onGetStarted}
                      variant={plan.ctaVariant}
                      size="lg"
                      className={`w-full ${
                        plan.popular 
                          ? 'bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90' 
                          : ''
                      }`}
                    >
                      {plan.ctaText}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardHeader>

                  <CardContent className="p-8 pt-0">
                    {/* Features */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-foreground mb-4">Inclui:</h4>
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <Check className="w-5 h-5 text-[var(--monday-green)] mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                      
                      {plan.limitations.length > 0 && (
                        <>
                          <div className="border-t border-border pt-4 mt-6">
                            <h5 className="font-medium text-muted-foreground mb-3 text-sm">Não inclui:</h5>
                            {plan.limitations.map((limitation, idx) => (
                              <div key={idx} className="flex items-start space-x-3 mb-2">
                                <X className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">{limitation}</span>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Compare todos os <span className="text-gradient-primary">recursos</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Veja exatamente o que está incluído em cada plano
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border rounded-[24px] overflow-hidden shadow-soft-lg"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-[var(--gray-light)]">
                    <th className="text-left p-6 font-semibold text-foreground min-w-[200px]">Recursos</th>
                    <th className="text-center p-6 min-w-[150px]">
                      <div className="flex flex-col items-center space-y-2">
                        <Heart className="w-6 h-6 text-[var(--monday-green)]" />
                        <span className="font-semibold text-foreground">Grátis</span>
                      </div>
                    </th>
                    <th className="text-center p-6 min-w-[150px]">
                      <div className="flex flex-col items-center space-y-2">
                        <Rocket className="w-6 h-6 text-[var(--monday-blue)]" />
                        <span className="font-semibold text-foreground">Profissional</span>
                        <Badge className="bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] border-[var(--monday-blue)]/20">
                          Popular
                        </Badge>
                      </div>
                    </th>
                    <th className="text-center p-6 min-w-[150px]">
                      <div className="flex flex-col items-center space-y-2">
                        <Building2 className="w-6 h-6 text-[var(--monday-purple)]" />
                        <span className="font-semibold text-foreground">Empresa</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, index) => (
                    <motion.tr
                      key={feature.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="border-b border-border hover:bg-accent/50 transition-colors duration-200"
                    >
                      <td className="p-6 font-medium text-foreground">{feature.name}</td>
                      <td className="text-center p-6">
                        {typeof feature.free === 'boolean' ? (
                          feature.free ? (
                            <Check className="w-5 h-5 mx-auto text-[var(--monday-green)]" />
                          ) : (
                            <X className="w-5 h-5 mx-auto text-muted-foreground" />
                          )
                        ) : (
                          <span className="text-sm text-muted-foreground">{feature.free}</span>
                        )}
                      </td>
                      <td className="text-center p-6">
                        {typeof feature.professional === 'boolean' ? (
                          feature.professional ? (
                            <Check className="w-5 h-5 mx-auto text-[var(--monday-green)]" />
                          ) : (
                            <X className="w-5 h-5 mx-auto text-muted-foreground" />
                          )
                        ) : (
                          <span className="text-sm text-muted-foreground">{feature.professional}</span>
                        )}
                      </td>
                      <td className="text-center p-6">
                        {typeof feature.enterprise === 'boolean' ? (
                          feature.enterprise ? (
                            <Check className="w-5 h-5 mx-auto text-[var(--monday-green)]" />
                          ) : (
                            <X className="w-5 h-5 mx-auto text-muted-foreground" />
                          )
                        ) : (
                          <span className="text-sm text-muted-foreground">{feature.enterprise}</span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-purple)]/10 text-[var(--monday-purple)] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <HelpCircle className="w-4 h-4" />
              <span>FAQ</span>
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Perguntas <span className="text-gradient-primary">frequentes</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Tire suas dúvidas sobre cobrança, pagamentos e planos.
            </p>
          </motion.div>

          <div className="space-y-4">
            {pricingFAQ.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Collapsible
                  open={openFAQ.includes(`faq-${index}`)}
                  onOpenChange={() => toggleFAQ(`faq-${index}`)}
                >
                  <CollapsibleTrigger asChild>
                    <button className="w-full bg-card border border-border rounded-[16px] p-6 text-left hover:shadow-soft transition-all duration-200 group">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-foreground group-hover:text-[var(--monday-blue)] transition-colors duration-200">
                          {item.question}
                        </h3>
                        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${
                          openFAQ.includes(`faq-${index}`) ? 'rotate-180' : ''
                        }`} />
                      </div>
                    </button>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="px-6 pb-6">
                      <p className="text-muted-foreground leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="py-16 bg-gradient-to-r from-[var(--monday-purple)]/10 to-[var(--monday-blue)]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card border border-border rounded-[32px] p-12 text-center relative overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="grid grid-cols-8 grid-rows-6 w-full h-full">
                {[...Array(48)].map((_, i) => (
                  <div key={i} className="border border-[var(--monday-purple)]" />
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
                <Building2 className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Precisa de algo personalizado?
              </h2>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
                Para organizações com necessidades específicas, oferecemos soluções customizadas, 
                integrações dedicadas e suporte especializado.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-[var(--monday-purple)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Falar com vendas
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                
                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-[var(--monday-green)]" />
                    <span>SOC 2 Certified</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-[var(--monday-blue)]" />
                    <span>1000+ empresas</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}