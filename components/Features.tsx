"use client";

import { motion } from "motion/react";
import { 
  Folder,
  BarChart3,
  Calendar,
  MessageSquare,
  Zap,
  Users,
  Settings,
  Target,
  PieChart,
  GitBranch,
  Clock,
  Shield,
  ArrowRight,
  Sparkles
} from "lucide-react";

const mainFeatures = [
  {
    title: "Boards & Kanban",
    description: "Visualize projetos em boards customizáveis com drag & drop intuitivo. Colunas flexíveis, filtros avançados e múltiplas visualizações.",
    icon: Folder,
    color: "var(--monday-blue)",
    gradient: "from-[var(--monday-blue)] to-[var(--monday-purple)]",
    features: ["Drag & Drop", "Filtros Avançados", "Templates", "Automações"]
  },
  {
    title: "Gantt & Timeline", 
    description: "Planejamento temporal completo com dependências, marcos e análise de caminho crítico. Ideal para projetos complexos.",
    icon: BarChart3,
    color: "var(--monday-green)",
    gradient: "from-[var(--monday-green)] to-[var(--monday-blue)]",
    features: ["Dependências", "Marcos", "Caminho Crítico", "Baseline"]
  },
  {
    title: "Calendário Inteligente",
    description: "Sincronize prazos, reuniões e eventos. Integração com Google Calendar, Outlook e visualização de carga de trabalho.",
    icon: Calendar,
    color: "var(--monday-purple)",
    gradient: "from-[var(--monday-purple)] to-[var(--monday-pink)]",
    features: ["Sync Google/Outlook", "Carga de Trabalho", "Lembretes", "Fuso Horário"]
  },
  {
    title: "Chat & Colaboração",
    description: "Comunicação contextual por projeto. Mensagens, menções, arquivos compartilhados e videochamadas integradas.",
    icon: MessageSquare,
    color: "var(--monday-orange)",
    gradient: "from-[var(--monday-orange)] to-[var(--monday-yellow)]",
    features: ["Chat Contextual", "Menções", "Arquivos", "Videochamadas"]
  },
  {
    title: "Analytics Avançado",
    description: "Dashboards em tempo real com KPIs personalizados. Relatórios automáticos e insights de produtividade da equipe.",
    icon: PieChart,
    color: "var(--monday-blue)",
    gradient: "from-[var(--monday-blue)] to-[var(--monday-green)]",
    features: ["KPIs Personalizados", "Relatórios Auto", "Insights IA", "Exportação"]
  },
  {
    title: "Automação Inteligente",
    description: "Workflows automatizados que eliminam tarefas repetitivas. Triggers personalizados e integrações com 100+ apps.",
    icon: Zap,
    color: "var(--monday-yellow)",
    gradient: "from-[var(--monday-yellow)] to-[var(--monday-orange)]",
    features: ["100+ Integrações", "Triggers Custom", "Webhooks", "API Aberta"]
  }
];

const additionalFeatures = [
  { name: "Gestão de Equipes", icon: Users },
  { name: "Controle de Tempo", icon: Clock },  
  { name: "Segurança Avançada", icon: Shield },
  { name: "Workflows Custom", icon: GitBranch },
  { name: "Metas & OKRs", icon: Target },
  { name: "Configurações", icon: Settings }
];

export function Features() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--monday-green)]/3 via-transparent to-[var(--monday-blue)]/3" />
      <div className="absolute top-40 right-20 w-64 h-64 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-20 w-48 h-48 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 bg-[var(--monday-green)]/10 text-[var(--monday-green)] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Funcionalidades</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Tudo que você precisa em
            <br />
            <span className="text-gradient-primary">uma plataforma</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ferramentas poderosas que se adaptam ao seu workflow. 
            Desde planejamento até entrega, tudo integrado e sincronizado.
          </p>
        </motion.div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {mainFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="bg-card border border-border rounded-[24px] p-8 hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 h-full">
                {/* Icon Header */}
                <div className="flex items-center space-x-4 mb-6">
                  <div 
                    className="w-16 h-16 rounded-[16px] flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `linear-gradient(135deg, ${feature.gradient.split(' ')[0].replace('from-[', '').replace(']', '')}20, ${feature.gradient.split(' ')[1].replace('to-[', '').replace(']', '')}10)` }}
                  >
                    <feature.icon className="w-8 h-8" style={{ color: feature.color }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-gradient-primary transition-all duration-300">
                      {feature.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Feature Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {feature.features.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 bg-accent text-accent-foreground text-sm rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action */}
                <div className="flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <span style={{ color: feature.color }}>Explorar funcionalidade</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" style={{ color: feature.color }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-foreground mb-8">E muito mais...</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card border border-border rounded-[16px] p-6 hover:shadow-soft transition-all duration-300 group-hover:-translate-y-1 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-[var(--monday-blue)]/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-[var(--monday-blue)]" />
                  </div>
                  <h4 className="font-semibold text-sm text-foreground">{feature.name}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-[var(--monday-green)]/10 to-[var(--monday-blue)]/10 border border-[var(--monday-green)]/20 rounded-[16px] p-6 hover:shadow-soft transition-all duration-300">
            <div className="text-left">
              <h4 className="font-semibold text-foreground">Teste todas as funcionalidades</h4>
              <p className="text-sm text-muted-foreground">14 dias grátis, sem cartão de crédito</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
              <ArrowRight className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}