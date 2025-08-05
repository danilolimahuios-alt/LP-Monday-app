"use client";

import { motion } from "motion/react";
import { 
  Zap, 
  ArrowRight,
  Plus,
  CheckCircle,
  ExternalLink
} from "lucide-react";

const integrations = [
  {
    name: "Google Workspace",
    description: "Calendar, Drive, Gmail, Meet",
    logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=80&h=80&fit=crop",
    category: "Produtividade",
    verified: true,
    popular: true
  },
  {
    name: "Slack",
    description: "Notificações e comandos integrados",
    logo: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=80&h=80&fit=crop",
    category: "Comunicação",
    verified: true,
    popular: true
  },
  {
    name: "Zapier",
    description: "Automações com 5000+ apps",
    logo: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=80&h=80&fit=crop",
    category: "Automação",
    verified: true,
    popular: true
  },
  {
    name: "Microsoft 365",
    description: "Outlook, Teams, OneDrive, Excel",
    logo: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=80&h=80&fit=crop",
    category: "Produtividade",
    verified: true,
    popular: false
  },
  {
    name: "Figma",
    description: "Anexar designs e protótipos",
    logo: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=80&h=80&fit=crop",
    category: "Design",
    verified: true,
    popular: false
  },
  {
    name: "GitHub",
    description: "Commits, PRs e deployment",
    logo: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=80&h=80&fit=crop",
    category: "Desenvolvimento",
    verified: true,
    popular: false
  },
  {
    name: "Dropbox",
    description: "Armazenamento e sincronização",
    logo: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=80&h=80&fit=crop",
    category: "Armazenamento",
    verified: true,
    popular: false
  },
  {
    name: "Zoom",
    description: "Reuniões e gravações",
    logo: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?w=80&h=80&fit=crop",
    category: "Comunicação",
    verified: true,
    popular: false
  },
  {
    name: "Jira",
    description: "Sincronização de issues",
    logo: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=80&h=80&fit=crop",
    category: "Desenvolvimento",
    verified: true,
    popular: false
  }
];

const categories = ["Todos", "Produtividade", "Comunicação", "Automação", "Design", "Desenvolvimento"];

const stats = [
  { number: "100+", label: "Integrações ativas" },
  { number: "API", label: "Aberta e documentada" },
  { number: "5min", label: "Setup médio" },
  { number: "24/7", label: "Sincronização" }
];

export function Integrations() {
  return (
    <section className="py-24 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
      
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
            <Zap className="w-4 h-4" />
            <span>Integrações</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Conecte com suas
            <br />
            <span className="text-gradient-primary">ferramentas favoritas</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Integração nativa com mais de 100 aplicativos. 
            Sincronização automática, API aberta e setup em minutos.
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center space-x-8 mt-8 text-sm text-muted-foreground">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-foreground">{stat.number}</div>
                <div>{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Popular Integrations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">Mais populares</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {integrations.filter(i => i.popular).map((integration, index) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card border border-border rounded-[20px] p-6 hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 text-center">
                  {/* Logo */}
                  <div className="relative w-16 h-16 mx-auto mb-4">
                    <img 
                      src={integration.logo} 
                      alt={integration.name}
                      className="w-full h-full object-cover rounded-[12px] group-hover:scale-110 transition-transform duration-300"
                    />
                    {integration.verified && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-[var(--monday-green)] rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <h4 className="font-semibold text-foreground mb-2">{integration.name}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{integration.description}</p>
                  
                  {/* Category */}
                  <div className="inline-flex items-center space-x-2 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] px-3 py-1 rounded-full text-xs font-medium">
                    <span>{integration.category}</span>
                  </div>

                  {/* Action */}
                  <div className="flex items-center justify-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-medium text-[var(--monday-blue)]">Conectar agora</span>
                    <ArrowRight className="w-4 h-4 ml-2 text-[var(--monday-blue)]" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* All Integrations Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">Todas as integrações</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {integrations.map((integration, index) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group cursor-pointer"
              >
                <div className="bg-card border border-border rounded-[12px] p-4 hover:shadow-soft transition-all duration-300 group-hover:-translate-y-1 text-center relative">
                  {/* Popular Badge */}
                  {integration.popular && (
                    <div className="absolute -top-2 -right-2 bg-[var(--monday-yellow)] text-black text-xs px-2 py-1 rounded-full font-medium">
                      Popular
                    </div>
                  )}

                  {/* Logo */}
                  <div className="w-12 h-12 mx-auto mb-3 relative">
                    <img 
                      src={integration.logo} 
                      alt={integration.name}
                      className="w-full h-full object-cover rounded-lg group-hover:scale-110 transition-transform duration-300"
                    />
                    {integration.verified && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[var(--monday-green)] rounded-full flex items-center justify-center">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Name */}
                  <h5 className="font-medium text-sm text-foreground group-hover:text-[var(--monday-blue)] transition-colors duration-300">
                    {integration.name}
                  </h5>
                </div>
              </motion.div>
            ))}
            
            {/* Add More Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: integrations.length * 0.05 }}
              className="group cursor-pointer"
            >
              <div className="bg-gradient-to-br from-[var(--monday-green)]/10 to-[var(--monday-blue)]/10 border-2 border-dashed border-[var(--monday-green)]/30 rounded-[12px] p-4 hover:shadow-soft transition-all duration-300 group-hover:-translate-y-1 text-center h-full flex flex-col items-center justify-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-[var(--monday-green)]/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Plus className="w-6 h-6 text-[var(--monday-green)]" />
                </div>
                <h5 className="font-medium text-sm text-[var(--monday-green)]">
                  Ver todas
                </h5>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* API Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <div className="bg-card border border-border rounded-[24px] p-8 lg:p-12 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="grid grid-cols-8 grid-rows-6 w-full h-full">
                {[...Array(48)].map((_, i) => (
                  <div key={i} className="border border-[var(--monday-blue)]" />
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-3xl font-bold text-foreground mb-4">
                Não encontrou sua ferramenta?
              </h3>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Nossa API REST é totalmente documentada e permite integrações personalizadas. 
                Webhooks, SDKs e suporte técnico inclusos.
              </p>

              <div className="flex items-center justify-center space-x-4">
                <div className="flex items-center space-x-2 bg-accent rounded-full px-4 py-2">
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">Documentação API</span>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
                <div className="flex items-center space-x-2 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] rounded-full px-4 py-2">
                  <Zap className="w-4 h-4" />
                  <span className="text-sm font-medium">Solicitar integração</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}