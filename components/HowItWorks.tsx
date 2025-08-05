"use client";

import { motion } from "motion/react";
import { 
  UserPlus, 
  FolderPlus, 
  Users, 
  TrendingUp,
  ArrowRight,
  Sparkles,
  Zap,
  Target
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Convide sua equipe",
    description: "Adicione membros, defina permissões e organize seu workspace em minutos. Integração simples com seu sistema atual.",
    icon: UserPlus,
    color: "var(--monday-blue)",
    gradient: "from-[var(--monday-blue)]/10 to-[var(--monday-purple)]/5"
  },
  {
    number: "02", 
    title: "Crie projetos",
    description: "Use templates prontos ou crie do zero. Configure workflows, automações e personalize visualizações para sua equipe.",
    icon: FolderPlus,
    color: "var(--monday-green)",
    gradient: "from-[var(--monday-green)]/10 to-[var(--monday-blue)]/5"
  },
  {
    number: "03",
    title: "Colabore em tempo real", 
    description: "Chat integrado, comentários, notificações inteligentes e sincronização automática mantêm todos alinhados.",
    icon: Users,
    color: "var(--monday-purple)",
    gradient: "from-[var(--monday-purple)]/10 to-[var(--monday-pink)]/5"
  },
  {
    number: "04",
    title: "Analise e melhore",
    description: "Dashboards automáticos, relatórios personalizados e insights de produtividade para decisões baseadas em dados.",
    icon: TrendingUp,
    color: "var(--monday-orange)",
    gradient: "from-[var(--monday-orange)]/10 to-[var(--monday-yellow)]/5"
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--monday-blue)]/3 via-transparent to-[var(--monday-green)]/3" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Como funciona</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            <span className="text-gradient-primary">4 passos simples</span>
            <br />
            para transformar seu workflow
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Do setup inicial aos insights avançados, nossa plataforma foi desenhada 
            para ser intuitiva e poderosa ao mesmo tempo.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-16 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-[var(--monday-blue)] via-[var(--monday-green)] to-[var(--monday-orange)] opacity-20" />
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative group"
              >
                {/* Step Card */}
                <div className="relative bg-card border border-border rounded-[24px] p-8 hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-2">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  
                  {/* Content */}
                  <div className="relative">
                    {/* Step Number */}
                    <div className="flex items-center justify-between mb-6">
                      <div 
                        className="text-6xl font-bold opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                        style={{ color: step.color }}
                      >
                        {step.number}
                      </div>
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                        style={{ backgroundColor: `${step.color}15` }}
                      >
                        <step.icon className="w-6 h-6" style={{ color: step.color }} />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-gradient-primary transition-all duration-300">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {step.description}
                    </p>

                    {/* Action Hint */}
                    <div className="flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <span style={{ color: step.color }}>Saiba mais</span>
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" style={{ color: step.color }} />
                    </div>
                  </div>
                </div>

                {/* Connection Arrow (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 -right-4 w-8 h-8 text-muted-foreground/30">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-4 bg-card border border-border rounded-[16px] p-6 hover:shadow-soft transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-foreground">Pronto para começar?</h4>
              <p className="text-sm text-muted-foreground">Configure seu workspace em menos de 5 minutos</p>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}