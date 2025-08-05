"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Mail,
  Phone,
  Clock,
  MapPin,
  Send,
  MessageSquare,
  ArrowRight,
  CheckCircle,
  User,
  Headphones,
  Calendar,
  Globe,
  Sparkles,
  Heart
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  category: string;
  message: string;
}

interface ContactInfo {
  icon: React.ElementType;
  title: string;
  description: string;
  value: string;
  color: string;
}

interface QuickAction {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  action: string;
}

const contactInfo: ContactInfo[] = [
  {
    icon: Mail,
    title: "Email",
    description: "Envie-nos uma mensagem",
    value: "contato@projectflow.com",
    color: "var(--monday-blue)"
  },
  {
    icon: Phone,
    title: "Telefone",
    description: "Ligue para nós",
    value: "+55 (51) 3333-5555",
    color: "var(--monday-green)"
  },
  {
    icon: Clock,
    title: "Horário",
    description: "Atendimento",
    value: "Seg-Sex: 8h às 18h",
    color: "var(--monday-purple)"
  },
  {
    icon: MapPin,
    title: "Endereço",
    description: "Nossa sede",
    value: "Porto Alegre, RS - Brasil",
    color: "var(--monday-orange)"
  }
];

const quickActions: QuickAction[] = [
  {
    title: "Suporte técnico",
    description: "Problemas com o produto",
    icon: Headphones,
    color: "var(--monday-blue)",
    action: "technical"
  },
  {
    title: "Vendas",
    description: "Dúvidas sobre planos",
    icon: User,
    color: "var(--monday-green)",
    action: "sales"
  },
  {
    title: "Parcerias",
    description: "Oportunidades de negócio",
    icon: Globe,
    color: "var(--monday-purple)",
    action: "partnership"
  }
];

interface ContactPageProps {
  onSubmitContact: () => void;
}

