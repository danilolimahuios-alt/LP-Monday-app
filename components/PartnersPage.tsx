"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Handshake,
  ArrowRight,
  Users,
  TrendingUp,
  Globe,
  Award,
  Lightbulb,
  Shield,
  Zap,
  Building,
  Code,
  GraduationCap,
  Briefcase,
  Star,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Target,
  Rocket,
  Heart,
  Crown,
  Gift,
  Sparkles,
  MessageSquare,
  Network,
  BookOpen,
  Settings,
  FileText,
  DollarSign,
  Megaphone,
  Users2,
  Building2,
  Laptop
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Benefit {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

interface PartnershipType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  icon: React.ElementType;
  color: string;
  benefits: string[];
}

interface Testimonial {
  name: string;
  company: string;
  role: string;
  content: string;
  avatar?: string;
  partnershipType: string;
}

interface Stat {
  value: string;
  label: string;
  icon: React.ElementType;
  color: string;
}

const benefits: Benefit[] = [
  {
    title: "Crescimento conjunto",
    description: "Cresça conosco e expanda sua base de clientes através da nossa rede global.",
    icon: TrendingUp,
    color: "var(--monday-green)"
  },
  {
    title: "Suporte dedicado",
    description: "Equipe especializada para ajudar você a maximizar o sucesso da parceria.",
    icon: Shield,
    color: "var(--monday-blue)"
  },
  {
    title: "Tecnologia de ponta",
    description: "Acesso às últimas funcionalidades e integrações antes do mercado.",
    icon: Zap,
    color: "var(--monday-purple)"
  },
  {
    title: "Comissões atrativas",
    description: "Modelo de remuneração competitivo com bonificações por performance.",
    icon: Crown,
    color: "var(--monday-yellow)"
  },
  {
    title: "Marketing conjunto",
    description: "Co-marketing, eventos exclusivos e presença em nossos canais oficiais.",
    icon: Megaphone,
    color: "var(--monday-orange)"
  },
  {
    title: "Treinamentos exclusivos",
    description: "Certificações, workshops e acesso antecipado a novos recursos.",
    icon: Award,
    color: "var(--monday-pink)"
  }
];

const partnershipTypes: PartnershipType[] = [
  {
    id: "technology",
    title: "Parceiro de Tecnologia",
    subtitle: "Integrações & APIs",
    description: "Desenvolva integrações nativas com ProjectFlow e ofereça soluções complementares aos nossos clientes.",
    features: [
      "Acesso completo às APIs",
      "Sandbox dedicado para testes",
      "Documentação técnica exclusiva",
      "Suporte técnico especializado"
    ],
    icon: Code,
    color: "var(--monday-blue)",
    benefits: [
      "Listagem no marketplace de integrações",
      "Co-desenvolvimento de features",
      "Revenue sharing até 30%",
      "Acesso beta a novas APIs"
    ]
  },
  {
    id: "consulting",
    title: "Parceiro de Consultoria",
    subtitle: "Implementação & Serviços",
    description: "Torne-se um especialista certificado em ProjectFlow e ajude empresas a maximizar sua produtividade.",
    features: [
      "Certificação oficial",
      "Kit de vendas completo",
      "Leads qualificados",
      "Treinamento contínuo"
    ],
    icon: Users2,
    color: "var(--monday-green)",
    benefits: [
      "Comissões de 15-25% em vendas",
      "Suporte técnico para projetos",
      "Acesso ao programa de referência",
      "Eventos exclusivos para parceiros"
    ]
  },
  {
    id: "education",
    title: "Parceiro Educacional",
    subtitle: "Ensino & Capacitação",
    description: "Ofereça cursos e treinamentos oficiais sobre ProjectFlow para profissionais e empresas.",
    features: [
      "Conteúdo didático oficial",
      "Plataforma de certificação",
      "Material de marketing",
      "Suporte pedagógico"
    ],
    icon: GraduationCap,
    color: "var(--monday-purple)",
    benefits: [
      "Licenças gratuitas para alunos",
      "Certificação de instrutor",
      "Revenue sharing em cursos",
      "Acesso antecipado a recursos"
    ]
  }
];

const testimonials: Testimonial[] = [
  {
    name: "Carlos Mendoza",
    company: "TechSolutions Brasil",
    role: "CTO",
    content: "Nossa parceria tecnológica com ProjectFlow transformou nosso negócio. Desenvolvemos 3 integrações que já geraram mais de R$ 500K em receita adicional.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    partnershipType: "Tecnologia"
  },
  {
    name: "Ana Carolina Silva",
    company: "Consultoria Ágil",
    role: "Diretora de Parcerias",
    content: "Como parceiro de consultoria certificado, já implementamos ProjectFlow em mais de 50 empresas. O suporte e treinamento são excepcionais.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    partnershipType: "Consultoria"
  },
  {
    name: "Prof. Roberto Lima",
    company: "Instituto de Gestão Digital",
    role: "Coordenador Acadêmico",
    content: "Nossos cursos de ProjectFlow têm 98% de satisfação. A parceria educacional nos permite formar profissionais altamente qualificados.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    partnershipType: "Educação"
  }
];

