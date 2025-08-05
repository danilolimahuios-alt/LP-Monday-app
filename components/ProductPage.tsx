"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { 
  ArrowRight, 
  Play, 
  Pause,
  ChevronDown,
  Check,
  Shield,
  Zap,
  Users,
  HeadphonesIcon,
  Accessibility,
  Folder,
  MessageSquare,
  BarChart3,
  Settings,
  Calendar,
  Bot,
  Smartphone,
  Download,
  ArrowLeft,
  Star,
  Eye
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";

const modules = [
  {
    id: 'boards',
    title: 'Boards & Visualizações',
    description: 'Kanban, Tabela, Gantt e Calendário em uma interface única. Múltiplas visualizações para diferentes necessidades da equipe.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    icon: Folder,
    color: 'var(--monday-blue)',
    features: [
      'Kanban drag & drop intuitivo',
      'Tabelas customizáveis',
      'Gantt com dependências',
      'Calendário sincronizado',
      'Filtros avançados',
      'Templates prontos'
    ]
  },
  {
    id: 'chat',
    title: 'Chat & Mensagens',
    description: 'Comunicação contextual integrada. Chat por projeto, menções, arquivos compartilhados e videochamadas sem sair da plataforma.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop',
    icon: MessageSquare,
    color: 'var(--monday-green)',
    benefits: [
      'Comunicação contextual por projeto',
      'Menções @usuario e notificações inteligentes',
      'Compartilhamento de arquivos integrado',
      'Videochamadas com gravação',
      'Histórico completo de conversas',
      'Status online/offline da equipe'
    ]
  },
  {
    id: 'analytics',
    title: 'Analytics & Relatórios',
    description: 'Dashboards em tempo real com KPIs personalizados. Métricas de produtividade, insights automáticos e relatórios exportáveis.',
    image: 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?w=600&h=400&fit=crop',
    icon: BarChart3,
    color: 'var(--monday-purple)',
    metrics: [
      'Velocidade média da equipe',
      'Taxa de conclusão de projetos',
      'Tempo médio por tarefa',
      'Burndown charts automáticos',
      'Análise de carga de trabalho',
      'ROI de projetos'
    ]
  },
  {
    id: 'automation',
    title: 'Automação Inteligente',
    description: 'Workflows automatizados que eliminam tarefas repetitivas. Triggers personalizados, ações automáticas e integrações.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop',
    icon: Bot,
    color: 'var(--monday-orange)',
    automations: [
      'Mover tarefa quando status muda',
      'Notificar equipe sobre prazos',
      'Criar subtarefas automaticamente',
      'Atualizar calendário do Google',
      'Enviar resumo semanal por email',
      'Integrar com Slack/Teams'
    ]
  },
  {
    id: 'teams',
    title: 'Gestão de Equipes',
    description: 'Controle completo de permissões, carga de trabalho e performance. Hierarquias flexíveis e gestão de recursos.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
    icon: Users,
    color: 'var(--monday-pink)',
    teamFeatures: [
      'Permissões granulares por projeto',
      'Visualização de carga de trabalho',
      'Time tracking automático',
      'Performance individual',
      'Gestão de recursos',
      'Onboarding de novos membros'
    ]
  },
  {
    id: 'integrations',
    title: 'Integrações & API',
    description: 'Conecte com 100+ ferramentas. API aberta, webhooks personalizados e sincronização automática com seu stack.',
    image: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=600&h=400&fit=crop',
    icon: Settings,
    color: 'var(--monday-yellow)',
    integrations: [
      'Google Workspace completo',
      'Slack, Teams, Discord',
      'GitHub, GitLab, Bitbucket',
      'Figma, Adobe Creative Suite',
      'Zapier (5000+ apps)',
      'API REST documentada'
    ]
  }
];

