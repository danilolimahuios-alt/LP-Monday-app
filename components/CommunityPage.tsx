"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Users,
  MessageSquare,
  Calendar,
  Trophy,
  Star,
  ArrowRight,
  Plus,
  Eye,
  MessageCircle,
  ThumbsUp,
  Clock,
  Video,
  MapPin,
  Crown,
  Award,
  TrendingUp,
  Zap,
  Heart,
  Share2,
  Bookmark,
  Search,
  Filter,
  MoreHorizontal,
  User,
  CheckCircle,
  Globe,
  Coffee,
  Lightbulb,
  Target,
  Rocket,
  Mic,
  Calendar as CalendarIcon,
  ExternalLink,
  Users2,
  Building,
  Sparkles,
  Flame
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Avatar } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ForumTopic {
  id: string;
  title: string;
  author: {
    name: string;
    avatar: string;
    badge?: string;
  };
  category: string;
  replies: number;
  views: number;
  likes: number;
  lastActivity: string;
  isPinned?: boolean;
  isHot?: boolean;
  excerpt: string;
}

interface CommunityEvent {
  id: string;
  title: string;
  type: 'webinar' | 'workshop' | 'meetup' | 'conference';
  date: string;
  time: string;
  duration: string;
  speaker: {
    name: string;
    title: string;
    avatar: string;
  };
  description: string;
  attendees: number;
  maxAttendees?: number;
  isUpcoming: boolean;
  registrationUrl?: string;
}

interface TopContributor {
  id: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
  stats: {
    posts: number;
    helpfulAnswers: number;
    reputation: number;
  };
  badges: string[];
  joinedDate: string;
}

