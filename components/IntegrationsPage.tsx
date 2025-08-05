"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { 
  Globe,
  Search,
  MessageSquare,
  Zap,
  FileText,
  Cloud,
  Calendar,
  BarChart3,
  Settings,
  Smartphone,
  Mail,
  ArrowRight,
  ExternalLink,
  Code,
  Users,
  CheckCircle,
  Plus,
  Filter,
  GitBranch,
  Database,
  Workflow,
  Bot,
  Video,
  Image as ImageIcon,
  Shield,
  Download,
  Upload,
  Play
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

interface Integration {
  id: string;
  name: string;
  description: string;
  category: string;
  logo: string;
  isPopular?: boolean;
  isNew?: boolean;
  setupTime: string;
  features: string[];
}

interface Category {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  count: number;
}

const integrations: Integration[] = [
  // Comunicação
  {
    id: 'slack',
    name: 'Slack',
    description: 'Receba notificações e atualizações diretamente nos seus canais do Slack.',
    category: 'communication',
    logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=80&h=80&fit=crop',
    isPopular: true,
    setupTime: '2 min',
    features: ['Notificações personalizadas', 'Comandos /slash', 'Sincronização bidirecional']
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    description: 'Integre projetos com conversas e reuniões do Teams.',
    category: 'communication',
    logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=80&h=80&fit=crop',
    setupTime: '3 min',
    features: ['Notificações em canais', 'Bot integrado', 'Reuniões conectadas']
  },
  {
    id: 'discord',
    name: 'Discord',
    description: 'Mantenha sua comunidade atualizada sobre o progresso dos projetos.',
    category: 'communication',
    logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=80&h=80&fit=crop',
    setupTime: '2 min',
    features: ['Webhooks automáticos', 'Embeds personalizados', 'Múltiplos servidores']
  },

  // Automação
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Conecte com mais de 5.000 aplicativos através de automações.',
    category: 'automation',
    logo: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=80&h=80&fit=crop',
    isPopular: true,
    setupTime: '5 min',
    features: ['5000+ apps disponíveis', 'Triggers customizados', 'Workflows complexos']
  },
  {
    id: 'make',
    name: 'Make (Integromat)',
    description: 'Crie automações visuais poderosas com cenários avançados.',
    category: 'automation',
    logo: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=80&h=80&fit=crop',
    setupTime: '10 min',
    features: ['Editor visual', 'Lógica condicional', 'Processamento em lote']
  },
  {
    id: 'ifttt',
    name: 'IFTTT',
    description: 'Automações simples que conectam seus dispositivos e serviços.',
    category: 'automation',
    logo: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=80&h=80&fit=crop',
    setupTime: '3 min',
    features: ['Automações simples', 'Dispositivos IoT', 'Geolocalização']
  },

  // Arquivos
  {
    id: 'google-drive',
    name: 'Google Drive',
    description: 'Anexe e sincronize arquivos diretamente do Google Drive.',
    category: 'files',
    logo: 'https://images.unsplash.com/photo-1586227740560-8cf2732c1531?w=80&h=80&fit=crop',
    isPopular: true,
    setupTime: '2 min',
    features: ['Anexos automáticos', 'Versionamento', 'Permissões sincronizadas']
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    description: 'Gerencie arquivos de projeto com integração total ao Dropbox.',
    category: 'files',
    logo: 'https://images.unsplash.com/photo-1586227740560-8cf2732c1531?w=80&h=80&fit=crop',
    setupTime: '2 min',
    features: ['Sincronização automática', 'Links compartilhados', 'Histórico de versões']
  },
  {
    id: 'onedrive',
    name: 'OneDrive',
    description: 'Conecte seus arquivos do OneDrive aos projetos.',
    category: 'files',
    logo: 'https://images.unsplash.com/photo-1586227740560-8cf2732c1531?w=80&h=80&fit=crop',
    setupTime: '3 min',
    features: ['Office 365 integrado', 'Co-autoria', 'Backup automático']
  },

  // Desenvolvimento
  {
    id: 'github',
    name: 'GitHub',
    description: 'Conecte repositórios e sincronize issues com tarefas de projeto.',
    category: 'development',
    logo: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=80&h=80&fit=crop',
    isPopular: true,
    setupTime: '5 min',
    features: ['Sync de issues', 'Pull requests', 'Status de builds']
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    description: 'Integração completa com pipelines e merge requests.',
    category: 'development',
    logo: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=80&h=80&fit=crop',
    setupTime: '5 min',
    features: ['CI/CD integrado', 'Merge requests', 'Milestones']
  },
  {
    id: 'jira',
    name: 'Jira',
    description: 'Sincronize tickets e sprints entre Jira e ProjectFlow.',
    category: 'development',
    logo: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=80&h=80&fit=crop',
    setupTime: '10 min',
    features: ['Sincronização de tickets', 'Sprints conectados', 'Status mapping']
  },

  // Calendário
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    description: 'Sincronize deadlines e reuniões com o Google Calendar.',
    category: 'calendar',
    logo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=80&h=80&fit=crop',
    isPopular: true,
    setupTime: '2 min',
    features: ['Sync de deadlines', 'Reuniões automáticas', 'Lembretes']
  },
  {
    id: 'outlook',
    name: 'Outlook Calendar',
    description: 'Integre prazos e eventos com o calendário do Outlook.',
    category: 'calendar',
    logo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=80&h=80&fit=crop',
    setupTime: '3 min',
    features: ['Exchange integrado', 'Reuniões do Teams', 'Disponibilidade']
  },

  // Analytics
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    description: 'Conecte métricas de projetos web com dados do Analytics.',
    category: 'analytics',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&h=80&fit=crop',
    setupTime: '10 min',
    features: ['Métricas customizadas', 'Relatórios automáticos', 'Goals tracking']
  },
  {
    id: 'mixpanel',
    name: 'Mixpanel',
    description: 'Analise o engajamento de usuários em projetos digitais.',
    category: 'analytics',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&h=80&fit=crop',
    setupTime: '15 min',
    features: ['Event tracking', 'Funnels', 'Cohort analysis']
  },

  // Design
  {
    id: 'figma',
    name: 'Figma',
    description: 'Conecte designs e protótipos diretamente aos projetos.',
    category: 'design',
    logo: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=80&h=80&fit=crop',
    isNew: true,
    setupTime: '5 min',
    features: ['Protótipos linkados', 'Comentários sync', 'Handoff automático']
  },
  {
    id: 'adobe-creative',
    name: 'Adobe Creative Cloud',
    description: 'Gerencie assets criados nas ferramentas Adobe.',
    category: 'design',
    logo: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=80&h=80&fit=crop',
    setupTime: '10 min',
    features: ['Asset sync', 'Version control', 'Creative libraries']
  }
];

