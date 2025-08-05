"use client";

import { motion } from "motion/react";
import { Star, Quote, ArrowLeft, ArrowRight, Play } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const testimonials = [
  {
    id: 1,
    quote: "ProjectFlow transformou completamente nossa forma de gerenciar projetos. A produtividade da equipe aumentou 40% em apenas 2 meses. A interface é intuitiva e as automações são game-changing.",
    author: "Maria Silva",
    role: "Head de Projetos",
    company: "TechCorp Brasil",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=120&h=120&fit=crop&crop=face",
    rating: 5,
    companySize: "200+ funcionários",
    industry: "Tecnologia",
    results: "+40% produtividade"
  },
  {
    id: 2,
    quote: "Migramos do Monday.com e não nos arrependemos. O ProjectFlow oferece muito mais funcionalidades por um preço melhor. O suporte é excepcional e a curva de aprendizado foi bem rápida.",
    author: "Carlos Mendes",
    role: "CEO & Founder",
    company: "StartupX",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face",
    rating: 5,
    companySize: "15 funcionários",
    industry: "Startup",
    results: "50% economia nos custos"
  },
  {
    id: 3,
    quote: "A funcionalidade de analytics é incrível. Conseguimos identificar gargalos que nem sabíamos que existiam. Os dashboards em tempo real nos dão total visibilidade dos projetos.",
    author: "Ana Costa",
    role: "Project Manager",
    company: "Agência Digital Pro",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face",
    rating: 5,
    companySize: "50 funcionários",
    industry: "Marketing",
    results: "100% visibilidade"
  },
  {
    id: 4,
    quote: "O chat integrado e as automações eliminaram 70% dos emails internos. Nossa comunicação ficou muito mais eficiente e contextualizada. Recomendo para qualquer equipe.",
    author: "Roberto Lima",
    role: "CTO",
    company: "FinTech Solutions",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face",
    rating: 5,
    companySize: "80 funcionários",
    industry: "FinTech",
    results: "-70% emails internos"
  },
  {
    id: 5,
    quote: "Implementamos em toda a empresa em apenas uma semana. A migração foi suave e o treinamento da equipe foi muito simples. O ROI apareceu já no primeiro mês de uso.",
    author: "Juliana Santos",
    role: "Operations Director",
    company: "Consultoria Premier",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face",
    rating: 5,
    companySize: "120 funcionários",
    industry: "Consultoria",
    results: "ROI no 1º mês"
  }
];

const stats = [
  { number: "10,000+", label: "Equipes ativas" },
  { number: "4.9/5", label: "Avaliação média" },
  { number: "99.9%", label: "Uptime" },
  { number: "24/7", label: "Suporte" }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-[var(--monday-green)]/10 text-[var(--monday-green)] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4 fill-current" />
            <span>Depoimentos</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Mais de <span className="text-gradient-primary">10.000 equipes</span>
            <br />
            já transformaram seus projetos
          </h2>
          
          <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-foreground">{stat.number}</div>
                <div>{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="bg-card border border-border rounded-[32px] p-8 lg:p-12 shadow-soft-lg relative">
            {/* Quote Icon */}
            <div className="absolute -top-4 left-8">
              <div className="w-8 h-8 bg-[var(--monday-blue)] rounded-full flex items-center justify-center">
                <Quote className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-1 mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[var(--monday-yellow)] text-[var(--monday-yellow)]" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-xl lg:text-2xl text-foreground leading-relaxed mb-8 font-medium">
              "{current.quote}"
            </blockquote>

            {/* Author Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={current.avatar} alt={current.author} />
                  <AvatarFallback className="bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] text-white font-semibold">
                    {current.author.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-foreground">{current.author}</h4>
                  <p className="text-sm text-muted-foreground">{current.role}</p>
                  <p className="text-sm font-medium text-[var(--monday-blue)]">{current.company}</p>
                </div>
              </div>

              {/* Company Details */}
              <div className="hidden lg:flex flex-col items-end space-y-2">
                <Badge variant="secondary">{current.companySize}</Badge>
                <Badge variant="outline">{current.industry}</Badge>
                <Badge className="bg-[var(--monday-green)]/10 text-[var(--monday-green)] border-[var(--monday-green)]/20">
                  {current.results}
                </Badge>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-center space-x-6 mb-16">
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="w-12 h-12 rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>

          {/* Dots */}
          <div className="flex items-center space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-[var(--monday-blue)] scale-125' 
                    : 'bg-muted hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="w-12 h-12 rounded-full"
          >
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setCurrentIndex(testimonials.findIndex(t => t.id === testimonial.id))}
            >
              <div className="bg-card border border-border rounded-[16px] p-6 hover:shadow-soft transition-all duration-300 group-hover:-translate-y-1 h-full">
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[var(--monday-yellow)] text-[var(--monday-yellow)]" />
                  ))}
                </div>

                {/* Quote (truncated) */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                  "{testimonial.quote.substring(0, 120)}..."
                </p>

                {/* Author */}
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.author} />
                    <AvatarFallback className="bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] text-white text-sm">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h5 className="font-semibold text-sm text-foreground">{testimonial.author}</h5>
                    <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Testimonial CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div 
            className="inline-flex items-center space-x-4 bg-gradient-to-r from-[var(--monday-blue)]/10 to-[var(--monday-purple)]/10 border border-[var(--monday-blue)]/20 rounded-[16px] p-6 hover:shadow-soft transition-all duration-300 cursor-pointer group"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Play className="w-6 h-6 text-white ml-1" />
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-foreground">Ver depoimentos em vídeo</h4>
              <p className="text-sm text-muted-foreground">Histórias reais de transformação</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}