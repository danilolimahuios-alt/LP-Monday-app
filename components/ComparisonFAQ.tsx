"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { 
  Check, 
  X, 
  ChevronDown,
  ArrowRight,
  Zap,
  Users,
  Shield,
  HelpCircle,
  Star,
  Target
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";

const comparisonData = [
  {
    feature: "Boards & Kanban",
    projectFlow: true,
    monday: true,
    asana: true,
    trello: false,
    notion: true
  },
  {
    feature: "Gantt & Timeline",
    projectFlow: true,
    monday: true,
    asana: true,
    trello: false,
    notion: false
  },
  {
    feature: "Chat Integrado",
    projectFlow: true,
    monday: false,
    asana: false,
    trello: false,
    notion: false
  },
  {
    feature: "Analytics Avançado",
    projectFlow: true,
    monday: true,
    asana: false,
    trello: false,
    notion: false
  },
  {
    feature: "Automações",
    projectFlow: true,
    monday: true,
    asana: true,
    trello: false,
    notion: false
  },
  {
    feature: "API Aberta",
    projectFlow: true,
    monday: true,
    asana: true,
    trello: true,
    notion: true
  },
  {
    feature: "100+ Integrações",
    projectFlow: true,
    monday: true,
    asana: false,
    trello: false,
    notion: false
  },
  {
    feature: "Suporte 24/7",
    projectFlow: true,
    monday: false,
    asana: false,
    trello: false,
    notion: false
  },
  {
    feature: "Preço competitivo",
    projectFlow: true,
    monday: false,
    asana: true,
    trello: true,
    notion: true
  }
];

const faqData = [
  {
    question: "Como é o processo de migração?",
    answer: "Oferecemos migração gratuita e assistida. Nossa equipe ajuda na importação de dados, configuração inicial e treinamento da equipe. O processo completo leva entre 1-3 dias dependendo do volume de dados."
  },
  {
    question: "Posso testar antes de assinar?",
    answer: "Sim! Oferecemos 14 dias gratuitos com acesso completo a todas as funcionalidades. Não é necessário cartão de crédito e você pode cancelar a qualquer momento durante o período de teste."
  },
  {
    question: "Quais são os planos de preços?",
    answer: "Temos planos flexíveis a partir de R$ 29/mês por usuário. Incluem todas as funcionalidades principais, suporte prioritário e integrações ilimitadas. Oferecemos desconto para times maiores e contratos anuais."
  },
  {
    question: "Os dados ficam seguros?",
    answer: "Absolutamente. Usamos criptografia SSL/TLS, backups automáticos diários, conformidade com LGPD/GDPR e servidores em nuvem certificados. Seus dados nunca são compartilhados com terceiros."
  },
  {
    question: "Funciona offline?",
    answer: "O ProjectFlow funciona principalmente online para garantir sincronização em tempo real. Porém, algumas funcionalidades como visualização de projetos e edição básica ficam disponíveis offline com sincronização automática quando a conexão retorna."
  },
  {
    question: "Como funciona o suporte?",
    answer: "Oferecemos suporte 24/7 via chat, email e videochamada. Clientes pagos têm prioridade no atendimento e acesso a um gerente de sucesso dedicado. Também temos uma base de conhecimento completa e webinars semanais."
  },
  {
    question: "Posso personalizar a interface?",
    answer: "Sim! O ProjectFlow é altamente customizável. Você pode criar campos personalizados, workflows próprios, dashboards únicos e até mesmo aplicar sua marca visual. Também oferecemos temas claro/escuro."
  },
  {
    question: "Há limite de projetos ou usuários?",
    answer: "Não há limite de projetos. O limite de usuários depende do plano escolhido. O plano Starter suporta até 10 usuários, Professional até 50, e Enterprise é ilimitado. Todos os planos incluem convidados externos gratuitos."
  }
];