const differentials = [
  {
    icon: Shield,
    title: 'Segurança Enterprise',
    description: 'Criptografia SSL/TLS, conformidade LGPD/GDPR, backups automáticos e auditoria completa.'
  },
  {
    icon: Zap,
    title: 'Facilidade de Uso',
    description: 'Interface intuitiva, onboarding guiado e curva de aprendizado rápida para toda a equipe.'
  },
  {
    icon: HeadphonesIcon,
    title: 'Suporte 24/7',
    description: 'Chat, email, videochamada e base de conhecimento completa. Gerente de sucesso dedicado.'
  },
  {
    icon: Accessibility,
    title: 'Acessibilidade Total',
    description: 'Design inclusivo, navegação por teclado, leitores de tela e conformidade WCAG 2.1.'
  }
];

const demoScreenshots = [
  {
    title: 'Navegação entre Boards',
    description: 'Transição fluida entre diferentes visualizações',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop'
  },
  {
    title: 'Criação de Tarefas',
    description: 'Processo rápido e intuitivo',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop'
  },
  {
    title: 'Chat em Tempo Real',
    description: 'Comunicação contextual integrada',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=500&fit=crop'
  },
  {
    title: 'Automações Funcionando',
    description: 'Workflows automatizados em ação',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=500&fit=crop'
  }
];

const productFAQ = [
  {
    question: 'Posso exportar meus dados?',
    answer: 'Sim! Oferecemos exportação completa de dados em diversos formatos (CSV, Excel, JSON, PDF). Você pode exportar projetos específicos ou todos os dados de uma vez. Também temos APIs para exportação automática e backups programados.'
  },
  {
    question: 'Tem app mobile?',
    answer: 'Sim! Temos apps nativos para iOS e Android com todas as funcionalidades principais. Você pode gerenciar projetos, responder mensagens, atualizar tarefas e receber notificações push. O app funciona offline com sincronização automática.'
  },
  {
    question: 'Como funciona a automação?',
    answer: 'Nossa automação usa triggers (gatilhos) e ações. Por exemplo: "Quando status muda para Concluído → Notificar cliente por email". Você pode criar workflows personalizados sem código, usar templates prontos ou configurar automações complexas com nossa API.'
  }
];

interface ProductPageProps {
  onGetStarted: () => void;
}

