"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Briefcase,
  MapPin,
  Clock,
  Users,
  Heart,
  Zap,
  Globe,
  Lightbulb,
  Coffee,
  Gamepad2,
  GraduationCap,
  Shield,
  TrendingUp,
  Target,
  Rocket,
  Star,
  ArrowRight,
  Upload,
  Send,
  CheckCircle,
  Calendar,
  Building,
  DollarSign,
  Award,
  Headphones,
  Code,
  Palette,
  BarChart3,
  MessageSquare,
  Settings,
  Sparkles,
  Home,
  Plane
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salary?: string;
  description: string;
  requirements: string[];
  benefits: string[];
  urgent?: boolean;
}

interface CultureItem {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

interface Benefit {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

const jobs: Job[] = [
  {
    id: "frontend-sr",
    title: "Senior Frontend Engineer",
    department: "Engenharia",
    location: "Porto Alegre, RS",
    type: "Full-time",
    experience: "5+ anos",
    salary: "R$ 12.000 - R$ 18.000",
    description: "Lidere o desenvolvimento de interfaces incríveis usando React, TypeScript e nossa design system.",
    requirements: [
      "5+ anos com React e TypeScript",
      "Experiência com Design Systems",
      "Conhecimento em testes automatizados",
      "Inglês intermediário"
    ],
    benefits: [
      "Vale-refeição R$ 1.000",
      "Plano de saúde premium",
      "Home office flexível",
      "Budget para equipamentos"
    ],
    urgent: true
  },
  {
    id: "product-manager",
    title: "Product Manager",
    department: "Produto",
    location: "Remote Brasil",
    type: "Full-time",
    experience: "3+ anos",
    salary: "R$ 10.000 - R$ 15.000",
    description: "Defina estratégias de produto e trabalhe diretamente com usuários para criar soluções inovadoras.",
    requirements: [
      "3+ anos em gestão de produto",
      "Experiência com metodologias ágeis",
      "Analytics e data-driven decisions",
      "Inglês fluente"
    ],
    benefits: [
      "Stock options",
      "Plano de saúde família",
      "Orçamento para cursos",
      "Flexibilidade total"
    ]
  },
  {
    id: "designer-ux",
    title: "UX/UI Designer",
    department: "Design",
    location: "São Paulo, SP",
    type: "Full-time",
    experience: "3+ anos",
    salary: "R$ 8.000 - R$ 12.000",
    description: "Crie experiências de usuário excepcionais e evolua nosso design system.",
    requirements: [
      "3+ anos em UX/UI Design",
      "Proficiência em Figma",
      "Experiência com pesquisa de usuário",
      "Portfolio sólido"
    ],
    benefits: [
      "MacBook Pro",
      "Assinatura Adobe Creative",
      "Auxílio psicólogo",
      "Day off no aniversário"
    ]
  },
  {
    id: "backend-sr",
    title: "Senior Backend Engineer",
    department: "Engenharia",
    location: "Remote Brasil",
    type: "Full-time",
    experience: "4+ anos",
    salary: "R$ 11.000 - R$ 16.000",
    description: "Desenvolva APIs robustas e escaláveis que suportam milhões de usuários.",
    requirements: [
      "4+ anos com Node.js/TypeScript",
      "Experiência com databases (PostgreSQL)",
      "Conhecimento em microserviços",
      "AWS/Cloud experience"
    ],
    benefits: [
      "Plano de saúde + odonto",
      "Gympass",
      "Auxílio creche",
      "Licença parental estendida"
    ]
  },
  {
    id: "customer-success",
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Porto Alegre, RS",
    type: "Full-time",
    experience: "2+ anos",
    salary: "R$ 6.000 - R$ 9.000",
    description: "Garanta o sucesso dos nossos clientes e conduza estratégias de retenção.",
    requirements: [
      "2+ anos em Customer Success",
      "Experiência com SaaS B2B",
      "Habilidades analíticas",
      "Comunicação excelente"
    ],
    benefits: [
      "Comissão por retenção",
      "Curso de idiomas",
      "Horário flexível",
      "Vale-transporte"
    ]
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    department: "Engenharia",
    location: "Remote Brasil",
    type: "Full-time",
    experience: "4+ anos",
    salary: "R$ 12.000 - R$ 17.000",
    description: "Construa e mantenha nossa infraestrutura de alta disponibilidade.",
    requirements: [
      "4+ anos com AWS/Azure",
      "Experiência com Kubernetes",
      "CI/CD pipelines",
      "Monitoramento e alertas"
    ],
    benefits: [
      "Certificações pagas",
      "Setup home office",
      "Plano de saúde premium",
      "Bônus por disponibilidade"
    ]
  }
];

const cultureItems: CultureItem[] = [
  {
    title: "Remote-first",
    description: "Trabalhe de onde você for mais produtivo. Nosso time é distribuído e acreditamos na flexibilidade.",
    icon: Home,
    color: "var(--monday-blue)"
  },
  {
    title: "Crescimento acelerado",
    description: "Investimos pesado no seu desenvolvimento. Orçamento para cursos, conferências e certificações.",
    icon: TrendingUp,
    color: "var(--monday-green)"
  },
  {
    title: "Inovação constante",
    description: "20% do tempo para projetos pessoais. Ideias vindas de qualquer pessoa podem virar features.",
    icon: Lightbulb,
    color: "var(--monday-yellow)"
  },
  {
    title: "Diversidade real",
    description: "50% do time é composto por mulheres. Contratamos pelo talento, não por conexões.",
    icon: Users,
    color: "var(--monday-purple)"
  },
  {
    title: "Work-life balance",
    description: "Sem overtime, sem pressão desnecessária. Qualidade de vida é fundamental para performance.",
    icon: Heart,
    color: "var(--monday-pink)"
  },
  {
    title: "Transparência total",
    description: "Salários abertos, OKRs públicos, decisões explicadas. Todo mundo sabe o que está acontecendo.",
    icon: Shield,
    color: "var(--monday-orange)"
  }
];

const benefits: Benefit[] = [
  {
    title: "Plano de saúde premium",
    description: "Cobertura nacional com os melhores hospitais",
    icon: Shield,
    color: "var(--monday-green)"
  },
  {
    title: "Home office setup",
    description: "R$ 5.000 para montar seu escritório em casa",
    icon: Home,
    color: "var(--monday-blue)"
  },
  {
    title: "Férias flexíveis",
    description: "Tire quantos dias precisar, quando precisar",
    icon: Plane,
    color: "var(--monday-purple)"
  },
  {
    title: "Gympass + wellhub",
    description: "Academia, yoga, meditação e terapia",
    icon: Heart,
    color: "var(--monday-pink)"
  },
  {
    title: "Stock options",
    description: "Todos são donos da empresa",
    icon: TrendingUp,
    color: "var(--monday-orange)"
  },
  {
    title: "Budget para aprendizado",
    description: "R$ 3.000/ano para cursos e certificações",
    icon: GraduationCap,
    color: "var(--monday-yellow)"
  }
];

interface CareersPageProps {
  onApply: () => void;
}

export function CareersPage({ onApply }: CareersPageProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("all");
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  const [applicationForm, setApplicationForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    message: "",
    resume: null as File | null
  });