export function ComparisonFAQ() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (value: string) => {
    setOpenItems(prev => 
      prev.includes(value) 
        ? prev.filter(item => item !== value)
        : [...prev, value]
    );
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--monday-blue)]/3 via-transparent to-[var(--monday-green)]/3" />
      <div className="absolute top-32 left-20 w-48 h-48 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-32 right-20 w-64 h-64 bg-[var(--monday-yellow)]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-green)]/10 text-[var(--monday-green)] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Target className="w-4 h-4" />
              <span>Comparação</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Por que escolher o
              <br />
              <span className="text-gradient-primary">ProjectFlow?</span>
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Compare funcionalidades e veja porque mais de 10.000 equipes 
              estão migrando para nossa plataforma.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-card border border-border rounded-[24px] overflow-hidden shadow-soft-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-[var(--gray-light)]">
                    <th className="text-left p-6 font-semibold text-foreground">Funcionalidades</th>
                    <th className="text-center p-6">
                      <div className="flex flex-col items-center space-y-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-lg flex items-center justify-center">
                          <Zap className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-semibold text-foreground">ProjectFlow</span>
                        <Badge className="bg-[var(--monday-green)]/10 text-[var(--monday-green)] border-[var(--monday-green)]/20">
                          Recomendado
                        </Badge>
                      </div>
                    </th>
                    <th className="text-center p-6 font-semibold text-muted-foreground">Monday.com</th>
                    <th className="text-center p-6 font-semibold text-muted-foreground">Asana</th>
                    <th className="text-center p-6 font-semibold text-muted-foreground">Trello</th>
                    <th className="text-center p-6 font-semibold text-muted-foreground">Notion</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <motion.tr
                      key={row.feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="border-b border-border hover:bg-accent/50 transition-colors duration-200"
                    >
                      <td className="p-6 font-medium text-foreground">{row.feature}</td>
                      <td className="text-center p-6">
                        {row.projectFlow ? (
                          <div className="w-6 h-6 mx-auto bg-[var(--monday-green)] rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 mx-auto bg-muted rounded-full flex items-center justify-center">
                            <X className="w-4 h-4 text-muted-foreground" />
                          </div>
                        )}
                      </td>
                      <td className="text-center p-6">
                        {row.monday ? (
                          <div className="w-6 h-6 mx-auto bg-[var(--monday-blue)] rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 mx-auto bg-muted rounded-full flex items-center justify-center">
                            <X className="w-4 h-4 text-muted-foreground" />
                          </div>
                        )}
                      </td>
                      <td className="text-center p-6">
                        {row.asana ? (
                          <div className="w-6 h-6 mx-auto bg-[var(--monday-purple)] rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 mx-auto bg-muted rounded-full flex items-center justify-center">
                            <X className="w-4 h-4 text-muted-foreground" />
                          </div>
                        )}
                      </td>
                      <td className="text-center p-6">
                        {row.trello ? (
                          <div className="w-6 h-6 mx-auto bg-[var(--monday-orange)] rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 mx-auto bg-muted rounded-full flex items-center justify-center">
                            <X className="w-4 h-4 text-muted-foreground" />
                          </div>
                        )}
                      </td>
                      <td className="text-center p-6">
                        {row.notion ? (
                          <div className="w-6 h-6 mx-auto bg-muted-foreground rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 mx-auto bg-muted rounded-full flex items-center justify-center">
                            <X className="w-4 h-4 text-muted-foreground" />
                          </div>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-purple)]/10 text-[var(--monday-purple)] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <HelpCircle className="w-4 h-4" />
              <span>FAQ</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Perguntas
              <br />
              <span className="text-gradient-primary">frequentes</span>
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Tire suas dúvidas sobre funcionalidades, preços, segurança e migração.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 gap-4">
              {faqData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Collapsible
                    open={openItems.includes(`item-${index}`)}
                    onOpenChange={() => toggleItem(`item-${index}`)}
                  >
                    <CollapsibleTrigger asChild>
                      <button className="w-full bg-card border border-border rounded-[16px] p-6 text-left hover:shadow-soft transition-all duration-200 group">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-foreground group-hover:text-[var(--monday-blue)] transition-colors duration-200">
                            {item.question}
                          </h3>
                          <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${
                            openItems.includes(`item-${index}`) ? 'rotate-180' : ''
                          }`} />
                        </div>
                      </button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-[collapsible-up_200ms_ease-out] data-[state=open]:animate-[collapsible-down_200ms_ease-out]">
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
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="bg-gradient-to-br from-[var(--monday-green)]/10 via-[var(--monday-blue)]/10 to-[var(--monday-purple)]/10 border border-[var(--monday-green)]/20 rounded-[32px] p-12 lg:p-16 relative overflow-hidden">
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

              <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
                Pronto para transformar
                <br />
                <span className="text-gradient-primary">seus projetos?</span>
              </h2>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
                Junte-se a mais de 10.000 equipes que já revolucionaram sua produtividade. 
                Teste gratuito por 14 dias, sem cartão de crédito.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg"
                >
                  <Users className="w-5 h-5 mr-2" />
                  Começar teste gratuito
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-[var(--monday-blue)]/20 text-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/10 px-8 py-4 text-lg"
                >
                  <Shield className="w-5 h-5 mr-2" />
                  Agendar demo
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 fill-[var(--monday-yellow)] text-[var(--monday-yellow)]" />
                  <span>4.9/5 avaliação</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-[var(--monday-green)]" />
                  <span>LGPD Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-[var(--monday-blue)]" />
                  <span>10.000+ equipes</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}