const categories: Category[] = [
  { id: 'all', name: 'Todas', icon: Globe, color: 'var(--monday-blue)', count: integrations.length },
  { id: 'communication', name: 'Comunicação', icon: MessageSquare, color: 'var(--monday-green)', count: integrations.filter(i => i.category === 'communication').length },
  { id: 'automation', name: 'Automação', icon: Zap, color: 'var(--monday-purple)', count: integrations.filter(i => i.category === 'automation').length },
  { id: 'files', name: 'Arquivos', icon: FileText, color: 'var(--monday-orange)', count: integrations.filter(i => i.category === 'files').length },
  { id: 'development', name: 'Desenvolvimento', icon: Code, color: 'var(--monday-blue)', count: integrations.filter(i => i.category === 'development').length },
  { id: 'calendar', name: 'Calendário', icon: Calendar, color: 'var(--monday-yellow)', count: integrations.filter(i => i.category === 'calendar').length },
  { id: 'analytics', name: 'Analytics', icon: BarChart3, color: 'var(--monday-pink)', count: integrations.filter(i => i.category === 'analytics').length },
  { id: 'design', name: 'Design', icon: ImageIcon, color: 'var(--monday-purple)', count: integrations.filter(i => i.category === 'design').length },
];

interface IntegrationsPageProps {
  onGetStarted: () => void;
}

