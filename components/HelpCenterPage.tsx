"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Search,
  HelpCircle,
  BookOpen,
  Users,
  CreditCard,
  Shield,
  Clock,
  Star,
  ArrowRight,
  MessageCircle,
  Mail,
  Phone,
  FileText,
  PlayCircle,
  Zap,
  Settings,
  TrendingUp,
  Eye,
  ThumbsUp,
  ExternalLink,
  Download,
  Video,
  Headphones,
  MessageSquare,
  CheckCircle,
  Lightbulb,
  Target,
  Rocket,
  Database,
  Lock,
  DollarSign,
  UserPlus,
  Calendar,
  Folder,
  BarChart3,
  Bell
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface ArticleCategory {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  articleCount: number;
  articles: Article[];
}

interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: number;
  views: number;
  rating: number;
  isPopular?: boolean;
  type: 'article' | 'video' | 'guide';
}

interface ContactOption {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  action: string;
}

const categories: ArticleCategory[] = [
  {
    id: "getting-started",
    title: "Começando",
    description: "Primeiros passos no ProjectFlow",
    icon: Rocket,
    color: "var(--monday-green)",
    articleCount: 12,
    articles: [
      {
        id: "setup-account",
        title: "Como configurar sua conta",
        excerpt: "Guia completo para criar e configurar sua conta ProjectFlow",
        category: "Começando",
        readTime: 5,
        views: 15420,
        rating: 4.8,
        type: 'guide'
      },
      {
        id: "first-project",
        title: "Criando seu primeiro projeto",
        excerpt: "Aprenda a criar e configurar seu primeiro projeto",
        category: "Começando",
        readTime: 8,
        views: 12350,
        rating: 4.9,
        type: 'video'
      }
    ]
  },
  {
    id: "projects",
    title: "Projetos",
    description: "Gerenciamento e configuração de projetos",
    icon: Folder,
    color: "var(--monday-blue)",
    articleCount: 18,
    articles: [
      {
        id: "project-templates",
        title: "Usando templates de projeto",
        excerpt: "Como usar e personalizar templates para acelerar seu trabalho",
        category: "Projetos",
        readTime: 6,
        views: 9840,
        rating: 4.7,
        type: 'article'
      },
      {
        id: "project-permissions",
        title: "Configurando permissões de projeto",
        excerpt: "Controle quem pode ver e editar seus projetos",
        category: "Projetos",
        readTime: 7,
        views: 8760,
        rating: 4.6,
        type: 'guide'
      }
    ]
  },
  {
    id: "teams",
    title: "Equipes",
    description: "Colaboração e gestão de equipes",
    icon: Users,
    color: "var(--monday-purple)",
    articleCount: 15,
    articles: [
      {
        id: "invite-team",
        title: "Convidando membros para equipe",
        excerpt: "Como adicionar e gerenciar membros da sua equipe",
        category: "Equipes",
        readTime: 4,
        views: 11200,
        rating: 4.8,
        type: 'article'
      },
      {
        id: "team-roles",
        title: "Entendendo papéis de equipe",
        excerpt: "Diferenças entre Admin, Membro e Visualizador",
        category: "Equipes",
        readTime: 5,
        views: 7890,
        rating: 4.5,
        type: 'guide'
      }
    ]
  },
  {
    id: "billing",
    title: "Cobrança",
    description: "Planos, pagamentos e faturas",
    icon: CreditCard,
    color: "var(--monday-yellow)",
    articleCount: 10,
    articles: [
      {
        id: "upgrade-plan",
        title: "Como fazer upgrade do seu plano",
        excerpt: "Passo a passo para atualizar seu plano de assinatura",
        category: "Cobrança",
        readTime: 3,
        views: 6540,
        rating: 4.7,
        type: 'article'
      },
      {
        id: "billing-cycle",
        title: "Entendendo seu ciclo de cobrança",
        excerpt: "Como funciona a cobrança mensal e anual",
        category: "Cobrança",
        readTime: 4,
        views: 5230,
        rating: 4.4,
        type: 'guide'
      }
    ]
  },
  {
    id: "security",
    title: "Segurança",
    description: "Proteção de dados e conformidade",
    icon: Shield,
    color: "var(--monday-orange)",
    articleCount: 8,
    articles: [
      {
        id: "two-factor",
        title: "Configurando autenticação de dois fatores",
        excerpt: "Adicione uma camada extra de segurança à sua conta",
        category: "Segurança",
        readTime: 6,
        views: 4120,
        rating: 4.9,
        type: 'guide'
      },
      {
        id: "data-protection",
        title: "Como seus dados são protegidos",
        excerpt: "Nossos padrões de segurança e conformidade",
        category: "Segurança",
        readTime: 8,
        views: 3890,
        rating: 4.6,
        type: 'article'
      }
    ]
  }
];

