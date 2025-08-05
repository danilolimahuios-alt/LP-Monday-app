"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Newspaper,
  Calendar,
  Download,
  Image,
  FileText,
  Mail,
  Phone,
  ArrowRight,
  ExternalLink,
  Award,
  TrendingUp,
  Users,
  Globe,
  Briefcase,
  Building,
  Camera,
  Video,
  Package,
  Archive,
  Clock,
  Eye,
  Share2,
  MessageSquare,
  CheckCircle,
  Star,
  Target
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PressRelease {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  content: string;
  featured?: boolean;
  imageUrl?: string;
  downloadUrl: string;
}

interface MediaAsset {
  id: string;
  title: string;
  type: 'logo' | 'photo' | 'document' | 'video';
  description: string;
  downloadUrl: string;
  previewUrl?: string;
  fileSize: string;
  format: string;
}

interface CompanyFact {
  label: string;
  value: string;
  icon: React.ElementType;
  color: string;
}

const pressReleases: PressRelease[] = [
  {
    id: "series-a-funding",
    title: "ProjectFlow anuncia rodada Série A de R$ 75 milhões liderada pela Sequoia Capital",
    date: "2024-01-15",
    category: "Investimento",
    summary: "A startup brasileira de gestão de projetos recebe aporte para expandir internacionalmente e acelerar desenvolvimento de IA.",
    content: "São Paulo, 15 de janeiro de 2024 - A ProjectFlow, plataforma líder em gestão visual de projetos, anunciou hoje uma rodada de investimento Série A de R$ 75 milhões...",
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=300&fit=crop",
    downloadUrl: "/press/series-a-announcement.pdf"
  },
  {
    id: "ai-automation-launch",
    title: "ProjectFlow lança IA nativa que automatiza 90% das tarefas repetitivas",
    date: "2024-01-08",
    category: "Produto",
    summary: "Nova funcionalidade de inteligência artificial promete revolucionar produtividade de equipes com automações inteligentes.",
    content: "A funcionalidade ProjectFlow AI utiliza machine learning avançado para identificar padrões...",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=300&fit=crop",
    downloadUrl: "/press/ai-automation-launch.pdf"
  },
  {
    id: "100k-companies-milestone",
    title: "ProjectFlow atinge marco de 100 mil empresas usuárias em todo o mundo",
    date: "2023-12-20",
    category: "Milestone",
    summary: "Plataforma cresce 400% em 12 meses e estabelece presença em mais de 50 países.",
    content: "O crescimento acelerado reflete a demanda crescente por ferramentas de colaboração visual...",
    imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=300&fit=crop",
    downloadUrl: "/press/100k-milestone.pdf"
  },
  {
    id: "award-best-startup",
    title: "ProjectFlow vence prêmio 'Melhor Startup B2B' no SaaS Awards 2023",
    date: "2023-11-30",
    category: "Reconhecimento",
    summary: "Empresa brasileira se destaca entre mais de 1000 candidatos internacionais na principal premiação de SaaS.",
    content: "O prêmio reconhece a inovação e impacto da ProjectFlow no mercado de software empresarial...",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=300&fit=crop",
    downloadUrl: "/press/saas-awards-2023.pdf"
  },
  {
    id: "partnership-microsoft",
    title: "ProjectFlow anuncia parceria estratégica com Microsoft para integração nativa",
    date: "2023-11-15",
    category: "Parceria",
    summary: "Integração profunda com Microsoft 365 promete facilitar adoção em grandes empresas.",
    content: "A parceria permitirá sincronização automática entre ProjectFlow e ferramentas Microsoft...",
    imageUrl: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=600&h=300&fit=crop",
    downloadUrl: "/press/microsoft-partnership.pdf"
  },
  {
    id: "remote-work-study",
    title: "Estudo da ProjectFlow revela que equipes visuais são 87% mais produtivas",
    date: "2023-10-25",
    category: "Pesquisa",
    summary: "Relatório analisa dados de 50 mil equipes e mostra impacto de ferramentas visuais na produtividade.",
    content: "O estudo 'O Futuro do Trabalho Visual' analisou dados de produtividade de mais de 50 mil equipes...",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop",
    downloadUrl: "/press/remote-work-study-2023.pdf"
  }
];

