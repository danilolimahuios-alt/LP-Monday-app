"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, ArrowLeft, Users, Target, Sparkles, CheckCircle } from "lucide-react";
import { useAuth } from "./AuthContext";
import { toast } from "sonner@2.0.3";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialEmail: string;
}

interface OnboardingStep {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
}

const steps: OnboardingStep[] = [
  {
    id: "team-name",
    title: "Qual o nome da sua equipe?",
    subtitle: "Isso nos ajudará a personalizar sua experiência",
    icon: Users,
    color: "var(--monday-blue)",
  },
  {
    id: "main-goal",
    title: "Qual seu objetivo principal?",
    subtitle: "Vamos configurar sua plataforma baseada nisso",
    icon: Target,
    color: "var(--monday-purple)",
  },
  {
    id: "team-size",
    title: "Quantas pessoas na sua equipe?",
    subtitle: "Isso nos ajuda a recomendar o melhor plano",
    icon: Users,
    color: "var(--monday-green)",
  },
  {
    id: "invite-members",
    title: "Convide membros da equipe",
    subtitle: "Adicione colegas para começarem juntos (opcional)",
    icon: Sparkles,
    color: "var(--monday-yellow)",
  },
];

export function OnboardingModal({ isOpen, onClose, initialEmail }: OnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    email: initialEmail,
    teamName: "",
    mainGoal: "",
    teamSize: "",
    inviteEmails: [""],
  });
  const [isLoading, setIsLoading] = useState(false);
  const { saveOnboarding } = useAuth();

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      await handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = async () => {
    setIsLoading(true);
    try {
      await saveOnboarding({
        teamName: formData.teamName,
        mainGoal: formData.mainGoal,
        teamSize: formData.teamSize,
        inviteEmails: formData.inviteEmails.filter(email => email.trim()),
      });
      
      toast.success("Onboarding concluído com sucesso!");
      
      // Show success animation then close
      setCurrentStep(-1); // Special state for success
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Error completing onboarding:', error);
      toast.error(error instanceof Error ? error.message : 'Erro ao finalizar onboarding');
      setIsLoading(false);
    }
  };

  const updateFormData = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addInviteEmail = () => {
    setFormData((prev) => ({
      ...prev,
      inviteEmails: [...prev.inviteEmails, ""],
    }));
  };

  const removeInviteEmail = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      inviteEmails: prev.inviteEmails.filter((_, i) => i !== index),
    }));
  };

  const updateInviteEmail = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      inviteEmails: prev.inviteEmails.map((email, i) => (i === index ? value : email)),
    }));
  };

  const renderStepContent = () => {
    const step = steps[currentStep];
    
    switch (step.id) {
      case "team-name":
        return (
          <Input
            type="text"
            placeholder="Nome da equipe"
            value={formData.teamName}
            onChange={(e) => updateFormData("teamName", e.target.value)}
            className="h-14 px-6 text-lg bg-input-background border-2 border-border/50 focus:border-[var(--monday-blue)] transition-all duration-200 text-foreground placeholder:text-muted-foreground"
            style={{ borderRadius: '24px' }}
            autoFocus
          />
        );

      case "main-goal":
        const goals = [
          "Gerenciar projetos",
          "Acompanhar vendas",
          "Organizar marketing",
          "Desenvolvimento de software",
          "Recursos humanos",
          "Outro",
        ];
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {goals.map((goal) => (
              <motion.button
                key={goal}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => updateFormData("mainGoal", goal)}
                className={`p-6 text-left font-medium transition-all duration-200 ${
                  formData.mainGoal === goal
                    ? "border-2 border-[var(--monday-purple)] bg-[var(--monday-purple)]/10 text-foreground"
                    : "border-2 border-border hover:border-[var(--monday-purple)]/50 text-muted-foreground hover:text-foreground hover:bg-accent/30"
                }`}
                style={{ borderRadius: '24px' }}
              >
                {goal}
              </motion.button>
            ))}
          </div>
        );

      case "team-size":
        const sizes = ["Só eu", "2-5 pessoas", "6-15 pessoas", "16-50 pessoas", "50+ pessoas"];
        return (
          <div className="space-y-4">
            {sizes.map((size) => (
              <motion.button
                key={size}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => updateFormData("teamSize", size)}
                className={`w-full p-6 text-left font-medium transition-all duration-200 ${
                  formData.teamSize === size
                    ? "border-2 border-[var(--monday-green)] bg-[var(--monday-green)]/10 text-foreground"
                    : "border-2 border-border hover:border-[var(--monday-green)]/50 text-muted-foreground hover:text-foreground hover:bg-accent/30"
                }`}
                style={{ borderRadius: '24px' }}
              >
                {size}
              </motion.button>
            ))}
          </div>
        );

      case "invite-members":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              {formData.inviteEmails.map((email, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="flex items-center space-x-4"
                >
                  <Input
                    type="email"
                    placeholder="email@exemplo.com"
                    value={email}
                    onChange={(e) => updateInviteEmail(index, e.target.value)}
                    className="flex-1 h-14 px-6 text-lg bg-input-background border-2 border-border/50 focus:border-[var(--monday-yellow)] transition-all duration-200 text-foreground placeholder:text-muted-foreground"
                    style={{ borderRadius: '24px' }}
                  />
                  {formData.inviteEmails.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeInviteEmail(index)}
                      className="h-14 w-14 text-destructive hover:text-destructive hover:bg-destructive/10 border border-border/50 hover:border-destructive/50"
                      style={{ borderRadius: '24px' }}
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  )}
                </motion.div>
              ))}
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={addInviteEmail}
              className="w-full h-14 border-dashed border-2 border-[var(--monday-yellow)]/50 text-[var(--monday-yellow)] hover:bg-[var(--monday-yellow)]/10 hover:border-[var(--monday-yellow)] font-medium bg-transparent"
              style={{ borderRadius: '24px' }}
            >
              + Adicionar outro e-mail
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    const step = steps[currentStep];
    switch (step.id) {
      case "team-name":
        return formData.teamName.trim() !== "";
      case "main-goal":
        return formData.mainGoal !== "";
      case "team-size":
        return formData.teamSize !== "";
      case "invite-members":
        return true; // Optional step
      default:
        return true;
    }
  };

  if (!isOpen) return null;

  // Success state
  if (currentStep === -1) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-3xl p-12 max-w-md w-full mx-8 text-center shadow-soft-lg border border-border"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
            className="w-20 h-20 bg-[var(--monday-green)] rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-3xl font-bold text-card-foreground mb-4"
          >
            Bem-vindo à sua nova plataforma!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-lg text-muted-foreground mb-8"
          >
            Tudo está configurado e pronto para usar. Vamos começar!
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex justify-center"
          >
            <div className="flex space-x-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1, 0] }}
                  transition={{
                    delay: 1 + i * 0.2,
                    duration: 0.6,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                  className="w-3 h-3 bg-[var(--monday-green)] rounded-full"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  const currentStepData = steps[currentStep];
  const progressPercentage = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-card rounded-3xl shadow-soft-lg max-w-lg w-full mx-8 overflow-hidden border border-border"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-8 border-b border-border">
          <div className="flex items-center space-x-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: `${currentStepData.color}15` }}
            >
              <currentStepData.icon
                className="w-6 h-6"
                style={{ color: currentStepData.color }}
              />
            </motion.div>
            <div>
              <motion.h2
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="text-xl font-bold text-card-foreground"
              >
                {currentStepData.title}
              </motion.h2>
              <motion.p
                key={`subtitle-${currentStep}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="text-sm text-muted-foreground"
              >
                {currentStepData.subtitle}
              </motion.p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-12 w-12 hover:bg-accent text-card-foreground border border-border/50 hover:border-border"
            style={{ borderRadius: '16px' }}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Progress */}
        <div className="px-8 pt-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">
              Etapa {currentStep + 1} de {steps.length}
            </span>
            <span className="text-sm font-bold text-card-foreground">
              {Math.round(progressPercentage)}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5 }}
              className="h-2 rounded-full bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)]"
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between p-8 border-t border-border">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="h-12 px-6 text-muted-foreground hover:text-card-foreground hover:bg-accent"
            style={{ borderRadius: '16px' }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <div className="flex items-center space-x-3">
            {currentStep === steps.length - 1 && (
              <Button
                variant="ghost"
                onClick={handleComplete}
                disabled={isLoading}
                className="h-12 px-6 text-muted-foreground hover:text-card-foreground hover:bg-accent"
                style={{ borderRadius: '16px' }}
              >
                Pular
              </Button>
            )}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                onClick={handleNext}
                disabled={!canProceed() || isLoading}
                className="h-12 px-8 bg-[var(--monday-green)] hover:bg-[var(--monday-green)]/90 text-white font-semibold border-0 shadow-lg hover:shadow-xl"
                style={{ borderRadius: '16px' }}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : currentStep === steps.length - 1 ? (
                  "Finalizar"
                ) : (
                  <>
                    Continuar
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Encouraging message */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          className="px-8 pb-6"
        >
          <p className="text-sm text-center text-muted-foreground font-medium">
            {currentStep === steps.length - 1
              ? "Esse é o último passo!"
              : currentStep === steps.length - 2
              ? "Você está quase lá!"
              : "Estamos configurando tudo para você"}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}