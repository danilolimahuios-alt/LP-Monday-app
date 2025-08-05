"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Button } from "../ui/button";
import { motion } from "motion/react";
import { 
  Sparkles,
  Clock,
  Zap,
  Bell,
  CheckCircle,
  ArrowRight
} from "lucide-react";

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: string;
  description?: string;
}

export function ComingSoonModal({ isOpen, onClose, feature, description }: ComingSoonModalProps) {
  const defaultDescription = `A funcionalidade "${feature}" está sendo desenvolvida e estará disponível em breve.`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md overflow-hidden">
        <div className="relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--monday-blue)]/5 via-[var(--monday-purple)]/5 to-[var(--monday-green)]/5 rounded-lg" />
          
          <div className="relative">
            <DialogHeader className="text-center pb-2">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] rounded-full flex items-center justify-center relative">
                  <Sparkles className="w-8 h-8 text-white" />
                  
                  {/* Floating elements */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-[var(--monday-yellow)] rounded-full flex items-center justify-center"
                  >
                    <Zap className="w-3 h-3 text-white" />
                  </motion.div>
                </div>
                
                <DialogTitle className="text-xl font-bold">
                  Em Desenvolvimento! 🚀
                </DialogTitle>
                
                <DialogDescription className="text-center">
                  {description || defaultDescription}
                </DialogDescription>
              </motion.div>
            </DialogHeader>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6 pt-4"
            >
              {/* Feature info */}
              <div className="text-center space-y-3">
                <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/50 rounded-full">
                  <Clock className="w-4 h-4 text-[var(--monday-blue)]" />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Esta funcionalidade está sendo desenvolvida pela nossa equipe e estará disponível em breve.
                </p>
              </div>

              {/* Progress indicators */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progresso do desenvolvimento</span>
                  <span className="font-medium text-[var(--monday-blue)]">65%</span>
                </div>
                <div className="w-full bg-accent rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "65%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="bg-gradient-to-r from-[var(--monday-blue)] to-[var(--monday-purple)] h-2 rounded-full"
                  />
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-3">
                <h4 className="font-medium text-sm">Próximos passos:</h4>
                <div className="space-y-2">
                  {[
                    { text: "Design e prototipagem", done: true },
                    { text: "Desenvolvimento backend", done: true },
                    { text: "Interface do usuário", done: false },
                    { text: "Testes e ajustes", done: false }
                  ].map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                      className="flex items-center space-x-3 text-sm"
                    >
                      {step.done ? (
                        <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                      ) : (
                        <div className="w-4 h-4 border-2 border-muted-foreground/30 rounded-full" />
                      )}
                      <span className={step.done ? "text-muted-foreground line-through" : "text-foreground"}>
                        {step.text}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                  <Bell className="w-4 h-4" />
                  <span>Lançamento previsto: Q1 2025</span>
                </div>
                
                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={onClose}
                    className="flex-1 h-10"
                  >
                    Entendi
                  </Button>
                  <Button
                    onClick={onClose}
                    className="flex-1 h-10 bg-gradient-to-r from-[var(--monday-blue)] to-[var(--monday-purple)] text-white border-0"
                  >
                    <span>Acompanhar</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}