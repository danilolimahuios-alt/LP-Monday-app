"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Heart,
  Users,
  Target,
  Eye,
  Award,
  TrendingUp,
  Globe,
  Zap,
  Shield,
  Lightbulb,
  Rocket,
  Star,
  Calendar,
  MapPin,
  Briefcase,
  ArrowRight,
  CheckCircle,
  Coffee,
  Code,
  Palette,
  BarChart3,
  MessageSquare,
  Clock,
  Building
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin?: string;
  skills: string[];
}

interface Value {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: "2019",
    title: "Fundação da ProjectFlow",
    description: "Dois desenvolvedores frustrados com ferramentas complexas decidem criar algo simples e poderoso.",
    icon: Rocket,
    color: "var(--monday-purple)"
  },
  {
    year: "2020",
    title: "Primeiros 1.000 usuários",
    description: "Lançamento do MVP e crescimento orgânico através de indicações de usuários satisfeitos.",
    icon: Users,
    color: "var(--monday-blue)"
  },
  {
    year: "2021",
    title: "Expansão internacional",
    description: "Expansão para mercados internacionais e tradução para 12 idiomas.",
    icon: Globe,
    color: "var(--monday-green)"
  },
  {
    year: "2022",
    title: "Série A - $15M",
    description: "Primeira rodada de investimento com foco em IA e automações inteligentes.",
    icon: TrendingUp,
    color: "var(--monday-orange)"
  },
  {
    year: "2023",
    title: "100K+ empresas",
    description: "Marco de 100 mil empresas usando ProjectFlow diariamente em 50+ países.",
    icon: Building,
    color: "var(--monday-pink)"
  },
  {
    year: "2024",
    title: "IA nativa integrada",
    description: "Lançamento da IA nativa que revoluciona automações e insights de produtividade.",
    icon: Zap,
    color: "var(--monday-yellow)"
  }
];

const teamMembers: TeamMember[] = [
  {
    name: "Maria Santos",
    role: "CEO & Co-fundadora",
    bio: "Ex-PM do Google, apaixonada por criar produtos que realmente fazem diferença na vida das pessoas.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    skills: ["Produto", "Estratégia", "Liderança"]
  },
  {
    name: "João Silva",
    role: "CTO & Co-fundador", 
    bio: "Engenheiro de software com 15+ anos, anteriormente na Microsoft e Spotify. Especialista em sistemas distribuídos.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    skills: ["Arquitetura", "IA/ML", "Escalabilidade"]
  },
  {
    name: "Ana Costa",
    role: "Head of Design",
    bio: "Designer de produto premiada, ex-Figma. Especialista em Design Systems e experiência do usuário.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    skills: ["UX/UI", "Design Systems", "Research"]
  },
  {
    name: "Carlos Oliveira",
    role: "VP de Engenharia",
    bio: "Líder técnico com experiência em Stripe e Slack. Focado em performance e experiência do desenvolvedor.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    skills: ["Backend", "DevOps", "Performance"]
  },
  {
    name: "Sofia Ribeiro",
    role: "Head of Growth",
    bio: "Especialista em crescimento de produto, ex-Notion. Combina dados e intuição para acelerar adoção.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    skills: ["Growth", "Analytics", "Marketing"]
  },
  {
    name: "Pedro Alves",
    role: "Head of Customer Success",
    bio: "Defensor incansável dos clientes, ex-Zendesk. Especialista em onboarding e sucesso do cliente.",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=face",
    skills: ["Customer Success", "Support", "Training"]
  }
];