const mediaAssets: MediaAsset[] = [
  {
    id: "logo-primary",
    title: "Logo Principal",
    type: "logo",
    description: "Logotipo oficial da ProjectFlow em alta resolução",
    downloadUrl: "/press/assets/projectflow-logo-primary.zip",
    previewUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=100&fit=crop",
    fileSize: "2.4 MB",
    format: "PNG, SVG, PDF"
  },
  {
    id: "logo-variations",
    title: "Variações do Logo",
    type: "logo",
    description: "Versões horizontal, vertical, monocromática e colorida",
    downloadUrl: "/press/assets/projectflow-logo-variations.zip",
    previewUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=100&fit=crop",
    fileSize: "5.1 MB",
    format: "PNG, SVG, PDF"
  },
  {
    id: "team-photos",
    title: "Fotos da Equipe",
    type: "photo",
    description: "Fotos oficiais dos fundadores e liderança",
    downloadUrl: "/press/assets/projectflow-team-photos.zip",
    previewUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=100&fit=crop",
    fileSize: "12.8 MB",
    format: "JPG, PNG"
  },
  {
    id: "product-screenshots",
    title: "Screenshots do Produto",
    type: "photo",
    description: "Capturas de tela da interface e principais funcionalidades",
    downloadUrl: "/press/assets/projectflow-screenshots.zip",
    previewUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=100&fit=crop",
    fileSize: "8.3 MB",
    format: "PNG, JPG"
  },
  {
    id: "company-factsheet",
    title: "Fact Sheet",
    type: "document",
    description: "Informações essenciais sobre a empresa e produto",
    downloadUrl: "/press/assets/projectflow-factsheet.pdf",
    fileSize: "1.2 MB",
    format: "PDF"
  },
  {
    id: "demo-video",
    title: "Vídeo Demo do Produto",
    type: "video",
    description: "Demonstração de 2 minutos das principais funcionalidades",
    downloadUrl: "/press/assets/projectflow-demo.mp4",
    previewUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=100&fit=crop",
    fileSize: "45.6 MB",
    format: "MP4, MOV"
  }
];

const companyFacts: CompanyFact[] = [
  {
    label: "Fundação",
    value: "2019",
    icon: Calendar,
    color: "var(--monday-blue)"
  },
  {
    label: "Sede",
    value: "Porto Alegre, Brasil",
    icon: Building,
    color: "var(--monday-green)"
  },
  {
    label: "Funcionários",
    value: "150+",
    icon: Users,
    color: "var(--monday-purple)"
  },
  {
    label: "Empresas clientes",
    value: "100K+",
    icon: Target,
    color: "var(--monday-orange)"
  },
  {
    label: "Países atendidos",
    value: "50+",
    icon: Globe,
    color: "var(--monday-pink)"
  },
  {
    label: "Investimento total",
    value: "R$ 75M",
    icon: TrendingUp,
    color: "var(--monday-yellow)"
  }
];

interface PressPageProps {
  onContact: () => void;
}