  const departments = [...new Set(jobs.map(job => job.department))];
  const locations = [...new Set(jobs.map(job => job.location))];

  const filteredJobs = jobs.filter(job => {
    const departmentMatch = selectedDepartment === "all" || job.department === selectedDepartment;
    const locationMatch = selectedLocation === "all" || job.location === selectedLocation;
    return departmentMatch && locationMatch;
  });

  const handleInputChange = (field: string, value: string) => {
    setApplicationForm(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setApplicationForm(prev => ({ ...prev, resume: file }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Application submitted:", applicationForm);
    // TODO: Implement form submission
    onApply();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 bg-[var(--monday-green)]/10 text-[var(--monday-green)] px-4 py-2 rounded-full text-sm font-medium mb-8">
                <Briefcase className="w-4 h-4" />
                <span>Carreiras</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Trabalhe
                <br />
                <span className="text-gradient-primary">conosco</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Faça parte de uma equipe que está redefinindo como o trabalho colaborativo 
                acontece. Crescemos rapidamente e procuramos pessoas talentosas para nossa jornada.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { value: "50+", label: "Posições abertas" },
                  { value: "4,8/5", label: "Glassdoor rating" },
                  { value: "100%", label: "Remote-friendly" },
                  { value: "30+", label: "Países da equipe" }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Inspiring Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-[32px] overflow-hidden shadow-soft-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop"
                  alt="Equipe trabalhando junta"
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
                    <span className="text-sm font-medium text-foreground">6 vagas urgentes</span>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-[16px] p-4 shadow-soft"
                >
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-[var(--monday-yellow)]" />
                    <div>
                      <div className="text-sm font-medium text-foreground">4.8/5 rating</div>
                      <div className="text-xs text-muted-foreground">no Glassdoor</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Culture Section */}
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
              Nossa <span className="text-gradient-primary">cultura</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Construímos uma cultura onde pessoas talentosas se sentem à vontade para fazer seu melhor trabalho
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cultureItems.map((item, index) => {
              const ItemIcon = item.icon;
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
                        style={{ backgroundColor: `${item.color}15` }}
                      >
                        <ItemIcon className="w-6 h-6" style={{ color: item.color }} />
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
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
              <span className="text-gradient-primary">Benefícios</span> que fazem diferença
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Cuidamos de quem cuida do nosso produto. Nossos benefícios são pensados para o seu bem-estar completo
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
                  className="group text-center"
                >
                  <div 
                    className="w-16 h-16 mx-auto mb-4 rounded-[20px] flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                    style={{ backgroundColor: `${benefit.color}15` }}
                  >
                    <BenefitIcon className="w-8 h-8" style={{ color: benefit.color }} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jobs Section */}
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
              Vagas <span className="text-gradient-primary">abertas</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Encontre a posição perfeita para você. Estamos crescendo rapidamente e sempre procurando talentos
            </p>
          </motion.div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Departamento" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os departamentos</SelectItem>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Localização" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as localizações</SelectItem>
                {locations.map(loc => (
                  <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Jobs List */}
          <div className="grid grid-cols-1 gap-6">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card className="hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h3 className="text-xl font-bold text-foreground">{job.title}</h3>
                          {job.urgent && (
                            <Badge className="ml-3 bg-[var(--monday-orange)]/10 text-[var(--monday-orange)] border-[var(--monday-orange)]">
                              Urgente
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Building className="w-4 h-4" />
                            <span>{job.department}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{job.type}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Award className="w-4 h-4" />
                            <span>{job.experience}</span>
                          </div>
                          {job.salary && (
                            <div className="flex items-center space-x-1">
                              <DollarSign className="w-4 h-4" />
                              <span>{job.salary}</span>
                            </div>
                          )}
                        </div>
                        
                        <p className="text-muted-foreground mb-4">{job.description}</p>
                        
                        <div className="flex flex-wrap gap-2">
                          {job.requirements.slice(0, 3).map((req, reqIndex) => (
                            <Badge key={reqIndex} variant="outline" className="text-xs">
                              {req}
                            </Badge>
                          ))}
                          {job.requirements.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{job.requirements.length - 3} mais
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className="mt-6 lg:mt-0 lg:ml-6">
                        <Button 
                          className="w-full lg:w-auto bg-gradient-to-r from-[var(--monday-blue)] to-[var(--monday-purple)] text-white hover:opacity-90 transition-opacity duration-200"
                          onClick={() => console.log(`Ver vaga: ${job.id}`)}
                        >
                          Ver vaga
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Spontaneous Application */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Não encontrou a vaga ideal?
            </h2>
            <p className="text-xl text-muted-foreground">
              Envie seu currículo espontâneo. Estamos sempre em busca de talentos excepcionais!
            </p>
          </motion.div>

          <Card className="shadow-soft-lg">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Nome completo</Label>
                    <Input
                      id="name"
                      type="text"
                      value={applicationForm.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Seu nome"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={applicationForm.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="seu@email.com"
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
                      value={applicationForm.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  <div>
                    <Label htmlFor="position">Posição de interesse</Label>
                    <Input
                      id="position"
                      type="text"
                      value={applicationForm.position}
                      onChange={(e) => handleInputChange("position", e.target.value)}
                      placeholder="Ex: Frontend Engineer"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="experience">Anos de experiência</Label>
                  <Select value={applicationForm.experience} onValueChange={(value) => handleInputChange("experience", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione sua experiência" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-1">0-1 anos</SelectItem>
                      <SelectItem value="2-3">2-3 anos</SelectItem>
                      <SelectItem value="4-5">4-5 anos</SelectItem>
                      <SelectItem value="6-8">6-8 anos</SelectItem>
                      <SelectItem value="9+">9+ anos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message">Conte-nos sobre você</Label>
                  <Textarea
                    id="message"
                    value={applicationForm.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Por que você quer trabalhar conosco? Qual é a sua experiência relevante?"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="resume">Currículo (PDF)</Label>
                  <div className="mt-2">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-[16px] cursor-pointer hover:bg-[var(--gray-light)] transition-colors duration-200">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-3 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground">
                          <span className="font-medium">Clique para fazer upload</span> ou arraste e solte
                        </p>
                        <p className="text-xs text-muted-foreground">PDF até 5MB</p>
                      </div>
                      <input
                        id="resume"
                        type="file"
                        className="hidden"
                        accept=".pdf"
                        onChange={handleFileUpload}
                      />
                    </label>
                    {applicationForm.resume && (
                      <div className="mt-2 flex items-center space-x-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                        <span>{applicationForm.resume.name}</span>
                      </div>
                    )}
                  </div>
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Enviar candidatura
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-[var(--monday-blue)]/5 via-[var(--monday-purple)]/5 to-[var(--monday-green)]/5 border-border rounded-[32px] shadow-soft-lg overflow-hidden">
              <CardContent className="p-12 text-center relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="grid grid-cols-12 grid-rows-8 w-full h-full">
                    {[...Array(96)].map((_, i) => (
                      <div key={i} className="border border-[var(--monday-purple)]" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Pronto para transformar
                    <br />
                    <span className="text-gradient-primary">o futuro do trabalho?</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Junte-se a nós nesta jornada incrível. Candidatos aprovados recebem resposta 
                    em até 5 dias úteis.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                    <Button 
                      size="lg"
                      onClick={onApply}
                      className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg rounded-[16px]"
                    >
                      <Briefcase className="w-5 h-5 mr-2" />
                      Candidate-se agora
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>

                  {/* Feature Highlights */}
                  <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-[var(--monday-green)]" />
                      <span>Resposta em 5 dias</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Globe className="w-4 h-4 text-[var(--monday-blue)]" />
                      <span>Trabalho remoto</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-[var(--monday-purple)]" />
                      <span>Crescimento rápido</span>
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