const stats: Stat[] = [
  {
    value: "200+",
    label: "Parceiros ativos",
    icon: Users,
    color: "var(--monday-blue)"
  },
  {
    value: "50+",
    label: "Países representados",
    icon: Globe,
    color: "var(--monday-green)"
  },
  {
    value: "R$ 15M+",
    label: "Receita compartilhada",
    icon: DollarSign,
    color: "var(--monday-purple)"
  },
  {
    value: "95%",
    label: "Satisfação dos parceiros",
    icon: Star,
    color: "var(--monday-yellow)"
  }
];

interface PartnersPageProps {
  onSubmitPartnership: () => void;
}

export function PartnersPage({ onSubmitPartnership }: PartnersPageProps) {
  const [selectedPartnership, setSelectedPartnership] = useState<string>("");
  const [partnershipForm, setPartnershipForm] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    phone: "",
    website: "",
    partnershipType: "",
    experience: "",
    message: "",
    companySize: "",
    currentTools: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setPartnershipForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Partnership form submitted:", partnershipForm);
    onSubmitPartnership();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 bg-[var(--monday-purple)]/10 text-[var(--monday-purple)] px-4 py-2 rounded-full text-sm font-medium mb-8">
                <Handshake className="w-4 h-4" />
                <span>Parcerias</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Torne-se parceiro
                <br />
                <span className="text-gradient-primary">ProjectFlow</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Junte-se ao nosso ecossistema de parceiros e cresça conosco. 
                Oferecemos oportunidades únicas para empresas de tecnologia, consultoria e educação.
              </p>

              {/* Quick Benefits */}
              <div className="space-y-4 mb-8">
                {[
                  "Comissões de até 30% em vendas",
                  "Suporte técnico e comercial dedicado",
                  "Acesso antecipado a novas funcionalidades",
                  "Co-marketing e eventos exclusivos"
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="w-5 h-5 text-[var(--monday-green)] flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              <Button 
                size="lg"
                className="bg-gradient-to-r from-[var(--monday-purple)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg rounded-[16px]"
                onClick={() => document.getElementById('partnership-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Handshake className="w-5 h-5 mr-2" />
                Quero ser parceiro
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>

            {/* Right Content - Collaboration Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-[32px] overflow-hidden shadow-soft-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop"
                  alt="Colaboração entre parceiros"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-[16px] p-4 shadow-soft"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[var(--monday-green)] rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-foreground">200+ parceiros</span>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-[16px] p-4 shadow-soft"
                >
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-[var(--monday-blue)]" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Crescimento</div>
                      <div className="text-xs text-muted-foreground">+45% ao ano</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const StatIcon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div 
                    className="w-16 h-16 mx-auto mb-4 rounded-[20px] flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                    style={{ backgroundColor: `${stat.color}15` }}
                  >
                    <StatIcon className="w-8 h-8" style={{ color: stat.color }} />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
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
              <span className="text-gradient-primary">Benefícios</span> exclusivos
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Nossa rede de parceiros desfruta de vantagens únicas e suporte dedicado para maximizar o sucesso
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const BenefitIcon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div 
                        className="w-12 h-12 rounded-[16px] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200"
                        style={{ backgroundColor: `${benefit.color}15` }}
                      >
                        <BenefitIcon className="w-6 h-6" style={{ color: benefit.color }} />
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-3">{benefit.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Tipos de <span className="text-gradient-primary">parceria</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Escolha o modelo de parceria que melhor se adequa ao seu negócio e expertise
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {partnershipTypes.map((partnership, index) => {
              const PartnershipIcon = partnership.icon;
              return (
                <motion.div
                  key={partnership.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="group"
                >
                  <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 relative overflow-hidden">
                    <div 
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{ backgroundColor: partnership.color }}
                    />
                    <CardContent className="p-8">
                      <div 
                        className="w-16 h-16 rounded-[20px] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200"
                        style={{ backgroundColor: `${partnership.color}15` }}
                      >
                        <PartnershipIcon className="w-8 h-8" style={{ color: partnership.color }} />
                      </div>
                      
                      <h3 className="text-xl font-bold text-foreground mb-2">{partnership.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{partnership.subtitle}</p>
                      <p className="text-muted-foreground mb-6 leading-relaxed">{partnership.description}</p>
                      
                      <div className="mb-6">
                        <h4 className="font-semibold text-foreground mb-3">Inclui:</h4>
                        <ul className="space-y-2">
                          {partnership.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <CheckCircle className="w-4 h-4 text-[var(--monday-green)] flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="mb-6">
                        <h4 className="font-semibold text-foreground mb-3">Benefícios:</h4>
                        <ul className="space-y-2">
                          {partnership.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <Star className="w-4 h-4 text-[var(--monday-yellow)] flex-shrink-0" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <Button 
                        className="w-full"
                        style={{ backgroundColor: partnership.color, color: 'white' }}
                        onClick={() => {
                          setSelectedPartnership(partnership.id);
                          handleInputChange("partnershipType", partnership.id);
                          document.getElementById('partnership-form')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        Quero ser parceiro {partnership.title.split(' ')[2]}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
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
              O que nossos <span className="text-gradient-primary">parceiros</span> dizem
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Histórias reais de sucesso de quem já faz parte do nosso ecossistema de parceiros
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1">
                  <CardContent className="p-6">
                    <Badge className="mb-4 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)]">
                      {testimonial.partnershipType}
                    </Badge>
                    
                    <p className="text-muted-foreground italic mb-6 leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center space-x-4">
                      {testimonial.avatar && (
                        <ImageWithFallback
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <div className="font-semibold text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Form */}
      <section id="partnership-form" className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Vamos começar nossa <span className="text-gradient-primary">parceria</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Preencha o formulário e nossa equipe entrará em contato em até 24 horas
            </p>
          </motion.div>

          <Card className="shadow-soft-lg">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Nome completo *</Label>
                    <Input
                      id="name"
                      type="text"
                      value={partnershipForm.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Seu nome"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email corporativo *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={partnershipForm.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="seu@empresa.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="company">Empresa *</Label>
                    <Input
                      id="company"
                      type="text"
                      value={partnershipForm.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      placeholder="Nome da empresa"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="role">Cargo *</Label>
                    <Input
                      id="role"
                      type="text"
                      value={partnershipForm.role}
                      onChange={(e) => handleInputChange("role", e.target.value)}
                      placeholder="Seu cargo na empresa"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={partnershipForm.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  <div>
                    <Label htmlFor="website">Website da empresa</Label>
                    <Input
                      id="website"
                      type="url"
                      value={partnershipForm.website}
                      onChange={(e) => handleInputChange("website", e.target.value)}
                      placeholder="https://suaempresa.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="partnershipType">Tipo de parceria *</Label>
                    <Select 
                      value={partnershipForm.partnershipType} 
                      onValueChange={(value) => handleInputChange("partnershipType", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo de parceria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Parceiro de Tecnologia</SelectItem>
                        <SelectItem value="consulting">Parceiro de Consultoria</SelectItem>
                        <SelectItem value="education">Parceiro Educacional</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="companySize">Tamanho da empresa</Label>
                    <Select 
                      value={partnershipForm.companySize} 
                      onValueChange={(value) => handleInputChange("companySize", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tamanho" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="startup">Startup (1-10 funcionários)</SelectItem>
                        <SelectItem value="small">Pequena (11-50 funcionários)</SelectItem>
                        <SelectItem value="medium">Média (51-200 funcionários)</SelectItem>
                        <SelectItem value="large">Grande (200+ funcionários)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="experience">Experiência relevante</Label>
                  <Input
                    id="experience"
                    type="text"
                    value={partnershipForm.experience}
                    onChange={(e) => handleInputChange("experience", e.target.value)}
                    placeholder="Ex: 5 anos em integração de SaaS B2B"
                  />
                </div>

                <div>
                  <Label htmlFor="currentTools">Ferramentas que vocês já trabalham</Label>
                  <Input
                    id="currentTools"
                    type="text"
                    value={partnershipForm.currentTools}
                    onChange={(e) => handleInputChange("currentTools", e.target.value)}
                    placeholder="Ex: Slack, Microsoft 365, Salesforce"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Conte-nos sobre seu interesse na parceria</Label>
                  <Textarea
                    id="message"
                    value={partnershipForm.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Descreva seus objetivos, experiência e como podemos trabalhar juntos..."
                    rows={4}
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-[var(--monday-purple)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200"
                >
                  <Handshake className="w-5 h-5 mr-2" />
                  Enviar proposta de parceria
                  <Sparkles className="w-5 h-5 ml-2" />
                </Button>
                
                <p className="text-center text-sm text-muted-foreground">
                  Responderemos em até 24 horas úteis. Para dúvidas urgentes, 
                  <a href="mailto:parceiros@projectflow.com" className="text-[var(--monday-blue)] hover:underline ml-1">
                    entre em contato diretamente
                  </a>.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}