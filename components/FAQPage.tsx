"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { 
  Search, 
  Plus, 
  Minus, 
  HelpCircle, 
  MessageCircle, 
  Send,
  CheckCircle,
  ArrowRight,
  Users,
  CreditCard,
  Shield,
  Settings,
  Download,
  Clock
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Badge } from "./ui/badge";
import { toast } from "sonner@2.0.3";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'product' | 'billing';
  tags: string[];
}

const faqData: FAQItem[] = [
  // Sobre o Produto
  {
    id: 'create-project',
    question: 'Como criar um novo projeto?',
    answer: 'Para criar um novo projeto, clique no botão "Novo Projeto" no dashboard principal. Escolha um template (Kanban, Lista, Timeline) ou comece do zero. Defina o nome, descrição, membros da equipe e configurações de privacidade. Você pode personalizar colunas, automações e integrações após a criação.',
    category: 'product',
    tags: ['projeto', 'criar', 'dashboard', 'template']
  },
  {
    id: 'migrate-data',
    question: 'Posso migrar dados de outra ferramenta?',
    answer: 'Sim! Oferecemos importação direta de Trello, Asana, Monday.com, Jira e planilhas Excel/CSV. Nossa equipe de suporte também pode ajudar com migrações personalizadas. O processo preserva histórico, anexos e estrutura de projetos. Agende uma call gratuita de migração se precisar de assistência.',
    category: 'product',
    tags: ['migração', 'importar', 'trello', 'asana', 'excel']
  },
  {
    id: 'team-members',
    question: 'Existe limite de membros por equipe?',
    answer: 'No plano Grátis: até 3 membros. Plano Profissional: até 25 membros. Plano Empresa: membros ilimitados. Você pode convidar membros por e-mail, definir permissões específicas (visualizar, editar, admin) e criar grupos de trabalho para melhor organização.',
    category: 'product',
    tags: ['equipe', 'membros', 'limite', 'permissões']
  },
  {
    id: 'mobile-app',
    question: 'Tem aplicativo mobile?',
    answer: 'Sim! Temos apps nativos para iOS e Android com todas as funcionalidades principais: visualizar projetos, atualizar status, comentar, receber notificações push e trabalhar offline. Download gratuito na App Store e Google Play. Sincronização automática com a versão web.',
    category: 'product',
    tags: ['mobile', 'app', 'ios', 'android', 'offline']
  },
  {
    id: 'integrations',
    question: 'Quais integrações estão disponíveis?',
    answer: 'Mais de 50 integrações: Slack, Microsoft Teams, Google Workspace, GitHub, Figma, Zoom, Calendly, Zapier e muitas outras. API REST completa para integrações customizadas. Webhooks para automações avançadas. Todas as integrações são gratuitas, independente do plano.',
    category: 'product',
    tags: ['integrações', 'slack', 'api', 'webhook', 'automação']
  },

  // Sobre Planos e Cobrança
  {
    id: 'free-trial',
    question: 'Como funciona o teste grátis?',
    answer: '14 dias de teste gratuito com acesso completo ao plano Profissional. Não precisa de cartão de crédito. Inclui todos os recursos, integrações e suporte por chat. Após o período, você pode escolher continuar com um plano pago ou usar a versão gratuita limitada.',
    category: 'billing',
    tags: ['grátis', 'teste', 'trial', 'cartão']
  },
  {
    id: 'payment-methods',
    question: 'Quais são as formas de pagamento?',
    answer: 'Aceitamos cartões de crédito (Visa, Mastercard, Amex), PIX, boleto bancário e PayPal. Faturamento mensal ou anual (com 20% de desconto). Para empresas: transferência bancária e nota fiscal. Pagamentos processados com segurança máxima via Stripe.',
    category: 'billing',
    tags: ['pagamento', 'cartão', 'pix', 'boleto', 'paypal']
  },
  {
    id: 'cancel-anytime',
    question: 'Posso cancelar a qualquer momento?',
    answer: 'Sim! Cancelamento imediato sem taxas ou multas. Seus dados ficam seguros por 30 dias após o cancelamento. Você pode reativar a conta a qualquer momento. Para planos anuais, o cancelamento fica ativo até o final do período já pago.',
    category: 'billing',
    tags: ['cancelar', 'reembolso', 'dados', 'anual']
  },
  {
    id: 'invoices',
    question: 'Como funciona o faturamento corporativo?',
    answer: 'Empresas recebem nota fiscal automática por e-mail todo mês. Suportamos faturamento centralizado para múltiplas equipes. Relatórios de uso detalhados. Contratos anuais com desconto progressivo. Suporte dedicado para contas empresariais.',
    category: 'billing',
    tags: ['nota fiscal', 'empresa', 'contrato', 'faturamento']
  },
  {
    id: 'security',
    question: 'Meus dados estão seguros?',
    answer: 'Absolutamente! Criptografia SSL 256-bits, backup diário automático, conformidade LGPD/GDPR, autenticação de dois fatores. Servidores na AWS com 99.9% uptime. Auditoria de segurança anual. Seus dados nunca são compartilhados com terceiros.',
    category: 'billing',
    tags: ['segurança', 'lgpd', 'backup', 'criptografia', 'aws']
  }
];