export function ProductPage({ onGetStarted }: ProductPageProps) {
  const [currentDemo, setCurrentDemo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<string[]>([]);

  const toggleFAQ = (value: string) => {
    setOpenFAQ(prev => 
      prev.includes(value) 
        ? prev.filter(item => item !== value)
        : [...prev, value]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] px-4 py-2 rounded-full text-sm font-medium mb-8">
                <Folder className="w-4 h-4" />
                <span>Produto</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Tudo que sua equipe precisa para ser
                <br />
                <span className="text-gradient-primary">mais produtiva</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Plataforma completa de gestão de projetos que une planejamento, 
                execução e análise em uma interface intuitiva. Aumente a produtividade 
                da sua equipe em até 40%.
              </p>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                <Button 
                  size="lg"
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4"
                >
                  Teste gratuito por 14 dias
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-[var(--monday-blue)]/20 text-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/10 px-8 py-4"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Ver demonstração
                </Button>
              </div>

              {/* Trust indicators */}
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 fill-[var(--monday-yellow)] text-[var(--monday-yellow)]" />
                  <span>4.9/5 (2.5k reviews)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-[var(--monday-green)]" />
                  <span>10.000+ equipes</span>
                </div>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-card border border-border rounded-[24px] p-6 shadow-soft-lg overflow-hidden">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <div className="aspect-video rounded-[12px] overflow-hidden bg-gradient-to-br from-[var(--monday-blue)]/10 to-[var(--monday-green)]/10">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop"
                    alt="ProjectFlow Interface"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-[var(--monday-green)] rounded-full flex items-center justify-center shadow-soft">
                <Check className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-[var(--monday-blue)] rounded-full flex items-center justify-center shadow-soft">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Modules */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Módulos <span className="text-gradient-primary">principais</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Cada módulo foi pensado para resolver um problema específico da gestão de projetos, 
              mas funcionam integrados para uma experiência fluida.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {modules.map((module, index) => (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 overflow-hidden">
                  {/* Module Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={module.image}
                      alt={module.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: module.color }}
                      >
                        <module.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-gradient-primary transition-all duration-300">
                      {module.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {module.description}
                    </p>

                    {/* Dynamic content based on module */}
                    <div className="space-y-3">
                      {module.features && module.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: module.color }} />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                      
                      {module.benefits && module.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <Check className="w-4 h-4 text-[var(--monday-green)]" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </div>
                      ))}

                      {module.metrics && (
                        <div className="grid grid-cols-2 gap-2">
                          {module.metrics.map((metric, idx) => (
                            <div key={idx} className="bg-accent rounded-lg p-3 text-center">
                              <div className="text-sm font-medium text-foreground">{metric}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {module.automations && module.automations.map((automation, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <Bot className="w-4 h-4 text-[var(--monday-orange)]" />
                          <span className="text-sm text-muted-foreground">{automation}</span>
                        </div>
                      ))}

                      {module.teamFeatures && module.teamFeatures.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <Users className="w-4 h-4 text-[var(--monday-pink)]" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}

                      {module.integrations && module.integrations.map((integration, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <Settings className="w-4 h-4 text-[var(--monday-yellow)]" />
                          <span className="text-sm text-muted-foreground">{integration}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Por que escolher o <span className="text-gradient-primary">ProjectFlow</span>?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[var(--monday-green)]/10 to-[var(--monday-blue)]/10 rounded-full flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-[var(--monday-blue)]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Demo */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-purple)]/10 text-[var(--monday-purple)] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Eye className="w-4 h-4" />
              <span>Demonstração</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Veja o sistema em <span className="text-gradient-primary">ação</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Navegação fluida, criação intuitiva e automações poderosas. 
              Tudo pensado para maximizar a produtividade da sua equipe.
            </p>
          </motion.div>

          {/* Demo Player */}
          <div className="relative bg-card border border-border rounded-[32px] p-8 shadow-soft-lg overflow-hidden mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <Badge variant="secondary">{demoScreenshots[currentDemo].title}</Badge>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-8 h-8 p-0"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
            </div>

            <div className="relative aspect-video rounded-[16px] overflow-hidden bg-gradient-to-br from-[var(--monday-blue)]/10 to-[var(--monday-green)]/10">
              <img
                src={demoScreenshots[currentDemo].image}
                alt={demoScreenshots[currentDemo].title}
                className="w-full h-full object-cover"
              />
              
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200">
                <Button
                  size="lg"
                  className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                >
                  <Play className="w-6 h-6 mr-2" />
                  Reproduzir demonstração
                </Button>
              </div>
            </div>

            <div className="mt-6 text-center">
              <h3 className="text-xl font-bold text-foreground mb-2">
                {demoScreenshots[currentDemo].title}
              </h3>
              <p className="text-muted-foreground">
                {demoScreenshots[currentDemo].description}
              </p>
            </div>
          </div>

          {/* Demo Navigation */}
          <div className="flex items-center justify-center space-x-4 overflow-x-auto">
            {demoScreenshots.map((demo, index) => (
              <button
                key={index}
                onClick={() => setCurrentDemo(index)}
                className={`flex-shrink-0 p-3 rounded-[12px] border transition-all duration-200 ${
                  index === currentDemo 
                    ? 'border-[var(--monday-blue)] bg-[var(--monday-blue)]/10' 
                    : 'border-border hover:border-accent'
                }`}
              >
                <div className="w-16 h-10 rounded-lg overflow-hidden">
                  <img
                    src={demo.image}
                    alt={demo.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Intermediário */}
      <section className="py-16 bg-gradient-to-r from-[var(--monday-green)]/10 to-[var(--monday-blue)]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Pronto para revolucionar seus projetos?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Teste gratuitamente por 14 dias. Sem cartão de crédito, sem compromisso.
            </p>
            <Button 
              size="lg"
              onClick={onGetStarted}
              className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4"
            >
              Começar teste gratuito
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Product FAQ */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Perguntas sobre o <span className="text-gradient-primary">produto</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Esclarecemos as dúvidas mais comuns sobre funcionalidades e recursos.
            </p>
          </motion.div>

          <div className="space-y-4">
            {productFAQ.map((item, index) => (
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

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground mb-4">Não encontrou sua resposta?</p>
            <Button variant="outline">
              <MessageSquare className="w-4 h-4 mr-2" />
              Falar com especialista
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}