const values: Value[] = [
  {
    title: "Simplicidade acima de tudo",
    description: "Acreditamos que as melhores soluções são simples. Complexidade é o inimigo da produtividade.",
    icon: Lightbulb,
    color: "var(--monday-yellow)"
  },
  {
    title: "Transparência radical",
    description: "Comunicação aberta e honesta em todos os níveis. Nossos usuários sabem exatamente o que estamos construindo.",
    icon: Eye,
    color: "var(--monday-blue)"
  },
  {
    title: "Foco no cliente",
    description: "Cada decisão é tomada pensando primeiro no impacto para nossos usuários e suas equipes.",
    icon: Heart,
    color: "var(--monday-pink)"
  },
  {
    title: "Inovação contínua",
    description: "Nunca nos contentamos com o status quo. Sempre buscamos formas melhores de resolver problemas.",
    icon: Rocket,
    color: "var(--monday-purple)"
  },
  {
    title: "Qualidade impecável",
    description: "Preferimos fazer menos coisas, mas fazê-las excepcionalmente bem. Qualidade nunca é negociável.",
    icon: Shield,
    color: "var(--monday-green)"
  },
  {
    title: "Diversidade e inclusão",
    description: "Melhores produtos vêm de equipes diversas. Valorizamos diferentes perspectivas e experiências.",
    icon: Users,
    color: "var(--monday-orange)"
  }
];

interface AboutPageProps {
  onJoinTeam: () => void;
}