const categories = [
  {
    id: 'product',
    name: 'Sobre o Produto',
    description: 'Funcionalidades, integrações e uso da plataforma',
    icon: Settings,
    color: 'var(--monday-blue)'
  },
  {
    id: 'billing',
    name: 'Sobre Planos e Cobrança',
    description: 'Preços, pagamentos e políticas comerciais',
    icon: CreditCard,
    color: 'var(--monday-green)'
  }
];

interface FAQPageProps {
  onGetStarted: () => void;
}

export function FAQPage({ onGetStarted }: FAQPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter FAQs based on search and category
  const filteredFAQs = useMemo(() => {
    let filtered = faqData;

    if (selectedCategory) {
      filtered = filtered.filter(faq => faq.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(faq => 
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const handleAccordionChange = (value: string | undefined) => {
    if (value) {
      setOpenItems([value]);
    } else {
      setOpenItems([]);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error('Preencha todos os campos');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('Mensagem enviada! Retornaremos em até 24h');
    setContactForm({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const groupedFAQs = categories.map(category => ({
    ...category,
    faqs: filteredFAQs.filter(faq => faq.category === category.id)
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <HelpCircle className="w-4 h-4" />
              <span>Central de Ajuda</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Perguntas <span className="text-gradient-primary">Frequentes</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Tire suas dúvidas sobre funcionalidades, planos, cobrança e suporte. 
              Se não encontrar o que procura, nossa equipe está pronta para ajudar!
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-lg mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Digite sua dúvida…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 pl-12 pr-4 text-lg rounded-[16px] border-2 border-border focus:border-[var(--monday-blue)] shadow-soft"
              />
            </div>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              className="rounded-full"
            >
              Todas as categorias
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="rounded-full"
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name}
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {searchQuery && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 text-center"
            >
              <p className="text-muted-foreground">
                {filteredFAQs.length} resultado{filteredFAQs.length !== 1 ? 's' : ''} encontrado{filteredFAQs.length !== 1 ? 's' : ''} para <strong>"{searchQuery}"</strong>
              </p>
            </motion.div>
          )}

          {groupedFAQs.map((category, categoryIndex) => (
            category.faqs.length > 0 && (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className="mb-12"
              >
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-8">
                  <div 
                    className="w-12 h-12 rounded-[16px] flex items-center justify-center"
                    style={{ backgroundColor: `${category.color}15` }}
                  >
                    <category.icon className="w-6 h-6" style={{ color: category.color }} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{category.name}</h2>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                  <Badge variant="secondary" className="ml-auto">
                    {category.faqs.length} pergunta{category.faqs.length !== 1 ? 's' : ''}
                  </Badge>
                </div>

                {/* FAQ Accordion */}
                <Card className="rounded-[24px] border-border shadow-soft overflow-hidden">
                  <Accordion 
                    type="single" 
                    collapsible 
                    value={openItems[0]} 
                    onValueChange={handleAccordionChange}
                  >
                    {category.faqs.map((faq, index) => (
                      <AccordionItem 
                        key={faq.id} 
                        value={faq.id}
                        className="border-border last:border-b-0"
                      >
                        <AccordionTrigger className="px-8 py-6 text-left hover:no-underline hover:bg-accent/50 transition-colors duration-200 group">
                          <div className="flex items-center justify-between w-full">
                            <h3 className="font-semibold text-foreground text-lg pr-4 group-hover:text-[var(--monday-blue)] transition-colors duration-200">
                              {faq.question}
                            </h3>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-8 pb-6">
                          <div className="prose prose-gray max-w-none">
                            <p className="text-muted-foreground leading-relaxed mb-4">
                              {faq.answer}
                            </p>
                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                              {faq.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </Card>
              </motion.div>
            )
          ))}

          {filteredFAQs.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-[var(--monday-blue)]/10 rounded-full flex items-center justify-center">
                <Search className="w-10 h-10 text-[var(--monday-blue)]" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Nenhuma pergunta encontrada</h3>
              <p className="text-muted-foreground mb-6">
                Tente pesquisar com outras palavras ou navegue pelas categorias
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                }}
              >
                Limpar filtros
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="rounded-[32px] shadow-soft-lg border-border overflow-hidden">
              <CardHeader className="text-center p-12 bg-gradient-to-r from-[var(--monday-green)]/5 via-[var(--monday-blue)]/5 to-[var(--monday-purple)]/5">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-3xl font-bold text-foreground mb-4">
                  Ainda com dúvidas?
                </CardTitle>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Nossa equipe está pronta para ajudar! Envie sua pergunta e retornaremos 
                  em até 24 horas com uma resposta personalizada.
                </p>
              </CardHeader>

              <CardContent className="p-12">
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-medium">
                        Nome completo
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Seu nome"
                        value={contactForm.name}
                        onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                        className="h-12 rounded-[16px] border-2 focus:border-[var(--monday-blue)]"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-medium">
                        E-mail
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                        className="h-12 rounded-[16px] border-2 focus:border-[var(--monday-blue)]"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-medium">
                      Sua dúvida
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Descreva sua dúvida em detalhes..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                      className="min-h-32 rounded-[16px] border-2 focus:border-[var(--monday-blue)] resize-none"
                      required
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>Resposta em até 24h</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <Button 
                        type="button"
                        variant="outline"
                        onClick={onGetStarted}
                        className="rounded-[16px]"
                      >
                        Prefiro testar grátis
                      </Button>
                      <Button 
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft rounded-[16px] px-8"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Enviar pergunta
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </form>

                {/* Alternative Contact Methods */}
                <div className="mt-12 pt-8 border-t border-border">
                  <p className="text-center text-muted-foreground mb-6">Ou entre em contato de outras formas:</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-accent/30 rounded-[16px] hover:bg-accent/50 transition-colors duration-200">
                      <MessageCircle className="w-6 h-6 text-[var(--monday-blue)] mx-auto mb-2" />
                      <h4 className="font-medium text-foreground mb-1">Chat ao vivo</h4>
                      <p className="text-sm text-muted-foreground">Segunda a sexta, 9h às 18h</p>
                    </div>
                    <div className="text-center p-4 bg-accent/30 rounded-[16px] hover:bg-accent/50 transition-colors duration-200">
                      <Users className="w-6 h-6 text-[var(--monday-green)] mx-auto mb-2" />
                      <h4 className="font-medium text-foreground mb-1">Comunidade</h4>
                      <p className="text-sm text-muted-foreground">Fórum de usuários ativo</p>
                    </div>
                    <div className="text-center p-4 bg-accent/30 rounded-[16px] hover:bg-accent/50 transition-colors duration-200">
                      <Download className="w-6 h-6 text-[var(--monday-purple)] mx-auto mb-2" />
                      <h4 className="font-medium text-foreground mb-1">Base de conhecimento</h4>
                      <p className="text-sm text-muted-foreground">Guias e tutoriais</p>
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