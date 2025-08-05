"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { motion } from "motion/react";
import { ArrowRight, Users, Zap, Target, CheckCircle } from "lucide-react";
import { useAuth } from "./AuthContext";
import { toast } from "sonner@2.0.3";

interface HeroSectionProps {
  onEmailSubmit: (email: string) => void;
}

export function HeroSection({ onEmailSubmit }: HeroSectionProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { quickSignUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await quickSignUp(email);
      toast.success("Cadastro realizado com sucesso!");
      onEmailSubmit(email);
    } catch (error) {
      console.error('Error during quick signup:', error);
      toast.error(error instanceof Error ? error.message : 'Erro no cadastro');
    } finally {
      setIsSubmitting(false);
    }
  };

  const features = [
    {
      icon: Users,
      title: "Colaboração em tempo real",
      color: "var(--monday-blue)",
    },
    {
      icon: Zap,
      title: "Automações inteligentes",
      color: "var(--monday-yellow)",
    },
    {
      icon: Target,
      title: "Gestão visual de projetos",
      color: "var(--monday-purple)",
    },
  ];

  return (
    <section className="pt-40 pb-24 px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:pr-12 text-center lg:text-left"
          >
            {/* Social Proof Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[var(--monday-green)]/10 to-[var(--monday-blue)]/10 rounded-full border border-[var(--monday-green)]/20 mb-8"
            >
              <CheckCircle className="w-4 h-4 text-[var(--monday-green)] mr-2" />
              <span className="text-sm font-medium text-foreground">Usado por mais de 180.000 equipes</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 leading-[1.1]"
            >
              Uma plataforma de trabalho para{" "}
              <span className="text-gradient-primary">
                qualquer equipe
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-2xl"
            >
              Gerencie projetos, automatize fluxos de trabalho e colabore com sua equipe de forma visual e intuitiva. Tudo em um só lugar.
            </motion.p>

            {/* Email Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-12 max-w-lg mx-auto lg:mx-0"
            >
              <div className="flex-1 relative">
                <Input
                  type="email"
                  placeholder="Digite seu e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-14 px-6 text-lg bg-input-background border-2 border-border/50 focus:border-[var(--monday-green)] transition-all duration-200 text-foreground placeholder:text-muted-foreground"
                  style={{ borderRadius: '24px' }}
                  required
                />
              </div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-14 px-8 bg-[var(--monday-green)] hover:bg-[var(--monday-green)]/90 text-white text-lg font-semibold border-0 transition-all duration-200 group shadow-lg hover:shadow-xl"
                  style={{ borderRadius: '24px' }}
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Comece grátis
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                    </>
                  )}
                </Button>
              </motion.div>
            </motion.form>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                  className="flex items-center space-x-3 p-4 rounded-xl hover:bg-accent/50 transition-colors duration-200"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <feature.icon
                      className="w-5 h-5"
                      style={{ color: feature.color }}
                    />
                  </div>
                  <span className="text-sm font-medium text-foreground">{feature.title}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Project Card Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative z-10 w-full max-w-md">
              {/* Main Project Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="bg-card rounded-3xl shadow-soft-lg border border-border p-8 mb-4"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-card-foreground">Projeto Marketing</h3>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[var(--monday-green)]"></div>
                    <div className="w-3 h-3 rounded-full bg-[var(--monday-yellow)]"></div>
                    <div className="w-3 h-3 rounded-full bg-[var(--monday-purple)]"></div>
                  </div>
                </div>
                
                {/* Task List */}
                <div className="space-y-4">
                  {[
                    { task: "Criar landing page", status: "done", color: "var(--monday-green)" },
                    { task: "Design do aplicativo", status: "working", color: "var(--monday-blue)" },
                    { task: "Campanha de lançamento", status: "stuck", color: "var(--monday-orange)" },
                  ].map((item, index) => (
                    <motion.div
                      key={item.task}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                      className="flex items-center space-x-4 p-3 rounded-xl hover:bg-accent/30 transition-colors duration-200"
                    >
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm font-medium text-card-foreground flex-1">{item.task}</span>
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        <span className="text-xs font-medium text-muted-foreground">AS</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Progress Bar */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3, duration: 0.4 }}
                  className="mt-6 pt-4 border-t border-border"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Progresso do projeto</span>
                    <span className="text-sm font-bold text-card-foreground">68%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)]"
                      style={{ width: "68%" }}
                    ></div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Comment Notification */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="absolute -top-4 -right-4 bg-card rounded-2xl shadow-soft border border-border p-4 z-20"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] flex items-center justify-center">
                    <span className="text-sm font-bold text-white">AS</span>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-muted-foreground">Ana Silva</div>
                    <div className="text-xs text-card-foreground">acabou de comentar</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Team Member */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-card rounded-2xl shadow-soft border border-border p-4 z-20"
              >
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] border-2 border-card"></div>
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-yellow)] border-2 border-card"></div>
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[var(--monday-orange)] to-[var(--monday-pink)] border-2 border-card"></div>
                  </div>
                  <span className="text-xs font-medium text-card-foreground">+3 membros online</span>
                </div>
              </motion.div>
            </div>

            {/* Background Decoration */}
            <div className="absolute inset-0 -z-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-16 right-16 w-24 h-24 rounded-full bg-gradient-to-br from-[var(--monday-blue)]/10 to-[var(--monday-purple)]/10"
              ></motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-16 left-16 w-20 h-20 rounded-full bg-gradient-to-br from-[var(--monday-green)]/10 to-[var(--monday-yellow)]/10"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}