export function IntegrationsPage({ onGetStarted }: IntegrationsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter integrations based on search and category
  const filteredIntegrations = useMemo(() => {
    let filtered = integrations;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(integration => integration.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(integration => 
        integration.name.toLowerCase().includes(query) ||
        integration.description.toLowerCase().includes(query) ||
        integration.features.some(feature => feature.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const selectedCategoryData = categories.find(cat => cat.id === selectedCategory) || categories[0];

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
              <Globe className="w-4 h-4" />
              <span>Integrações</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Conecte suas <span className="text-gradient-primary">ferramentas favoritas</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
              Integre o ProjectFlow com mais de 50+ aplicativos que você já usa. 
              Configure em poucos cliques e mantenha tudo sincronizado automaticamente.
            </p>
          </motion.div>

          {/* Hero Mockup - Integration Flow */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative max-w-5xl mx-auto"
          >
            <div className="bg-white rounded-[24px] shadow-soft-lg border border-border overflow-hidden p-8">
              <div className="grid grid-cols-3 gap-8 items-center">
                {/* ProjectFlow */}
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-[20px] flex items-center justify-center">
                    <Zap className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-bold text-foreground">ProjectFlow</h3>
                </div>

                {/* Connection Arrows */}
                <div className="flex items-center justify-center">
                  <div className="flex items-center space-x-2">
                    <ArrowRight className="w-6 h-6 text-[var(--monday-blue)]" />
                    <div className="w-2 h-2 bg-[var(--monday-green)] rounded-full animate-pulse" />
                    <ArrowRight className="w-6 h-6 text-[var(--monday-blue)]" />
                  </div>
                </div>

                {/* Popular Integrations */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'Slack', icon: MessageSquare, color: 'var(--monday-green)' },
                    { name: 'GitHub', icon: GitBranch, color: 'var(--monday-blue)' },
                    { name: 'Google Drive', icon: Cloud, color: 'var(--monday-orange)' },
                    { name: 'Zapier', icon: Zap, color: 'var(--monday-purple)' }
                  ].map((app, index) => (
                    <motion.div
                      key={app.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                      className="p-3 bg-[var(--gray-light)] rounded-[16px] text-center"
                    >
                      <div 
                        className="w-8 h-8 mx-auto mb-2 rounded-[8px] flex items-center justify-center"
                        style={{ backgroundColor: `${app.color}20` }}
                      >
                        <app.icon className="w-4 h-4" style={{ color: app.color }} />
                      </div>
                      <p className="text-xs font-medium text-foreground">{app.name}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Buscar integrações..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-14 pl-12 pr-4 text-lg rounded-[16px] border-2 border-border focus:border-[var(--monday-blue)] shadow-soft"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-[16px] transition-all duration-200 ${
                    selectedCategory === category.id 
                      ? 'shadow-soft' 
                      : 'hover:shadow-soft'
                  }`}
                  style={{
                    backgroundColor: selectedCategory === category.id ? category.color : undefined,
                    borderColor: selectedCategory === category.id ? category.color : undefined
                  }}
                >
                  <category.icon className="w-4 h-4 mr-2" />
                  {category.name}
                  <Badge 
                    variant="secondary" 
                    className="ml-2 text-xs"
                  >
                    {category.count}
                  </Badge>
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Results Count */}
          {searchQuery && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8 text-center"
            >
              <p className="text-muted-foreground">
                {filteredIntegrations.length} integração{filteredIntegrations.length !== 1 ? 'ões' : ''} encontrada{filteredIntegrations.length !== 1 ? 's' : ''} 
                {searchQuery && <> para <strong>"{searchQuery}"</strong></>}
                {selectedCategory !== 'all' && <> em <strong>{selectedCategoryData.name}</strong></>}
              </p>
            </motion.div>
          )}

          {/* Integrations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredIntegrations.map((integration, index) => (
              <motion.div
                key={integration.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 overflow-hidden">
                  <CardContent className="p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 rounded-[16px] overflow-hidden shadow-soft">
                          <img 
                            src={integration.logo}
                            alt={integration.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-foreground mb-1">{integration.name}</h3>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {integration.setupTime} setup
                            </Badge>
                            {integration.isPopular && (
                              <Badge className="text-xs bg-[var(--monday-green)]/10 text-[var(--monday-green)] border-[var(--monday-green)]/20">
                                Popular
                              </Badge>
                            )}
                            {integration.isNew && (
                              <Badge className="text-xs bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] border-[var(--monday-blue)]/20">
                                Novo
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {integration.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2 mb-8">
                      {integration.features.slice(0, 3).map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <CheckCircle className="w-4 h-4 text-[var(--monday-green)] flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Button */}
                    <Button 
                      className="w-full rounded-[16px] group-hover:scale-[1.02] transition-all duration-200"
                      style={{ 
                        backgroundColor: selectedCategoryData.color,
                        borderColor: selectedCategoryData.color
                      }}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Ver detalhes
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* No Results */}
          {filteredIntegrations.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-[var(--monday-blue)]/10 rounded-full flex items-center justify-center">
                <Search className="w-10 h-10 text-[var(--monday-blue)]" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Nenhuma integração encontrada</h3>
              <p className="text-muted-foreground mb-6">
                Tente pesquisar com outras palavras ou navegue pelas categorias
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Limpar filtros
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Como <span className="text-gradient-primary">funciona</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Configure qualquer integração em minutos com nosso processo simplificado
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Escolha a integração',
                description: 'Navegue pelas categorias e encontre a ferramenta que você quer conectar.',
                icon: Search,
                color: 'var(--monday-green)'
              },
              {
                step: '2', 
                title: 'Configure em 1 clique',
                description: 'Autorize a conexão e configure as opções de sincronização.',
                icon: Settings,
                color: 'var(--monday-blue)'
              },
              {
                step: '3',
                title: 'Aproveite a automação',
                description: 'Suas ferramentas agora trabalham juntas automaticamente.',
                icon: Zap,
                color: 'var(--monday-purple)'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center relative"
              >
                {index < 2 && (
                  <div className="hidden md:block absolute top-16 left-full w-8 h-0.5 bg-border transform -translate-y-1/2 z-0" />
                )}
                <div className="relative z-10">
                  <div 
                    className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center relative"
                    style={{ backgroundColor: `${step.color}15` }}
                  >
                    <step.icon className="w-10 h-10" style={{ color: step.color }} />
                    <div 
                      className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Precisa de algo <span className="text-gradient-primary">personalizado?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Use nossa API completa ou solicite uma integração customizada
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* API Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full bg-gradient-to-br from-[var(--monday-blue)]/5 to-[var(--monday-purple)]/5 border-[var(--monday-blue)]/20">
                <CardContent className="p-8">
                  <div className="w-16 h-16 mb-6 bg-[var(--monday-blue)]/10 rounded-[16px] flex items-center justify-center">
                    <Code className="w-8 h-8 text-[var(--monday-blue)]" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">API REST Completa</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Desenvolva integrações customizadas com nossa API robusta. 
                    Documentação completa, SDKs oficiais e webhooks em tempo real.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {[
                      'Documentação interativa',
                      'Rate limiting generoso',
                      'Webhooks em tempo real',
                      'SDKs para múltiplas linguagens'
                    ].map((feature, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-[var(--monday-blue)] flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/90 text-white rounded-[16px]">
                    <Code className="w-4 h-4 mr-2" />
                    Explorar API
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Custom Integration Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full bg-gradient-to-br from-[var(--monday-green)]/5 to-[var(--monday-yellow)]/5 border-[var(--monday-green)]/20">
                <CardContent className="p-8">
                  <div className="w-16 h-16 mb-6 bg-[var(--monday-green)]/10 rounded-[16px] flex items-center justify-center">
                    <Users className="w-8 h-8 text-[var(--monday-green)]" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Integração Customizada</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Não encontrou a integração que precisa? Nossa equipe pode 
                    desenvolver uma solução sob medida para sua empresa.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {[
                      'Desenvolvimento dedicado',
                      'Consultoria especializada',
                      'Suporte prioritário',
                      'Entrega em 2-4 semanas'
                    ].map((feature, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-[var(--monday-green)] flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-[var(--monday-green)] hover:bg-[var(--monday-green)]/90 text-white rounded-[16px]">
                    <Plus className="w-4 h-4 mr-2" />
                    Solicitar integração
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-[var(--monday-green)]/10 via-[var(--monday-blue)]/10 to-[var(--monday-purple)]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-card border-border rounded-[32px] shadow-soft-lg overflow-hidden">
              <CardContent className="p-12 text-center relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="grid grid-cols-12 grid-rows-8 w-full h-full">
                    {[...Array(96)].map((_, i) => (
                      <div key={i} className="border border-[var(--monday-green)]" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
                    <Globe className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Pronto para conectar
                    <br />
                    <span className="text-gradient-primary">tudo em um só lugar?</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Teste todas as integrações gratuitamente por 14 dias. 
                    Configure suas ferramentas favoritas em minutos.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                    <Button 
                      size="lg"
                      onClick={onGetStarted}
                      className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg rounded-[16px]"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Começar integração
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>

                  {/* Feature Highlights */}
                  <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                      <span>Setup em 1 clique</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-[var(--monday-blue)]" />
                      <span>100% seguro</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Zap className="w-4 h-4 text-[var(--monday-purple)]" />
                      <span>50+ integrações</span>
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