export function AboutPage({ onJoinTeam }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] px-4 py-2 rounded-full text-sm font-medium mb-8">
                <Heart className="w-4 h-4" />
                <span>Nossa História</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Conheça o
                <br />
                <span className="text-gradient-primary">ProjectFlow</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Nascemos da frustração de usar ferramentas complexas que mais atrapalhavam 
                do que ajudavam. Nossa missão é simples: tornar o trabalho em equipe mais 
                humano, visual e eficiente.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { value: "100K+", label: "Empresas" },
                  { value: "2M+", label: "Usuários" },
                  { value: "50+", label: "Países" },
                  { value: "99.9%", label: "Uptime" }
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

            {/* Right Content - Team Photo */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-[32px] overflow-hidden shadow-soft-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                  alt="Equipe ProjectFlow"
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
                    <span className="text-sm font-medium text-foreground">Em Porto Alegre</span>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-[16px] p-4 shadow-soft"
                >
                  <div className="flex items-center space-x-3">
                    <Coffee className="w-5 h-5 text-[var(--monday-orange)]" />
                    <div>
                      <div className="text-sm font-medium text-foreground">+2000 cafés</div>
                      <div className="text-xs text-muted-foreground">consumidos este mês</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mission & Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full bg-gradient-to-br from-[var(--monday-blue)]/5 to-[var(--monday-purple)]/5 border-none">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-[var(--monday-blue)]/10 rounded-[20px] flex items-center justify-center mb-6">
                    <Target className="w-8 h-8 text-[var(--monday-blue)]" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Nossa Missão</h2>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    Democratizar a gestão de projetos, tornando-a acessível, visual e eficiente 
                    para equipes de todos os tamanhos. Acreditamos que boas ferramentas liberam 
                    o potencial humano para focar no que realmente importa: criar valor.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="h-full bg-gradient-to-br from-[var(--monday-green)]/5 to-[var(--monday-yellow)]/5 border-none">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-[var(--monday-green)]/10 rounded-[20px] flex items-center justify-center mb-6">
                    <Eye className="w-8 h-8 text-[var(--monday-green)]" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Nossa Visão</h2>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    Ser a plataforma de trabalho mais querida do mundo, onde equipes se sentem 
                    empoderadas para alcançar seus objetivos sem complexidade desnecessária. 
                    Queremos redefinir como o trabalho colaborativo acontece.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Nossos <span className="text-gradient-primary">valores</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Estes princípios guiam cada decisão que tomamos e moldam nossa cultura
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const ValueIcon = value.icon;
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
                        style={{ backgroundColor: `${value.color}15` }}
                      >
                        <ValueIcon className="w-6 h-6" style={{ color: value.color }} />
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-3">{value.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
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
              Nossa <span className="text-gradient-primary">jornada</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              De um sonho a uma realidade que impacta milhões de pessoas
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-border" />

            <div className="space-y-12">
              {timelineEvents.map((event, index) => {
                const EventIcon = event.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`relative flex items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                  >
                    {/* Content */}
                    <div className={`flex-1 ${isEven ? 'lg:pr-12' : 'lg:pl-12'}`}>
                      <Card className="hover:shadow-soft-lg transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-center mb-4">
                            <Badge 
                              className="text-sm font-bold"
                              style={{ 
                                backgroundColor: `${event.color}20`,
                                color: event.color 
                              }}
                            >
                              {event.year}
                            </Badge>
                          </div>
                          <h3 className="text-xl font-bold text-foreground mb-3">{event.title}</h3>
                          <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Timeline Dot */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center shadow-soft"
                        style={{ backgroundColor: event.color }}
                      >
                        <EventIcon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Spacer for responsive */}
                    <div className="flex-1 hidden lg:block" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              Nosso <span className="text-gradient-primary">time</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              As pessoas incríveis que tornam a magia do ProjectFlow possível todos os dias
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full hover:shadow-soft-lg transition-all duration-300 overflow-hidden">
                  <CardContent className="p-0">
                    {/* Avatar */}
                    <div className="relative p-6 pb-0">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-soft group-hover:scale-105 transition-transform duration-200">
                        <ImageWithFallback
                          src={member.avatar}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-6 pt-2 text-center">
                      <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                      <p className="text-[var(--monday-blue)] font-medium mb-3">{member.role}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {member.bio}
                      </p>

                      {/* Skills */}
                      <div className="flex flex-wrap justify-center gap-2">
                        {member.skills.map((skill, skillIndex) => (
                          <Badge 
                            key={skillIndex}
                            variant="outline" 
                            className="text-xs"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition & Numbers */}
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
              <span className="text-gradient-primary">Reconhecimento</span> e números
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Prêmios e métricas que refletem nosso compromisso com a excelência
            </p>
          </motion.div>

          {/* Awards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: Award,
                title: "Produto do Ano",
                subtitle: "ProductHunt 2023",
                color: "var(--monday-yellow)"
              },
              {
                icon: Star,
                title: "4.9/5 estrelas",
                subtitle: "10K+ reviews no G2",
                color: "var(--monday-green)"
              },
              {
                icon: TrendingUp,
                title: "Fastest Growing",
                subtitle: "SaaS Awards 2024",
                color: "var(--monday-blue)"
              },
              {
                icon: Users,
                title: "Best Team Tool",
                subtitle: "Remote Work Awards",
                color: "var(--monday-purple)"
              }
            ].map((award, index) => {
              const AwardIcon = award.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center group"
                >
                  <Card className="h-full hover:shadow-soft-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div 
                        className="w-16 h-16 mx-auto mb-4 rounded-[20px] flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                        style={{ backgroundColor: `${award.color}15` }}
                      >
                        <AwardIcon className="w-8 h-8" style={{ color: award.color }} />
                      </div>
                      <h3 className="font-bold text-foreground mb-1">{award.title}</h3>
                      <p className="text-sm text-muted-foreground">{award.subtitle}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Key Numbers */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { number: "100K+", label: "Empresas ativas", icon: Building },
              { number: "2M+", label: "Usuários felizes", icon: Users },
              { number: "50M+", label: "Tarefas criadas", icon: CheckCircle },
              { number: "99.9%", label: "Uptime", icon: Clock },
              { number: "15M+", label: "Horas economizadas", icon: Zap },
              { number: "50+", label: "Países", icon: Globe }
            ].map((stat, index) => {
              const StatIcon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <StatIcon className="w-8 h-8 text-[var(--monday-blue)] mx-auto mb-3" />
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] rounded-full flex items-center justify-center">
                    <Briefcase className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Quer fazer parte da
                    <br />
                    <span className="text-gradient-primary">nossa jornada?</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Estamos sempre procurando pessoas talentosas e apaixonadas para 
                    se juntarem ao nosso time. Venha construir o futuro do trabalho conosco!
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                    <Button 
                      size="lg"
                      onClick={onJoinTeam}
                      className="bg-gradient-to-r from-[var(--monday-blue)] to-[var(--monday-purple)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg rounded-[16px]"
                    >
                      <Briefcase className="w-5 h-5 mr-2" />
                      Junte-se ao time
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>

                  {/* Feature Highlights */}
                  <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-[var(--monday-green)]" />
                      <span>Remote-first</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-[var(--monday-pink)]" />
                      <span>Ambiente incrível</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-[var(--monday-blue)]" />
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