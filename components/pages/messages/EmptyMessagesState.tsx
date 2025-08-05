"use client";

import { Button } from "../../ui/button";
import { motion } from "motion/react";
import { 
  MessageSquare, 
  Hash,
  MessageCircle,
  Sparkles
} from "lucide-react";

interface EmptyMessagesStateProps {
  onCreateFirstChannel: () => void;
  onStartDirectMessage: () => void;
}

export function EmptyMessagesState({ onCreateFirstChannel, onStartDirectMessage }: EmptyMessagesStateProps) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-[24px] flex items-center justify-center shadow-soft">
          <MessageSquare className="w-12 h-12 text-white" />
        </div>
        
        <h2 className="text-2xl font-bold mb-2">Nenhuma conversa ainda</h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Mantenha sua equipe conectada com mensagens instantâneas, canais organizados 
          e comunicação em tempo real. Comece uma conversa agora!
        </p>
        
        <div className="space-y-4">
          <Button 
            onClick={onCreateFirstChannel}
            className="w-full bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white"
          >
            <Hash className="w-4 h-4 mr-2" />
            Criar Primeiro Canal
          </Button>
          
          <Button 
            variant="outline" 
            onClick={onStartDirectMessage}
            className="w-full"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Enviar Mensagem Direta
          </Button>
        </div>
        
        <div className="mt-8 p-4 bg-accent/30 rounded-lg border border-border/50">
          <h4 className="font-medium mb-2 flex items-center justify-center space-x-2">
            <Sparkles className="w-4 h-4 text-[var(--monday-yellow)]" />
            <span>Recursos de mensagens:</span>
          </h4>
          <ul className="text-sm text-muted-foreground space-y-1 text-left">
            <li>• Canais organizados por projeto</li>
            <li>• Mensagens diretas privadas</li>
            <li>• Compartilhamento de arquivos</li>
            <li>• Notificações inteligentes</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}