const forumTopics: ForumTopic[] = [
  {
    id: "automation-best-practices",
    title: "Melhores práticas para automações complexas",
    author: {
      name: "Marina Silva",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      badge: "Expert"
    },
    category: "Automações",
    replies: 23,
    views: 456,
    likes: 12,
    lastActivity: "2 horas atrás",
    isPinned: true,
    excerpt: "Compartilho aqui algumas estratégias que venho usando para criar automações mais eficientes..."
  },
  {
    id: "project-templates-discussion",
    title: "Templates de projeto para startups - qual vocês recomendam?",
    author: {
      name: "Carlos Mendoza",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      badge: "Pro User"
    },
    category: "Templates",
    replies: 18,
    views: 342,
    likes: 8,
    lastActivity: "4 horas atrás",
    isHot: true,
    excerpt: "Estou montando um novo projeto de startup e gostaria de dicas de templates..."
  },
  {
    id: "integration-slack-tips",
    title: "Como integrar ProjectFlow com Slack de forma eficiente",
    author: {
      name: "Ana Beatriz",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    category: "Integrações",
    replies: 15,
    views: 289,
    likes: 6,
    lastActivity: "6 horas atrás",
    excerpt: "Tutorial passo a passo para configurar notificações inteligentes no Slack..."
  },
  {
    id: "team-collaboration-remote",
    title: "Gestão de equipes remotas: dicas e truques",
    author: {
      name: "Roberto Lima",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      badge: "Moderator"
    },
    category: "Gestão",
    replies: 31,
    views: 578,
    likes: 19,
    lastActivity: "8 horas atrás",
    excerpt: "Após 3 anos gerenciando equipes 100% remotas, compartilho o que aprendi..."
  },
  {
    id: "mobile-app-feedback",
    title: "Feedback sobre o novo app mobile - impressões iniciais",
    author: {
      name: "Julia Santos",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    category: "Mobile",
    replies: 9,
    views: 156,
    likes: 4,
    lastActivity: "12 horas atrás",
    excerpt: "Testei o app mobile por uma semana e aqui estão minhas principais observações..."
  },
  {
    id: "dashboard-customization",
    title: "Como personalizar dashboards para diferentes stakeholders",
    author: {
      name: "Fernando Costa",
      avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face",
      badge: "Enterprise"
    },
    category: "Dashboards",
    replies: 12,
    views: 234,
    likes: 7,
    lastActivity: "1 dia atrás",
    excerpt: "Estratégias para criar dashboards que realmente engajam diferentes tipos de usuários..."
  }
];

const upcomingEvents: CommunityEvent[] = [
  {
    id: "advanced-automation-webinar",
    title: "Automações Avançadas: Da Teoria à Prática",
    type: "webinar",
    date: "2024-02-15",
    time: "14:00",
    duration: "60 min",
    speaker: {
      name: "Dr. Patricia Oliveira",
      title: "Head of Product",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face"
    },
    description: "Aprenda a criar automações complexas que podem economizar horas do seu tempo semanal.",
    attendees: 234,
    maxAttendees: 500,
    isUpcoming: true,
    registrationUrl: "#"
  },
  {
    id: "project-management-workshop",
    title: "Workshop: Gestão de Projetos para Pequenas Empresas",
    type: "workshop",
    date: "2024-02-18",
    time: "10:00",
    duration: "2h 30min",
    speaker: {
      name: "Lucas Ferreira",
      title: "Senior Project Manager",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    description: "Workshop hands-on sobre metodologias ágeis aplicadas em pequenas empresas.",
    attendees: 89,
    maxAttendees: 100,
    isUpcoming: true,
    registrationUrl: "#"
  },
  {
    id: "community-meetup-sp",
    title: "Community Meetup São Paulo",
    type: "meetup",
    date: "2024-02-22",
    time: "19:00",
    duration: "3 horas",
    speaker: {
      name: "Comunidade SP",
      title: "Networking Event",
      avatar: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=150&h=150&fit=crop&crop=face"
    },
    description: "Encontro presencial para networking e troca de experiências entre usuários.",
    attendees: 67,
    maxAttendees: 80,
    isUpcoming: true,
    registrationUrl: "#"
  },
  {
    id: "ai-integration-webinar",
    title: "IA no ProjectFlow: Futuro da Produtividade",
    type: "webinar",
    date: "2024-02-25",
    time: "16:00",
    duration: "45 min",
    speaker: {
      name: "André Silva",
      title: "AI Product Lead",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    description: "Descubra como a inteligência artificial está revolucionando a gestão de projetos.",
    attendees: 312,
    maxAttendees: 1000,
    isUpcoming: true,
    registrationUrl: "#"
  }
];

const topContributors: TopContributor[] = [
  {
    id: "marina-silva",
    name: "Marina Silva",
    title: "Senior Product Manager",
    company: "TechCorp",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    stats: {
      posts: 147,
      helpfulAnswers: 89,
      reputation: 2340
    },
    badges: ["Expert", "Helpful", "Top Contributor"],
    joinedDate: "Janeiro 2023"
  },
  {
    id: "carlos-mendoza",
    name: "Carlos Mendoza",
    title: "CTO",
    company: "StartupX",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    stats: {
      posts: 98,
      helpfulAnswers: 67,
      reputation: 1890
    },
    badges: ["Pro User", "Automation Expert"],
    joinedDate: "Março 2023"
  },
  {
    id: "ana-beatriz",
    name: "Ana Beatriz",
    title: "Operations Lead",
    company: "ScaleUp",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    stats: {
      posts: 76,
      helpfulAnswers: 52,
      reputation: 1560
    },
    badges: ["Integration Master", "Community Star"],
    joinedDate: "Maio 2023"
  }
];

interface CommunityPageProps {
  onCreateTopic: () => void;
  onJoinEvent: (eventId: string) => void;
}

export function CommunityPage({ onCreateTopic, onJoinEvent }: CommunityPageProps) {
  const [selectedTab, setSelectedTab] = useState("forum");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "Automações", "Templates", "Integrações", "Gestão", "Mobile", "Dashboards"];

  const filteredTopics = forumTopics.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || topic.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getEventIcon = (type: CommunityEvent['type']) => {
    switch (type) {
      case 'webinar': return Video;
      case 'workshop': return Coffee;
      case 'meetup': return Users;
      case 'conference': return Mic;
      default: return Calendar;
    }
  };

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Expert': return 'bg-[var(--monday-purple)]/10 text-[var(--monday-purple)]';
      case 'Pro User': return 'bg-[var(--monday-blue)]/10 text-[var(--monday-blue)]';
      case 'Moderator': return 'bg-[var(--monday-green)]/10 text-[var(--monday-green)]';
      case 'Enterprise': return 'bg-[var(--monday-orange)]/10 text-[var(--monday-orange)]';
      default: return 'bg-[var(--monday-yellow)]/10 text-[var(--monday-yellow)]';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 bg-[var(--monday-purple)]/10 text-[var(--monday-purple)] px-4 py-2 rounded-full text-sm font-medium mb-8">
                <Users className="w-4 h-4" />
                <span>Comunidade</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Junte-se à nossa
                <br />
                <span className="text-gradient-primary">comunidade</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Conecte-se com milhares de usuários, compartilhe experiências, aprenda 
                com experts e construa projetos incríveis juntos.
              </p>

              {/* Community Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { value: "15K+", label: "Membros ativos", icon: Users },
                  { value: "2.3K", label: "Discussões", icon: MessageSquare },
                  { value: "150+", label: "Eventos", icon: Calendar },
                  { value: "95%", label: "Satisfação", icon: Star }
                ].map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-[16px] shadow-soft"
                    >
                      <StatIcon className="w-6 h-6 mx-auto mb-2 text-[var(--monday-blue)]" />
                      <div className="text-lg font-bold text-foreground">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </div>

              <Button 
                size="lg"
                onClick={onCreateTopic}
                className="bg-gradient-to-r from-[var(--monday-purple)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg rounded-[16px]"
              >
                <Plus className="w-5 h-5 mr-2" />
                Criar tópico
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>

            {/* Right Content - Community Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-[32px] overflow-hidden shadow-soft-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&h=400&fit=crop"
                  alt="Comunidade colaborando"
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
                    <span className="text-sm font-medium text-foreground">15K+ membros online</span>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-[16px] p-4 shadow-soft"
                >
                  <div className="flex items-center space-x-3">
                    <MessageSquare className="w-5 h-5 text-[var(--monday-blue)]" />
                    <div>
                      <div className="text-sm font-medium text-foreground">450 novas discussões</div>
                      <div className="text-xs text-muted-foreground">esta semana</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-12">
              <TabsTrigger value="forum" className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4" />
                <span>Fórum</span>
              </TabsTrigger>
              <TabsTrigger value="events" className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Eventos</span>
              </TabsTrigger>
              <TabsTrigger value="contributors" className="flex items-center space-x-2">
                <Trophy className="w-4 h-4" />
                <span>Top Colaboradores</span>
              </TabsTrigger>
            </TabsList>

            {/* Forum Tab */}
            <TabsContent value="forum" className="space-y-8">
              {/* Search and Filter */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar discussões..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <div className="flex flex-wrap gap-2">
                    {categories.map(category => (
                      <Button
                        key={category}
                        variant={selectedCategory === category ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCategory(category)}
                        className="rounded-[12px]"
                      >
                        {category === "all" ? "Todas" : category}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Create Topic Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <Card className="bg-gradient-to-r from-[var(--monday-purple)]/5 via-[var(--monday-blue)]/5 to-[var(--monday-green)]/5 border-border rounded-[24px]">
                  <CardContent className="p-6 flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2">
                        Tem uma dúvida ou quer compartilhar algo?
                      </h3>
                      <p className="text-muted-foreground">
                        Nossa comunidade está aqui para ajudar e aprender juntos.
                      </p>
                    </div>
                    <Button 
                      onClick={onCreateTopic}
                      className="bg-[var(--monday-purple)] text-white hover:bg-[var(--monday-purple)]/90"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Criar tópico
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Forum Topics */}
              <div className="space-y-4">
                {filteredTopics.map((topic, index) => (
                  <motion.div
                    key={topic.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <Card className="hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              {topic.isPinned && (
                                <Badge className="bg-[var(--monday-yellow)]/10 text-[var(--monday-yellow)] text-xs">
                                  Fixado
                                </Badge>
                              )}
                              {topic.isHot && (
                                <Badge className="bg-[var(--monday-orange)]/10 text-[var(--monday-orange)] text-xs flex items-center space-x-1">
                                  <Flame className="w-3 h-3" />
                                  <span>Popular</span>
                                </Badge>
                              )}
                              <Badge variant="outline" className="text-xs">{topic.category}</Badge>
                            </div>
                            
                            <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-[var(--monday-blue)] transition-colors duration-200">
                              {topic.title}
                            </h3>
                            
                            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                              {topic.excerpt}
                            </p>
                          </div>
                          
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-2">
                              <Avatar className="w-6 h-6">
                                <ImageWithFallback
                                  src={topic.author.avatar}
                                  alt={topic.author.name}
                                  className="w-full h-full object-cover"
                                />
                              </Avatar>
                              <span>{topic.author.name}</span>
                              {topic.author.badge && (
                                <Badge className={`text-xs ${getBadgeColor(topic.author.badge)}`}>
                                  {topic.author.badge}
                                </Badge>
                              )}
                            </div>
                            
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <MessageCircle className="w-4 h-4" />
                                <span>{topic.replies}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Eye className="w-4 h-4" />
                                <span>{topic.views}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <ThumbsUp className="w-4 h-4" />
                                <span>{topic.likes}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{topic.lastActivity}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Events Tab */}
            <TabsContent value="events" className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                  Próximos <span className="text-gradient-primary">eventos</span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Participe de webinars, workshops e meetups para expandir seus conhecimentos
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {upcomingEvents.map((event, index) => {
                  const EventIcon = getEventIcon(event.type);
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="group"
                    >
                      <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <Badge className="bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] capitalize">
                              {event.type}
                            </Badge>
                            <EventIcon className="w-5 h-5 text-[var(--monday-purple)]" />
                          </div>
                          
                          <h3 className="text-lg font-bold text-foreground mb-3 leading-tight">
                            {event.title}
                          </h3>
                          
                          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                            {event.description}
                          </p>
                          
                          <div className="space-y-3 mb-6">
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <CalendarIcon className="w-4 h-4" />
                              <span>{new Date(event.date).toLocaleDateString('pt-BR', { 
                                weekday: 'long', 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}</span>
                            </div>
                            
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <Clock className="w-4 h-4" />
                              <span>{event.time} • {event.duration}</span>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <Avatar className="w-8 h-8">
                                <ImageWithFallback
                                  src={event.speaker.avatar}
                                  alt={event.speaker.name}
                                  className="w-full h-full object-cover"
                                />
                              </Avatar>
                              <div>
                                <div className="text-sm font-medium text-foreground">{event.speaker.name}</div>
                                <div className="text-xs text-muted-foreground">{event.speaker.title}</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <Users className="w-4 h-4" />
                              <span>{event.attendees} inscritos</span>
                              {event.maxAttendees && (
                                <span>• {event.maxAttendees - event.attendees} vagas</span>
                              )}
                            </div>
                            
                            <Button 
                              size="sm"
                              onClick={() => onJoinEvent(event.id)}
                              className="bg-[var(--monday-green)] text-white hover:bg-[var(--monday-green)]/90"
                            >
                              Inscrever-se
                              <ExternalLink className="w-4 h-4 ml-2" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>

            {/* Top Contributors Tab */}
            <TabsContent value="contributors" className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                  Top <span className="text-gradient-primary">colaboradores</span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Conheça os membros mais ativos e prestativose da nossa comunidade
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {topContributors.map((contributor, index) => (
                  <motion.div
                    key={contributor.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="group"
                  >
                    <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 text-center relative overflow-hidden">
                      {index === 0 && (
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--monday-yellow)] to-[var(--monday-orange)]" />
                      )}
                      
                      <CardContent className="p-8">
                        {index === 0 && (
                          <div className="absolute top-4 right-4">
                            <Crown className="w-6 h-6 text-[var(--monday-yellow)]" />
                          </div>
                        )}
                        
                        <Avatar className="w-20 h-20 mx-auto mb-4">
                          <ImageWithFallback
                            src={contributor.avatar}
                            alt={contributor.name}
                            className="w-full h-full object-cover"
                          />
                        </Avatar>
                        
                        <h3 className="text-lg font-bold text-foreground mb-1">{contributor.name}</h3>
                        <p className="text-sm text-muted-foreground mb-1">{contributor.title}</p>
                        <p className="text-xs text-muted-foreground mb-4">{contributor.company}</p>
                        
                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                          {contributor.badges.map((badge, badgeIndex) => (
                            <Badge key={badgeIndex} className={`text-xs ${getBadgeColor(badge)}`}>
                              {badge}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center">
                            <div className="text-lg font-bold text-foreground">{contributor.stats.posts}</div>
                            <div className="text-xs text-muted-foreground">Posts</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-foreground">{contributor.stats.helpfulAnswers}</div>
                            <div className="text-xs text-muted-foreground">Respostas úteis</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-foreground">{contributor.stats.reputation}</div>
                            <div className="text-xs text-muted-foreground">Reputação</div>
                          </div>
                        </div>
                        
                        <div className="text-xs text-muted-foreground">
                          Membro desde {contributor.joinedDate}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Call to Action */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-center mt-16"
              >
                <Card className="bg-gradient-to-r from-[var(--monday-purple)]/5 via-[var(--monday-blue)]/5 to-[var(--monday-green)]/5 border-border rounded-[32px] shadow-soft-lg overflow-hidden">
                  <CardContent className="p-12 text-center relative">
                    <div className="absolute inset-0 opacity-5">
                      <div className="grid grid-cols-12 grid-rows-8 w-full h-full">
                        {[...Array(96)].map((_, i) => (
                          <div key={i} className="border border-[var(--monday-purple)]" />
                        ))}
                      </div>
                    </div>

                    <div className="relative">
                      <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
                        <Sparkles className="w-10 h-10 text-white" />
                      </div>

                      <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                        Quer se tornar um
                        <br />
                        <span className="text-gradient-primary">top colaborador?</span>
                      </h2>
                      
                      <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                        Participe ativamente da comunidade, ajude outros usuários e 
                        compartilhe seus conhecimentos para ganhar reconhecimento.
                      </p>

                      <Button 
                        size="lg"
                        onClick={onCreateTopic}
                        className="bg-gradient-to-r from-[var(--monday-purple)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg rounded-[16px]"
                      >
                        <Plus className="w-5 h-5 mr-2" />
                        Começar a contribuir
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}