const popularArticles: Article[] = [
  {
    id: "keyboard-shortcuts",
    title: "Atalhos de teclado essenciais",
    excerpt: "Liste completa de atalhos para trabalhar mais rapidamente",
    category: "Produtividade",
    readTime: 4,
    views: 23450,
    rating: 4.9,
    isPopular: true,
    type: 'article'
  },
  {
    id: "automation-guide",
    title: "Automatizando fluxos de trabalho",
    excerpt: "Como criar automações que economizam tempo",
    category: "Automações",
    readTime: 12,
    views: 18760,
    rating: 4.8,
    isPopular: true,
    type: 'video'
  },
  {
    id: "import-data",
    title: "Importando dados de outras ferramentas",
    excerpt: "Migre seus dados do Trello, Asana, Jira e outras plataformas",
    category: "Integração",
    readTime: 8,
    views: 16320,
    rating: 4.7,
    isPopular: true,
    type: 'guide'
  },
  {
    id: "mobile-app",
    title: "Usando o app mobile",
    excerpt: "Guia completo do aplicativo móvel ProjectFlow",
    category: "Mobile",
    readTime: 6,
    views: 14580,
    rating: 4.6,
    isPopular: true,
    type: 'article'
  },
  {
    id: "reporting-dashboard",
    title: "Criando dashboards personalizados",
    excerpt: "Como montar relatórios visuais para sua equipe",
    category: "Relatórios",
    readTime: 10,
    views: 12930,
    rating: 4.8,
    isPopular: true,
    type: 'guide'
  }
];

const contactOptions: ContactOption[] = [
  {
    title: "Chat ao vivo",
    description: "Fale conosco agora mesmo",
    icon: MessageCircle,
    color: "var(--monday-green)",
    action: "chat"
  },
  {
    title: "Email de suporte",
    description: "suporte@projectflow.com",
    icon: Mail,
    color: "var(--monday-blue)",
    action: "email"
  },
  {
    title: "Central de treinamentos",
    description: "Webinars e cursos gratuitos",
    icon: Video,
    color: "var(--monday-purple)",
    action: "training"
  }
];

interface HelpCenterPageProps {
  onContactSupport: () => void;
}