export function ContactPage({ onSubmitContact }: ContactPageProps) {
  const [contactForm, setContactForm] = useState<ContactForm>({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: ""
  });

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", contactForm);
    onSubmitContact();
  };

  const handleQuickAction = (action: string) => {
    setContactForm(prev => ({ ...prev, category: action }));
    // Scroll to form
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <MessageSquare className="w-4 h-4" />
              <span>Contato</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Fale com
              <br />
              <span className="text-gradient-primary">a gente</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Estamos aqui para ajudar! Entre em contato conosco e nossa equipe 
              responderá o mais rápido possível.
            </p>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {quickActions.map((action, index) => {
              const ActionIcon = action.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="group cursor-pointer"
                  onClick={() => handleQuickAction(action.action)}
                >
                  <Card className="hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 bg-white/80 backdrop-blur-sm border-border">
                    <CardContent className="p-6 text-center">
                      <div 
                        className="w-12 h-12 mx-auto mb-4 rounded-[16px] flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                        style={{ backgroundColor: `${action.color}15` }}
                      >
                        <ActionIcon className="w-6 h-6" style={{ color: action.color }} />
                      </div>
                      <h3 className="font-bold text-foreground mb-2">{action.title}</h3>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Response Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center justify-center space-x-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
              <span>Resposta em até 2 horas</span>
            </div>
            <div className="flex items-center space-x-2">
              <Heart className="w-4 h-4 text-[var(--monday-pink)]" />
              <span>Suporte em português</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
              id="contact-form"
            >
              <Card className="shadow-soft-lg">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Envie sua mensagem
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Nome completo *</Label>
                        <Input
                          id="name"
                          type="text"
                          value={contactForm.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Seu nome"
                          required
                          className="mt-2"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="seu@email.com"
                          required
                          className="mt-2"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="category">Categoria</Label>
                        <Select 
                          value={contactForm.category} 
                          onValueChange={(value) => handleInputChange("category", value)}
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Selecione uma categoria" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="technical">Suporte técnico</SelectItem>
                            <SelectItem value="sales">Vendas e planos</SelectItem>
                            <SelectItem value="partnership">Parcerias</SelectItem>
                            <SelectItem value="billing">Cobrança</SelectItem>
                            <SelectItem value="general">Dúvida geral</SelectItem>
                            <SelectItem value="feedback">Feedback</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="subject">Assunto *</Label>
                        <Input
                          id="subject"
                          type="text"
                          value={contactForm.subject}
                          onChange={(e) => handleInputChange("subject", e.target.value)}
                          placeholder="Resumo do assunto"
                          required
                          className="mt-2"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message">Mensagem *</Label>
                      <Textarea
                        id="message"
                        value={contactForm.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        placeholder="Descreva detalhadamente sua dúvida, problema ou solicitação..."
                        rows={6}
                        required
                        className="mt-2"
                      />
                    </div>

                    <Button 
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-[var(--monday-blue)] to-[var(--monday-purple)] text-white hover:opacity-90 transition-opacity duration-200"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Enviar mensagem
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                    
                    <p className="text-center text-sm text-muted-foreground">
                      Responderemos em até 2 horas durante o horário comercial
                    </p>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Info Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {/* Contact Information */}
              <Card className="shadow-soft-lg">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-6">
                    Informações de contato
                  </h3>
                  
                  <div className="space-y-6">
                    {contactInfo.map((info, index) => {
                      const InfoIcon = info.icon;
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.1 * index }}
                          className="flex items-start space-x-4"
                        >
                          <div 
                            className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `${info.color}15` }}
                          >
                            <InfoIcon className="w-5 h-5" style={{ color: info.color }} />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                            <p className="text-sm text-muted-foreground mb-1">{info.description}</p>
                            <p className="text-sm font-medium text-foreground">{info.value}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Office Hours */}
              <Card className="bg-gradient-to-br from-[var(--monday-green)]/5 to-[var(--monday-blue)]/5 border-border shadow-soft">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-green)]/15 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-[var(--monday-green)]" />
                    </div>
                    <h3 className="font-bold text-foreground">Horário de atendimento</h3>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Segunda - Sexta:</span>
                      <span className="font-medium text-foreground">8h às 18h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sábado:</span>
                      <span className="font-medium text-foreground">9h às 13h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Domingo:</span>
                      <span className="font-medium text-foreground">Fechado</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-[var(--monday-green)] rounded-full animate-pulse"></div>
                      <span className="text-xs text-[var(--monday-green)] font-medium">
                        Online agora
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Help Links */}
              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <h3 className="font-bold text-foreground mb-4">Precisa de ajuda rápida?</h3>
                  
                  <div className="space-y-3">
                    <a 
                      href="#" 
                      className="flex items-center justify-between p-3 rounded-[12px] hover:bg-accent transition-colors duration-200 group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-[8px] bg-[var(--monday-blue)]/15 flex items-center justify-center">
                          <MessageSquare className="w-4 h-4 text-[var(--monday-blue)]" />
                        </div>
                        <span className="text-sm font-medium text-foreground">Central de Ajuda</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
                    </a>
                    
                    <a 
                      href="#" 
                      className="flex items-center justify-between p-3 rounded-[12px] hover:bg-accent transition-colors duration-200 group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-[8px] bg-[var(--monday-purple)]/15 flex items-center justify-center">
                          <User className="w-4 h-4 text-[var(--monday-purple)]" />
                        </div>
                        <span className="text-sm font-medium text-foreground">Comunidade</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
                    </a>
                    
                    <a 
                      href="#" 
                      className="flex items-center justify-between p-3 rounded-[12px] hover:bg-accent transition-colors duration-200 group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-[8px] bg-[var(--monday-green)]/15 flex items-center justify-center">
                          <Calendar className="w-4 h-4 text-[var(--monday-green)]" />
                        </div>
                        <span className="text-sm font-medium text-foreground">Agendar reunião</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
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
                      <div key={i} className="border border-[var(--monday-blue)]" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-green)] rounded-full flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Estamos aqui para
                    <br />
                    <span className="text-gradient-primary">ajudar você</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Nossa equipe está sempre pronta para esclarecer suas dúvidas e 
                    ajudar você a aproveitar ao máximo o ProjectFlow.
                  </p>

                  {/* Contact Methods */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="flex items-center justify-center space-x-3 p-4 bg-background/50 rounded-[20px]">
                      <Mail className="w-5 h-5 text-[var(--monday-blue)]" />
                      <span className="font-medium text-foreground">contato@projectflow.com</span>
                    </div>
                    
                    <div className="flex items-center justify-center space-x-3 p-4 bg-background/50 rounded-[20px]">
                      <Phone className="w-5 h-5 text-[var(--monday-green)]" />
                      <span className="font-medium text-foreground">+55 (51) 3333-5555</span>
                    </div>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    <p>
                      <strong>Resposta garantida em até 2 horas</strong> durante horário comercial
                    </p>
                    <p className="mt-1">
                      Segunda a sexta: 8h às 18h | Sábado: 9h às 13h
                    </p>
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