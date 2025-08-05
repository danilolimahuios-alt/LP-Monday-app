"use client";

import { motion } from "motion/react";
import { 
  CheckSquare,
  Users,
  MessageSquare,
  Calendar,
  Clock,
  BarChart3,
  Zap,
  Settings,
  Globe,
  Shield,
  Lock,
  Eye,
  Bell,
  FileText,
  Target,
  Layers,
  ArrowRight,
  Play,
  GitBranch,
  Filter,
  Tag,
  Upload,
  Download,
  Search,
  Palette,
  Smartphone,
  Database,
  Cloud,
  Workflow
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

interface Resource {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
  color: string;
  mockupImage?: string;
}

interface ResourceCategory {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  icon: React.ElementType;
  resources: Resource[];
}

const resourceCategories: ResourceCategory[] = [
  {
    id: 'task-management',
    title: 'Gerenciamento de Tarefas',
    subtitle: 'Organize, priorize e acompanhe todas as atividades da sua equipe',
    color: 'var(--monday-green)',
    icon: CheckSquare,
    resources: [
      {
        icon: Layers,
        title: 'Boards Personalizáveis',
        description: 'Crie boards sob medida para qualquer tipo de projeto com colunas customizáveis.',
        features: ['Templates prontos', 'Colunas ilimitadas', 'Views flexíveis'],
        color: 'var(--monday-green)',
        mockupImage: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop'
      },
      {
        icon: Target,
        title: 'Gestão de Prioridades',
        description: 'Defina prioridades claras e mantenha o foco nas tarefas mais importantes.',
        features: ['Níveis de prioridade', 'Alertas automáticos', 'Deadlines visuais'],
        color: 'var(--monday-green)',
        mockupImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=250&fit=crop'
      },
      {
        icon: Filter,
        title: 'Filtros Avançados',
        description: 'Encontre rapidamente as informações que precisa com filtros inteligentes.',
        features: ['Filtros salvos', 'Busca global', 'Ordenação múltipla'],
        color: 'var(--monday-green)',
        mockupImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'
      }
    ]
  },
  {
    id: 'collaboration',
    title: 'Colaboração em Equipe',
    subtitle: 'Conecte sua equipe e trabalhem juntos em tempo real',
    color: 'var(--monday-blue)',
    icon: Users,
    resources: [
      {
        icon: MessageSquare,
        title: 'Chat Integrado',
        description: 'Converse diretamente nos projetos sem sair da plataforma.',
        features: ['Mensagens em tempo real', 'Menções @usuário', 'Histórico completo'],
        color: 'var(--monday-blue)',
        mockupImage: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=250&fit=crop'
      },
      {
        icon: FileText,
        title: 'Comentários e Anotações',
        description: 'Deixe feedback contextual diretamente nas tarefas e arquivos.',
        features: ['Comentários por item', 'Resoluções de thread', 'Anexos inline'],
        color: 'var(--monday-blue)',
        mockupImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop'
      },
      {
        icon: Eye,
        title: 'Transparência Total',
        description: 'Todos sabem quem está fazendo o quê e quando será concluído.',
        features: ['Histórico de atividades', 'Log de mudanças', 'Status em tempo real'],
        color: 'var(--monday-blue)',
        mockupImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop'
      }
    ]
  },
  {
    id: 'automation',
    title: 'Automação Inteligente',
    subtitle: 'Automatize tarefas repetitivas e ganhe mais tempo para o que importa',
    color: 'var(--monday-purple)',
    icon: Zap,
    resources: [
      {
        icon: Workflow,
        title: 'Workflows Customizados',
        description: 'Crie automações sob medida para seus processos específicos.',
        features: ['Triggers personalizados', 'Ações múltiplas', 'Condições lógicas'],
        color: 'var(--monday-purple)',
        mockupImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop'
      },
      {
        icon: Bell,
        title: 'Notificações Smart',
        description: 'Receba alertas relevantes no momento certo, sem spam.',
        features: ['Filtros inteligentes', 'Múltiplos canais', 'Digest diário'],
        color: 'var(--monday-purple)',
        mockupImage: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=400&h=250&fit=crop'
      },
      {
        icon: GitBranch,
        title: 'Regras de Negócio',
        description: 'Implemente suas regras de negócio diretamente no sistema.',
        features: ['Validações automáticas', 'Aprovações em cadeia', 'Escalações'],
        color: 'var(--monday-purple)',
        mockupImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=250&fit=crop'
      }
    ]
  },
  {
    id: 'integrations',
    title: 'Integrações Poderosas',
    subtitle: 'Conecte todas suas ferramentas favoritas em um só lugar',
    color: 'var(--monday-orange)',
    icon: Globe,
    resources: [
      {
        icon: Cloud,
        title: 'Conectores Nativos',
        description: 'Integre facilmente com Slack, Google, Microsoft e mais de 40+ ferramentas.',
        features: ['Setup em 1 clique', 'Sincronização bidirecional', 'Mapeamento de dados'],
        color: 'var(--monday-orange)',
        mockupImage: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop'
      },
      {
        icon: Database,
        title: 'API Completa',
        description: 'Desenvolva integrações customizadas com nossa API REST robusta.',
        features: ['Documentação completa', 'SDKs oficiais', 'Webhooks em tempo real'],
        color: 'var(--monday-orange)',
        mockupImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
      },
      {
        icon: Upload,
        title: 'Importação de Dados',
        description: 'Migre facilmente de outras plataformas sem perder informações.',
        features: ['CSV/Excel', 'Trello/Asana', 'Migração assistida'],
        color: 'var(--monday-orange)',
        mockupImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'
      }
    ]
  },
  {
    id: 'analytics',
    title: 'Relatórios e Analytics',
    subtitle: 'Tome decisões baseadas em dados com insights em tempo real',
    color: 'var(--monday-yellow)',
    icon: BarChart3,
    resources: [
      {
        icon: BarChart3,
        title: 'Dashboards Interativos',
        description: 'Visualize métricas importantes em dashboards personalizáveis.',
        features: ['Widgets customizáveis', 'Tempo real', 'Drill-down'],
        color: 'var(--monday-yellow)',
        mockupImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
      },
      {
        icon: Clock,
        title: 'Time Tracking',
        description: 'Monitore o tempo gasto em cada projeto e otimize a produtividade.',
        features: ['Timer integrado', 'Relatórios de horas', 'Análise de eficiência'],
        color: 'var(--monday-yellow)',
        mockupImage: 'https://images.unsplash.com/photo-1590479773265-7464e5d48118?w=400&h=250&fit=crop'
      },
      {
        icon: Download,
        title: 'Exportação Flexível',
        description: 'Exporte dados em diversos formatos para análises externas.',
        features: ['PDF/Excel/CSV', 'Relatórios agendados', 'Templates customizados'],
        color: 'var(--monday-yellow)',
        mockupImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop'
      }
    ]
  },
  {
    id: 'security',
    title: 'Segurança e Controle',
    subtitle: 'Mantenha seus dados seguros com controles de acesso granulares',
    color: 'var(--monday-pink)',
    icon: Shield,
    resources: [
      {
        icon: Lock,
        title: 'Controle de Acesso',
        description: 'Defina permissões específicas para cada usuário e projeto.',
        features: ['Roles personalizados', 'Acesso por projeto', 'Auditoria completa'],
        color: 'var(--monday-pink)',
        mockupImage: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop'
      },
      {
        icon: Shield,
        title: 'Segurança Enterprise',
        description: 'Criptografia, backup e conformidade para empresas exigentes.',
        features: ['SSL 256-bits', 'LGPD/GDPR', '99.9% uptime'],
        color: 'var(--monday-pink)',
        mockupImage: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop'
      },
      {
        icon: Eye,
        title: 'Auditoria e Logs',
        description: 'Rastreie todas as atividades com logs detalhados e relatórios de auditoria.',
        features: ['Log de atividades', 'Relatórios de acesso', 'Compliance'],
        color: 'var(--monday-pink)',
        mockupImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
      }
    ]
  }
];

interface FeaturesPageProps {
  onGetStarted: () => void;
}

export function FeaturesPage({ onGetStarted }: FeaturesPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-green)]/10 text-[var(--monday-green)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Settings className="w-4 h-4" />
              <span>Recursos</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Todos os recursos que você precisa
              <br />
              para <span className="text-gradient-primary">gerenciar projetos em equipe</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
              Uma plataforma completa que reúne todas as ferramentas essenciais para 
              colaboração, automação, análise e controle de projetos em um só lugar.
            </p>
          </motion.div>

          {/* Hero Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-[24px] shadow-soft-lg border border-border overflow-hidden">
              <div className="h-12 bg-[var(--gray-light)] flex items-center px-6 space-x-2">
                <div className="w-3 h-3 rounded-full bg-[var(--monday-green)]" />
                <div className="w-3 h-3 rounded-full bg-[var(--monday-yellow)]" />
                <div className="w-3 h-3 rounded-full bg-[var(--monday-pink)]" />
              </div>
              <div className="p-8">
                <img 
                  src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=500&fit=crop" 
                  alt="ProjectFlow Dashboard"
                  className="w-full h-auto rounded-[16px]"
                />
              </div>
            </div>
            <div className="absolute -top-8 -left-8 w-16 h-16 bg-[var(--monday-green)] rounded-full blur-xl opacity-20" />
            <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-[var(--monday-blue)] rounded-full blur-xl opacity-20" />
          </motion.div>
        </div>
      </section>

      {/* Feature Categories */}
      {resourceCategories.map((category, categoryIndex) => (
        <section key={category.id} className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center space-x-3 mb-6">
                <div 
                  className="w-16 h-16 rounded-[20px] flex items-center justify-center"
                  style={{ backgroundColor: `${category.color}15` }}
                >
                  <category.icon className="w-8 h-8" style={{ color: category.color }} />
                </div>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                {category.title}
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {category.subtitle}
              </p>
            </motion.div>

            {/* Resources Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {category.resources.map((resource, resourceIndex) => (
                <motion.div
                  key={resourceIndex}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: resourceIndex * 0.2 }}
                  className="group"
                >
                  <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 overflow-hidden">
                    {/* Resource Mockup */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={resource.mockupImage}
                        alt={resource.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div 
                        className="absolute top-4 left-4 w-12 h-12 rounded-[16px] flex items-center justify-center backdrop-blur-sm"
                        style={{ backgroundColor: `${resource.color}20` }}
                      >
                        <resource.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    <CardContent className="p-8">
                      <h3 className="text-xl font-bold text-foreground mb-3">{resource.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {resource.description}
                      </p>

                      {/* Feature List */}
                      <div className="space-y-3">
                        {resource.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-3">
                            <div 
                              className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                              style={{ backgroundColor: `${resource.color}20` }}
                            >
                              <CheckSquare className="w-3 h-3" style={{ color: resource.color }} />
                            </div>
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Try Feature Button */}
                      <div className="mt-8">
                        <Button 
                          variant="outline" 
                          className="w-full rounded-[16px] border-2 hover:border-current group-hover:scale-[1.02] transition-all duration-200"
                          style={{ 
                            borderColor: `${resource.color}30`,
                            color: resource.color
                          }}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Experimentar recurso
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Mobile Experience Section */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-[20px] flex items-center justify-center">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Acesso <span className="text-gradient-primary">multiplataforma</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Trabalhe de qualquer lugar com apps nativos para iOS, Android e web responsivo
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Smartphone, title: 'Mobile Apps', desc: 'iOS & Android nativos' },
              { icon: Globe, title: 'Web App', desc: 'Responsivo e PWA' },
              { icon: Cloud, title: 'Sync Total', desc: 'Dados sempre atualizados' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-[var(--monday-blue)]/10 rounded-[16px] flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-[var(--monday-blue)]" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-[var(--monday-green)]/5 via-[var(--monday-blue)]/5 to-[var(--monday-purple)]/5 border-border rounded-[32px] shadow-soft-lg overflow-hidden">
              <CardContent className="p-12 text-center relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="grid grid-cols-12 grid-rows-8 w-full h-full">
                    {[...Array(96)].map((_, i) => (
                      <div key={i} className="border border-[var(--monday-blue)]" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
                    <Zap className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Pronto para transformar sua
                    <br />
                    <span className="text-gradient-primary">gestão de projetos?</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Teste todos esses recursos gratuitamente por 14 dias. 
                    Não precisa de cartão de crédito.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                    <Button 
                      size="lg"
                      onClick={onGetStarted}
                      className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg rounded-[16px]"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Experimentar grátis
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>

                  {/* Feature Highlights */}
                  <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <CheckSquare className="w-4 h-4 text-[var(--monday-green)]" />
                      <span>14 dias grátis</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-[var(--monday-blue)]" />
                      <span>Sem cartão</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-[var(--monday-purple)]" />
                      <span>Setup em 5min</span>
                    </div>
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