export function HelpCenterPage({ onContactSupport }: HelpCenterPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: ""
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
    // TODO: Implement search functionality
  };

  const handleInputChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", contactForm);
    onContactSupport();
  };

  const getArticleIcon = (type: Article['type']) => {
    switch (type) {
      case 'video': return Video;
      case 'guide': return BookOpen;
      default: return FileText;
    }
  };

  const filteredCategories = selectedCategory === "all" 
    ? categories 
    : categories.filter(cat => cat.id === selectedCategory);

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
              <HelpCircle className="w-4 h-4" />
              <span>Central de Ajuda</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Como podemos
              <br />
              <span className="text-gradient-primary">ajudar você?</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Encontre respostas rápidas, guias detalhados e tutoriais para aproveitar ao máximo o ProjectFlow
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Pesquise por artigos, guias ou tutoriais..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg rounded-[16px] border-border bg-background/80 backdrop-blur-sm shadow-soft"
                />
                <Button 
                  type="submit"
                  size="sm"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[var(--monday-blue)] text-white hover:bg-[var(--monday-blue)]/90 rounded-[12px]"
                >
                  Buscar
                </Button>
              </div>
            </form>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center justify-center space-x-8 mt-12 text-sm text-muted-foreground"
          >
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4 text-[var(--monday-green)]" />
              <span>63 artigos</span>
            </div>
            <div className="flex items-center space-x-2">
              <Video className="w-4 h-4 text-[var(--monday-blue)]" />
              <span>25 vídeos</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-[var(--monday-purple)]" />
              <span>Resposta em 2h</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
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
              Explore por <span className="text-gradient-primary">categoria</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Encontre rapidamente o que você precisa navegando pelas nossas categorias organizadas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {categories.map((category, index) => {
              const CategoryIcon = category.icon;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1 relative overflow-hidden">
                    <div 
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{ backgroundColor: category.color }}
                    />
                    <CardContent className="p-6 text-center">
                      <div 
                        className="w-16 h-16 mx-auto mb-4 rounded-[20px] flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                        style={{ backgroundColor: `${category.color}15` }}
                      >
                        <CategoryIcon className="w-8 h-8" style={{ color: category.color }} />
                      </div>
                      
                      <h3 className="font-bold text-foreground mb-2">{category.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {category.description}
                      </p>
                      
                      <Badge 
                        variant="outline" 
                        className="text-xs"
                        style={{ borderColor: category.color, color: category.color }}
                      >
                        {category.articleCount} artigos
                      </Badge>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Articles */}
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
              Artigos <span className="text-gradient-primary">populares</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Os artigos mais acessados e bem avaliados pela nossa comunidade
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {popularArticles.map((article, index) => {
              const ArticleIcon = getArticleIcon(article.type);
              return (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group cursor-pointer"
                >
                  <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-blue)]/10 flex items-center justify-center">
                            <ArticleIcon className="w-5 h-5 text-[var(--monday-blue)]" />
                          </div>
                          <div>
                            <Badge className="bg-[var(--monday-orange)]/10 text-[var(--monday-orange)] text-xs">
                              Popular
                            </Badge>
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      </div>
                      
                      <h3 className="font-bold text-foreground mb-3 leading-tight group-hover:text-[var(--monday-blue)] transition-colors duration-200">
                        {article.title}
                      </h3>
                      
                      <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                        {article.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{article.readTime} min</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Eye className="w-3 h-3" />
                            <span>{article.views.toLocaleString()} visualizações</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <Star className="w-3 h-3 text-[var(--monday-yellow)] fill-current" />
                          <span>{article.rating}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Button 
              variant="outline" 
              size="lg"
              className="border-[var(--monday-blue)] text-[var(--monday-blue)] hover:bg-[var(--monday-blue)] hover:text-white"
            >
              Ver todos os artigos
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Contact Support */}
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
              Precisa de <span className="text-gradient-primary">ajuda personalizada?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Nossa equipe de suporte está pronta para ajudar você com qualquer dúvida ou problema
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Contact Options */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-foreground mb-8">Fale conosco</h3>
              
              <div className="space-y-6">
                {contactOptions.map((option, index) => {
                  const OptionIcon = option.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="group"
                    >
                      <Card className="hover:shadow-soft transition-all duration-300 cursor-pointer group-hover:-translate-y-1">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4">
                            <div 
                              className="w-12 h-12 rounded-[16px] flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                              style={{ backgroundColor: `${option.color}15` }}
                            >
                              <OptionIcon className="w-6 h-6" style={{ color: option.color }} />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-foreground mb-1">{option.title}</h4>
                              <p className="text-sm text-muted-foreground">{option.description}</p>
                            </div>
                            <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>

              {/* Response Time */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8 p-6 bg-[var(--monday-green)]/5 rounded-[20px] border border-[var(--monday-green)]/20"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <CheckCircle className="w-5 h-5 text-[var(--monday-green)]" />
                  <span className="font-semibold text-foreground">Tempo de resposta garantido</span>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Chat ao vivo: Imediato durante horário comercial</li>
                  <li>• Email: Até 2 horas em dias úteis</li>
                  <li>• Casos críticos: Até 30 minutos</li>
                </ul>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="shadow-soft-lg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Envie uma mensagem</h3>
                  
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nome *</Label>
                        <Input
                          id="name"
                          type="text"
                          value={contactForm.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Seu nome"
                          required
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
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="category">Categoria</Label>
                      <Select 
                        value={contactForm.category} 
                        onValueChange={(value) => handleInputChange("category", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione uma categoria" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technical">Problema técnico</SelectItem>
                          <SelectItem value="billing">Questões de cobrança</SelectItem>
                          <SelectItem value="feature">Solicitação de recurso</SelectItem>
                          <SelectItem value="general">Dúvida geral</SelectItem>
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
                        placeholder="Resumo do seu problema ou pergunta"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Mensagem *</Label>
                      <Textarea
                        id="message"
                        value={contactForm.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        placeholder="Descreva detalhadamente sua dúvida ou problema..."
                        rows={5}
                        required
                      />
                    </div>

                    <Button 
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-[var(--monday-blue)] to-[var(--monday-purple)] text-white hover:opacity-90 transition-opacity duration-200"
                    >
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Enviar mensagem
                    </Button>
                    
                    <p className="text-center text-sm text-muted-foreground">
                      Responderemos em até 2 horas durante o horário comercial
                    </p>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}