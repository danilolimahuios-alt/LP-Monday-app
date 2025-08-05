"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  ArrowRight, 
  Play, 
  Pause,
  BarChart3,
  Calendar,
  MessageSquare,
  Folder,
  Users,
  Settings,
  Maximize2,
  Eye
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const screenshots = [
  {
    id: 1,
    title: "Dashboard Principal",
    description: "Visão geral completa dos seus projetos com KPIs em tempo real e resumo de atividades.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop",
    category: "Dashboard",
    icon: BarChart3,
    features: ["KPIs em tempo real", "Gráficos interativos", "Filtros avançados", "Export automático"]
  },
  {
    id: 2,
    title: "Boards & Kanban",
    description: "Interface drag & drop intuitiva com colunas customizáveis e automações inteligentes.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop",
    category: "Boards",
    icon: Folder,
    features: ["Drag & Drop", "Colunas flexíveis", "Templates", "Automações"]
  },
  {
    id: 3,
    title: "Calendário & Timeline",
    description: "Planejamento temporal com Gantt, dependências e sincronização com calendários externos.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=800&fit=crop",
    category: "Calendário",
    icon: Calendar,
    features: ["Gantt Chart", "Dependências", "Sync Google/Outlook", "Marcos visuais"]
  },
  {
    id: 4,
    title: "Chat & Colaboração",
    description: "Comunicação contextual por projeto com menções, arquivos e videochamadas integradas.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&h=800&fit=crop",
    category: "Chat",
    icon: MessageSquare,
    features: ["Chat contextual", "Menções @", "Arquivos integrados", "Video calls"]
  },
  {
    id: 5,
    title: "Analytics Avançado",
    description: "Relatórios personalizados com insights de IA e métricas de produtividade da equipe.",
    image: "https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?w=1200&h=800&fit=crop",
    category: "Analytics",
    icon: BarChart3,
    features: ["Insights IA", "Métricas custom", "Relatórios auto", "Benchmarks"]
  },
  {
    id: 6,
    title: "Gestão de Equipes",
    description: "Controle de permissões, carga de trabalho e performance individual de cada membro.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop",
    category: "Equipes",
    icon: Users,
    features: ["Permissões", "Carga trabalho", "Performance", "Time tracking"]
  }
];

export function Screenshots() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const categories = ["Todos", ...Array.from(new Set(screenshots.map(s => s.category)))];
  const filteredScreenshots = selectedCategory === "Todos" 
    ? screenshots 
    : screenshots.filter(s => s.category === selectedCategory);

  const current = filteredScreenshots[currentIndex];

  // Auto-advance slideshow
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredScreenshots.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, filteredScreenshots.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredScreenshots.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredScreenshots.length) % filteredScreenshots.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--monday-purple)]/3 via-transparent to-[var(--monday-blue)]/3" />
      <div className="absolute top-32 right-10 w-64 h-64 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-32 left-10 w-48 h-48 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-[var(--monday-purple)]/10 text-[var(--monday-purple)] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Eye className="w-4 h-4" />
            <span>Veja em ação</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Interface intuitiva,
            <br />
            <span className="text-gradient-primary">resultados poderosos</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore as telas reais do sistema e veja como cada funcionalidade 
            foi pensada para maximizar a produtividade da sua equipe.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center mb-12"
        >
          <div className="inline-flex items-center bg-card border border-border rounded-full p-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentIndex(0);
                }}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-[var(--monday-blue)] text-white shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Main Screenshot Display */}
        <div className="relative mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative bg-card border border-border rounded-[32px] p-8 shadow-soft-lg overflow-hidden"
          >
            {/* Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <div className="hidden md:flex items-center space-x-3 bg-accent rounded-full px-4 py-2">
                  <current.icon className="w-4 h-4 text-[var(--monday-blue)]" />
                  <span className="text-sm font-medium text-foreground">{current.title}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleAutoPlay}
                  className="w-8 h-8 p-0"
                >
                  {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                  <Maximize2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Screenshot */}
            <div className="relative aspect-video rounded-[16px] overflow-hidden bg-gradient-to-br from-[var(--monday-blue)]/10 to-[var(--monday-green)]/10">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              
              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm border border-border rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm border border-border rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Screenshot Info */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Description */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Badge className="bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] border-[var(--monday-blue)]/20">
                    {current.category}
                  </Badge>
                  <h3 className="text-2xl font-bold text-foreground">{current.title}</h3>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {current.description}
                </p>
              </div>

              {/* Features */}
              <div>
                <h4 className="font-semibold text-foreground mb-4">Recursos principais:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {current.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-[var(--monday-green)] rounded-full" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Thumbnail Navigation */}
        <div className="flex items-center justify-center space-x-4 overflow-x-auto pb-4">
          {filteredScreenshots.map((screenshot, index) => (
            <motion.button
              key={screenshot.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              onClick={() => goToSlide(index)}
              className={`flex-shrink-0 relative group ${
                index === currentIndex ? 'ring-2 ring-[var(--monday-blue)]' : ''
              } rounded-[12px] overflow-hidden`}
            >
              <div className="w-24 h-16 bg-gradient-to-br from-[var(--monday-blue)]/10 to-[var(--monday-green)]/10 rounded-[12px] p-3 border border-border transition-all duration-200 group-hover:shadow-soft">
                <screenshot.icon className={`w-full h-full ${
                  index === currentIndex ? 'text-[var(--monday-blue)]' : 'text-muted-foreground'
                }`} />
              </div>
              
              {/* Progress indicator for current slide */}
              {index === currentIndex && isAutoPlaying && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 4 }}
                  className="absolute bottom-0 left-0 h-1 bg-[var(--monday-blue)] rounded-full"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-[var(--monday-purple)]/10 to-[var(--monday-blue)]/10 border border-[var(--monday-purple)]/20 rounded-[16px] p-6 hover:shadow-soft transition-all duration-300 cursor-pointer">
            <div className="w-12 h-12 bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
              <Play className="w-6 h-6 text-white ml-1" />
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-foreground">Agende uma demo personalizada</h4>
              <p className="text-sm text-muted-foreground">Veja o sistema funcionando com seus dados</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}