export function PressPage({ onContact }: PressPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [...new Set(pressReleases.map(release => release.category))];
  
  const filteredReleases = pressReleases.filter(release => 
    selectedCategory === "all" || release.category === selectedCategory
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getAssetIcon = (type: MediaAsset['type']) => {
    switch (type) {
      case 'logo': return Image;
      case 'photo': return Camera;
      case 'document': return FileText;
      case 'video': return Video;
      default: return Package;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Newspaper className="w-4 h-4" />
              <span>Imprensa</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Sala de
              <br />
              <span className="text-gradient-primary">Imprensa</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
              Recursos para jornalistas, analistas e parceiros de mídia. Encontre as últimas novidades,
              materiais de imprensa e informações sobre a ProjectFlow.
            </p>
          </motion.div>

          {/* Quick Contact */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8"
          >
            <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-[16px] px-6 py-3 shadow-soft">
              <Mail className="w-5 h-5 text-[var(--monday-blue)]" />
              <div className="text-left">
                <div className="text-sm text-muted-foreground">Contato para Imprensa</div>
                <div className="font-medium text-foreground">imprensa@projectflow.com</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-[16px] px-6 py-3 shadow-soft">
              <Phone className="w-5 h-5 text-[var(--monday-green)]" />
              <div className="text-left">
                <div className="text-sm text-muted-foreground">Telefone</div>
                <div className="font-medium text-foreground">+55 (51) 3333-4444</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Facts */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Informações <span className="text-gradient-primary">essenciais</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Dados-chave sobre a ProjectFlow para suas matérias
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {companyFacts.map((fact, index) => {
              const FactIcon = fact.icon;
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
                    style={{ backgroundColor: `${fact.color}15` }}
                  >
                    <FactIcon className="w-8 h-8" style={{ color: fact.color }} />
                  </div>
                  <div className="text-lg font-bold text-foreground mb-1">{fact.value}</div>
                  <div className="text-sm text-muted-foreground">{fact.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Press Releases */}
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
              Releases <span className="text-gradient-primary">recentes</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Últimas novidades e anúncios oficiais da ProjectFlow
            </p>
          </motion.div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("all")}
              className="rounded-[12px]"
            >
              Todos
            </Button>
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="rounded-[12px]"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Featured Release */}
          {filteredReleases.find(release => release.featured) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              {(() => {
                const featured = filteredReleases.find(release => release.featured)!;
                return (
                  <Card className="overflow-hidden shadow-soft-lg">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      <div className="relative h-64 lg:h-auto">
                        <ImageWithFallback
                          src={featured.imageUrl!}
                          alt={featured.title}
                          className="w-full h-full object-cover"
                        />
                        <Badge className="absolute top-4 left-4 bg-[var(--monday-orange)] text-white">
                          Destaque
                        </Badge>
                      </div>
                      <CardContent className="p-8 flex flex-col justify-center">
                        <Badge className="w-fit mb-4 bg-[var(--monday-blue)]/10 text-[var(--monday-blue)]">
                          {featured.category}
                        </Badge>
                        <h3 className="text-2xl font-bold text-foreground mb-4 leading-tight">
                          {featured.title}
                        </h3>
                        <div className="flex items-center space-x-2 mb-4 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(featured.date)}</span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {featured.summary}
                        </p>
                        <div className="flex space-x-4">
                          <Button className="bg-[var(--monday-blue)] text-white hover:bg-[var(--monday-blue)]/90">
                            <Eye className="w-4 h-4 mr-2" />
                            Ler completo
                          </Button>
                          <Button variant="outline">
                            <Download className="w-4 h-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                );
              })()}
            </motion.div>
          )}

          {/* Other Releases */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredReleases.filter(release => !release.featured).map((release, index) => (
              <motion.div
                key={release.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1">
                  <CardContent className="p-6">
                    {release.imageUrl && (
                      <div className="relative h-48 mb-4 rounded-[16px] overflow-hidden">
                        <ImageWithFallback
                          src={release.imageUrl}
                          alt={release.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    
                    <Badge className="mb-3 bg-[var(--monday-green)]/10 text-[var(--monday-green)]">
                      {release.category}
                    </Badge>
                    
                    <h3 className="text-lg font-bold text-foreground mb-3 leading-tight">
                      {release.title}
                    </h3>
                    
                    <div className="flex items-center space-x-2 mb-3 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(release.date)}</span>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
                      {release.summary}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <Button variant="ghost" size="sm" className="p-0 h-auto text-[var(--monday-blue)] hover:text-[var(--monday-blue)]/80">
                        Ler mais
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                      
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Kit */}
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
              Kit de <span className="text-gradient-primary">imprensa</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Logos, fotos, vídeos e documentos oficiais para uso editorial
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mediaAssets.map((asset, index) => {
              const AssetIcon = getAssetIcon(asset.type);
              return (
                <motion.div
                  key={asset.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Card className="h-full hover:shadow-soft-lg transition-all duration-300 group-hover:-translate-y-1">
                    <CardContent className="p-6">
                      {asset.previewUrl ? (
                        <div className="relative h-32 mb-4 rounded-[12px] overflow-hidden bg-[var(--gray-light)]">
                          <ImageWithFallback
                            src={asset.previewUrl}
                            alt={asset.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <Download className="w-8 h-8 text-white" />
                          </div>
                        </div>
                      ) : (
                        <div 
                          className="h-32 mb-4 rounded-[12px] flex items-center justify-center"
                          style={{ backgroundColor: 'var(--gray-light)' }}
                        >
                          <AssetIcon className="w-12 h-12 text-muted-foreground" />
                        </div>
                      )}
                      
                      <h3 className="font-bold text-foreground mb-2">{asset.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {asset.description}
                      </p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Formato:</span>
                          <span>{asset.format}</span>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Tamanho:</span>
                          <span>{asset.fileSize}</span>
                        </div>
                      </div>
                      
                      <Button 
                        className="w-full bg-[var(--monday-green)] text-white hover:bg-[var(--monday-green)]/90"
                        onClick={() => console.log(`Download: ${asset.id}`)}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Download All */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Button 
              size="lg"
              className="bg-gradient-to-r from-[var(--monday-blue)] to-[var(--monday-purple)] text-white hover:opacity-90 transition-opacity duration-200 px-8 py-4 text-lg rounded-[16px]"
            >
              <Package className="w-5 h-5 mr-2" />
              Download Kit Completo
              <Download className="w-5 h-5 ml-2" />
            </Button>
            <p className="text-sm text-muted-foreground mt-2">
              Arquivo ZIP com todos os materiais (48.2 MB)
            </p>
          </motion.div>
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
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] rounded-full flex items-center justify-center">
                    <MessageSquare className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Contato para
                    <br />
                    <span className="text-gradient-primary">Imprensa</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Nossa equipe de comunicação está disponível para entrevistas, 
                    esclarecimentos e materiais adicionais.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="text-center p-6 bg-background/50 rounded-[20px]">
                      <Mail className="w-8 h-8 mx-auto mb-4 text-[var(--monday-blue)]" />
                      <h3 className="font-bold text-foreground mb-2">Email</h3>
                      <p className="text-muted-foreground mb-2">Para solicitações gerais</p>
                      <a 
                        href="mailto:imprensa@projectflow.com"
                        className="text-[var(--monday-blue)] hover:underline font-medium"
                      >
                        imprensa@projectflow.com
                      </a>
                    </div>

                    <div className="text-center p-6 bg-background/50 rounded-[20px]">
                      <Phone className="w-8 h-8 mx-auto mb-4 text-[var(--monday-green)]" />
                      <h3 className="font-bold text-foreground mb-2">Telefone</h3>
                      <p className="text-muted-foreground mb-2">Horário comercial</p>
                      <a 
                        href="tel:+5551333344444"
                        className="text-[var(--monday-green)] hover:underline font-medium"
                      >
                        +55 (51) 3333-4444
                      </a>
                    </div>
                  </div>

                  <Button 
                    size="lg"
                    onClick={onContact}
                    className="bg-gradient-to-r from-[var(--monday-blue)] to-[var(--monday-purple)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft px-8 py-4 text-lg rounded-[16px]"
                  >
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Falar com a Assessoria
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>

                  <div className="mt-8 pt-8 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      <strong>Horário de atendimento:</strong> Segunda a sexta, 9h às 18h (horário de Brasília)
                      <br />
                      <strong>Tempo de resposta:</strong> Até 4 horas em dias úteis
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