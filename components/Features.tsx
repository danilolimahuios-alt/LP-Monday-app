"use client";

import { motion } from "motion/react";
import { 
  BarChart3,
  MessageSquare,
  FileText,
  Layers,
  DollarSign,
  BadgeCheck,
  Repeat,
  CreditCard,
  Plug,
  Palette,
  ArrowRight,
  Sparkles
} from "lucide-react";

const mainFeatures = [
  {
    title: "Gerador de propostas",
    description: "Crie propostas consistentes em minutos com templates, campos dinâmicos e blocos reutilizáveis.",
    icon: FileText,
    color: "var(--monday-blue)",
    gradient: "from-[var(--monday-blue)] to-[var(--monday-purple)]",
    features: ["Templates prontos", "Campos dinâmicos", "PDF & link", "Versionamento"]
  },
  {
    title: "Pacotes de serviços", 
    description: "Combine escopos de web design, social media e branding com entregáveis claros e comparativos.",
    icon: Layers,
    color: "var(--monday-green)",
    gradient: "from-[var(--monday-green)] to-[var(--monday-blue)]",
    features: ["Planos comparativos", "Add-ons", "Escopo claro", "Prazos"]
  },
  {
    title: "Precificação inteligente",
    description: "Monte preços por hora ou pacote com margem sugerida e atualização automática de impostos.",
    icon: DollarSign,
    color: "var(--monday-purple)",
    gradient: "from-[var(--monday-purple)] to-[var(--monday-pink)]",
    features: ["Margem sugerida", "Moedas", "Parcelamento", "Descontos"]
  },
  {
    title: "Aprovação & assinatura",
    description: "Colete aceite do cliente com assinatura digital e aceite de termos em um único fluxo.",
    icon: BadgeCheck,
    color: "var(--monday-orange)",
    gradient: "from-[var(--monday-orange)] to-[var(--monday-yellow)]",
    features: ["Assinatura digital", "Termos legais", "Checklist", "Histórico"]
  },
  {
    title: "Portal do cliente",
    description: "Centralize mensagens, arquivos e revisões com um espaço exclusivo para cada cliente.",
    icon: MessageSquare,
    color: "var(--monday-blue)",
    gradient: "from-[var(--monday-blue)] to-[var(--monday-green)]",
    features: ["Chat centralizado", "Uploads", "Revisões", "Notificações"]
  },
  {
    title: "Pipeline de clientes",
    description: "Acompanhe cada negociação, lembre follow-ups e tenha visão completa do funil de vendas.",
    icon: BarChart3,
    color: "var(--monday-yellow)",
    gradient: "from-[var(--monday-yellow)] to-[var(--monday-orange)]",
    features: ["Etapas custom", "Follow-up automático", "Notas", "Relatórios"]
  }
];

const additionalFeatures = [
  { name: "Briefing guiado", icon: FileText },
  { name: "Biblioteca de portfólio", icon: Layers },  
  { name: "Controle de revisões", icon: Repeat },
  { name: "Pagamentos integrados", icon: CreditCard },
  { name: "Integrações", icon: Plug },
  { name: "Brand kit do cliente", icon: Palette }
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
            Ferramentas pensadas para quem vende criatividade. 
            Desde o briefing até a assinatura, tudo organizado e pronto para vender.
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
