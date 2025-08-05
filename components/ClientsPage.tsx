"use client";

import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { 
  Users, 
  TrendingUp, 
  Globe, 
  Award, 
  ArrowRight,
  Star,
  CheckCircle,
  Building2,
  Zap,
  Heart,
  Target,
  Clock,
  BarChart3,
  MessageSquare,
  Briefcase
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const clientLogos = [
  { name: "TechCorp", category: "Tecnologia", logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=80&fit=crop" },
  { name: "DesignStudio", category: "Agência", logo: "https://images.unsplash.com/photo-1586227740560-8cf2732c1531?w=120&h=80&fit=crop" },
  { name: "EduSmart", category: "Educação", logo: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&h=80&fit=crop" },
  { name: "HealthCare+", category: "Saúde", logo: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=120&h=80&fit=crop" },
  { name: "StartupX", category: "Startup", logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=80&fit=crop" },
  { name: "ConsultPro", category: "Consultoria", logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=80&fit=crop" },
  { name: "FinanceFlow", category: "FinTech", logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=120&h=80&fit=crop" },
  { name: "RetailMax", category: "Varejo", logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=120&h=80&fit=crop" }
];

const successStories = [
  {
    id: 1,
    company: "TechCorp Brasil",
    segment: "Tecnologia",
    logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
    author: {
      name: "Ana Silva",
      role: "Head de Projetos",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face"
    },
    quote: "O ProjectFlow transformou completamente nossa gestão de projetos. Conseguimos reduzir em 40% o tempo de entrega e aumentar significativamente a satisfação da equipe. A interface intuitiva facilitou a adoção por todos os departamentos.",
    result: "+40% produtividade",
    teamPhoto: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=250&fit=crop",
    metrics: {
      teamSize: "85 pessoas",
      projectsCompleted: "120+ projetos",
      timeSaved: "300 horas/mês"
    }
  },
  {
    id: 2,
    company: "DesignStudio Creative",
    segment: "Agência Digital",
    logo: "https://images.unsplash.com/photo-1586227740560-8cf2732c1531?w=100&h=100&fit=crop",
    author: {
      name: "Carlos Mendes",
      role: "Creative Director",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face"
    },
    quote: "Como agência, precisávamos de uma ferramenta que pudesse acompanhar nosso ritmo criativo. O ProjectFlow não só atendeu nossas expectativas como superou. O cliente agora tem visibilidade total dos projetos.",
    result: "98% satisfação cliente",
    teamPhoto: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=250&fit=crop",
    metrics: {
      teamSize: "25 pessoas", 
      projectsCompleted: "200+ campanhas",
      timeSaved: "150 horas/mês"
    }
  },
  {
    id: 3,
    company: "EduSmart Academy",
    segment: "Educação",
    logo: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=100&h=100&fit=crop",
    author: {
      name: "Prof. Maria Costa",
      role: "Coordenadora Acadêmica",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
    },
    quote: "Gerenciar projetos educacionais nunca foi tão fácil. Desde a implementação do ProjectFlow, nossa coordenação entre professores e departamentos melhorou drasticamente. Os prazos são cumpridos e a qualidade aumentou.",
    result: "+60% entregas no prazo",
    teamPhoto: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=250&fit=crop",
    metrics: {
      teamSize: "45 educadores",
      projectsCompleted: "80+ projetos",
      timeSaved: "200 horas/mês"
    }
  },
  {
    id: 4,
    company: "HealthCare+ Clínicas",
    segment: "Saúde",
    logo: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=100&h=100&fit=crop",
    author: {
      name: "Dr. Roberto Lima",
      role: "Diretor Médico",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
    },
    quote: "Na área da saúde, organização é questão de vida ou morte. O ProjectFlow nos ajudou a implementar protocolos mais eficientes e manter toda equipe médica alinhada. A comunicação melhorou 100%.",
    result: "100% compliance",
    teamPhoto: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=250&fit=crop",
    metrics: {
      teamSize: "120 profissionais",
      projectsCompleted: "50+ protocolos",
      timeSaved: "400 horas/mês"
    }
  }
];

const impactMetrics = [
  {
    number: "12.000+",
    label: "Projetos entregues",
    description: "Projetos completados com sucesso",
    icon: CheckCircle,
    color: "var(--monday-green)"
  },
  {
    number: "98%",
    label: "Satisfação dos clientes",
    description: "Baseado em 2.500+ avaliações",
    icon: Star,
    color: "var(--monday-yellow)"
  },
  {
    number: "14",
    label: "Países atendidos",
    description: "Presença global consolidada",
    icon: Globe,
    color: "var(--monday-blue)"
  },
  {
    number: "500K+",
    label: "Horas economizadas",
    description: "Por automações e eficiência",
    icon: Clock,
    color: "var(--monday-purple)"
  }
];

const quickTestimonials = [
  {
    name: "Juliana Santos",
    role: "CEO, StartupFlow",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
    quote: "Implementação super rápida. Em 1 semana toda equipe já estava produtiva!",
    rating: 5
  },
  {
    name: "Pedro Oliveira",
    role: "CTO, DevCorp",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    quote: "Migração do Trello foi perfeita. Não perdemos nenhum dado e ganhamos muito mais funcionalidades.",
    rating: 5
  },
  {
    name: "Fernanda Reis", 
    role: "Project Manager, AgênciaX",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    quote: "Relatórios automáticos poupam 10 horas por semana. Mais tempo para o que realmente importa!",
    rating: 5
  },
  {
    name: "Lucas Torres",
    role: "Founder, EcoTech",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    quote: "Suporte excepcional. Sempre prontos para ajudar e implementar melhorias que sugerimos.",
    rating: 5
  },
  {
    name: "Mariana Campos",
    role: "Operations Dir., LogiFlow",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face",
    quote: "Dashboard de analytics revolucionou nossa tomada de decisão. Dados em tempo real!",
    rating: 5
  },
  {
    name: "Rafael Silva",
    role: "Head of Growth, ScaleUp",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    quote: "ROI positivo no primeiro mês. Investimento que se paga sozinho rapidamente.",
    rating: 5
  },
  {
    name: "Beatriz Alves",
    role: "Design Lead, CreativeHub",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    quote: "Interface linda e funcional. Finalmente uma ferramenta que nossa equipe creative AMA usar!",
    rating: 5
  },
  {
    name: "André Costa",
    role: "Engineering Manager, TechFlow",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    quote: "Integrações com GitHub funcionam perfeitamente. Desenvolvimento e gestão em perfeita sincronia.",
    rating: 5
  }
];

interface ClientsPageProps {
  onGetStarted: () => void;
}

export function ClientsPage({ onGetStarted }: ClientsPageProps) {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % quickTestimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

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
              <Users className="w-4 h-4" />
              <span>Clientes</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Empresas que confiam na
              <br />
              <span className="text-gradient-primary">nossa plataforma</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
              Desde startups inovadoras até grandes corporações, atendemos diferentes segmentos 
              com soluções personalizadas que transformam a gestão de projetos em vantagem competitiva.
            </p>
          </motion.div>

          {/* Client Logos Mosaic */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <p className="text-muted-foreground mb-8">Empresas que já transformaram seus projetos:</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
              {clientLogos.map((client, index) => (
                <motion.div
                  key={client.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="bg-card border border-border rounded-[16px] p-4 hover:shadow-soft transition-all duration-300 group-hover:-translate-y-1 text-center">
                    <div className="w-16 h-10 mx-auto mb-3 bg-gradient-to-br from-[var(--monday-blue)]/10 to-[var(--monday-green)]/10 rounded-lg flex items-center justify-center overflow-hidden">
                      <img 
                        src={client.logo}
                        alt={client.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                    <h4 className="font-medium text-sm text-foreground mb-1">{client.name}</h4>
                    <p className="text-xs text-muted-foreground">{client.category}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Success Stories */}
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
              Histórias de <span className="text-gradient-primary">sucesso</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Conheça como diferentes empresas revolucionaram seus processos 
              e alcançaram resultados extraordinários com o ProjectFlow.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group"
              >
                <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 overflow-hidden">
                  {/* Team Photo */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={story.teamPhoto}
                      alt={`Equipe ${story.company}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30 mb-2">
                        {story.segment}
                      </Badge>
                      <h3 className="text-white font-bold text-lg">{story.company}</h3>
                    </div>
                  </div>

                  <CardContent className="p-8">
                    {/* Quote */}
                    <blockquote className="text-foreground leading-relaxed mb-6 font-medium">
                      "{story.quote}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center space-x-4 mb-6">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={story.author.avatar} alt={story.author.name} />
                        <AvatarFallback className="bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] text-white">
                          {story.author.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-foreground">{story.author.name}</h4>
                        <p className="text-sm text-muted-foreground">{story.author.role}</p>
                      </div>
                    </div>

                    {/* Result Highlight */}
                    <div className="bg-[var(--monday-green)]/10 border border-[var(--monday-green)]/20 rounded-[16px] p-4 mb-6">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-5 h-5 text-[var(--monday-green)]" />
                        <span className="font-bold text-[var(--monday-green)]">{story.result}</span>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="font-bold text-foreground text-sm">{story.metrics.teamSize}</p>
                        <p className="text-xs text-muted-foreground">Equipe</p>
                      </div>
                      <div>
                        <p className="font-bold text-foreground text-sm">{story.metrics.projectsCompleted}</p>
                        <p className="text-xs text-muted-foreground">Concluídos</p>
                      </div>
                      <div>
                        <p className="font-bold text-foreground text-sm">{story.metrics.timeSaved}</p>
                        <p className="text-xs text-muted-foreground">Economizadas</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Impacto que <span className="text-gradient-primary">faz a diferença</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Números que refletem o sucesso dos nossos clientes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-card border border-border rounded-[24px] p-8 hover:shadow-soft transition-all duration-300 group-hover:-translate-y-1">
                  <div 
                    className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: `${metric.color}15` }}
                  >
                    <metric.icon className="w-8 h-8" style={{ color: metric.color }} />
                  </div>
                  <h3 className="text-4xl font-bold text-foreground mb-2">{metric.number}</h3>
                  <h4 className="font-semibold text-foreground mb-2">{metric.label}</h4>
                  <p className="text-sm text-muted-foreground">{metric.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Testimonials Grid */}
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
              O que nossos <span className="text-gradient-primary">clientes dizem</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Depoimentos rápidos de profissionais que transformaram seus workflows
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickTestimonials.map((testimonial, index) => (
              <motion.div
                key={`${testimonial.name}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full hover:shadow-soft transition-all duration-300 group-hover:-translate-y-1">
                  <CardContent className="p-6">
                    {/* Rating */}
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[var(--monday-yellow)] text-[var(--monday-yellow)]" />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-foreground leading-relaxed mb-6 text-sm font-medium">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback className="bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] text-white text-sm">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{testimonial.name}</h4>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-[var(--monday-green)]/10 via-[var(--monday-blue)]/10 to-[var(--monday-purple)]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card border border-border rounded-[32px] p-12 text-center relative overflow-hidden"
          >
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
                <Heart className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Junte-se a milhares de
                <br />
                <span className="text-gradient-primary">equipes de sucesso!</span>
              </h2>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
                Transforme sua gestão de projetos hoje mesmo. 
                Teste gratuito por 14 dias, sem cartão de crédito.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                <Button 
                  size="lg"
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Começar teste gratuito
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-[var(--monday-blue)]/20 text-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/10 px-8 py-4 text-lg"
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Falar com especialista
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 fill-[var(--monday-yellow)] text-[var(--monday-yellow)]" />
                  <span>4.9/5 avaliação</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                  <span>12.000+ projetos</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-[var(--monday-blue)]" />
                  <span>10.000+ equipes</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}