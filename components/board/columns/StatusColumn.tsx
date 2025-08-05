"use client";

import { useState } from "react";
import { Badge } from "../../ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import { motion } from "motion/react";
import { Check, Clock, AlertCircle, Pause } from "lucide-react";

interface StatusColumnProps {
  value: string;
  onChange: (value: string) => void;
  color: string;
  label: string;
}

const statusOptions = [
  { 
    value: 'pending', 
    label: 'Pendente', 
    color: 'var(--monday-yellow)', 
    icon: Clock,
    description: 'Aguardando início'
  },
  { 
    value: 'in-progress', 
    label: 'Em Andamento', 
    color: 'var(--monday-blue)', 
    icon: Clock,
    description: 'Trabalhando ativamente'
  },
  { 
    value: 'done', 
    label: 'Concluído', 
    color: 'var(--monday-green)', 
    icon: Check,
    description: 'Finalizado com sucesso'
  },
  { 
    value: 'stuck', 
    label: 'Travado', 
    color: 'var(--monday-orange)', 
    icon: AlertCircle,
    description: 'Bloqueado ou com problemas'
  },
];

export function StatusColumn({ value, onChange, color, label }: StatusColumnProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const currentStatus = statusOptions.find(option => option.value === value);
  const IconComponent = currentStatus?.icon || Clock;

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="cursor-pointer"
        >
          <Badge
            variant="secondary"
            className="text-white font-medium px-3 py-2 h-8 flex items-center space-x-2 hover:opacity-90 transition-opacity"
            style={{ backgroundColor: color }}
          >
            <IconComponent className="w-3 h-3" />
            <span>{label}</span>
          </Badge>
        </motion.div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56 p-2">
        <div className="pb-2 mb-2 border-b border-border">
          <h4 className="font-medium text-sm text-foreground">Status do Item</h4>
          <p className="text-xs text-muted-foreground">Escolha o status atual</p>
        </div>
        
        {statusOptions.map((option) => {
          const OptionIcon = option.icon;
          const isSelected = option.value === value;
          
          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`flex items-center space-x-3 p-3 rounded-lg h-auto cursor-pointer ${
                isSelected ? 'bg-accent' : ''
              }`}
            >
              <div
                className="w-3 h-3 rounded-full flex items-center justify-center"
                style={{ backgroundColor: option.color }}
              >
                <OptionIcon className="w-2 h-2 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">{option.label}</div>
                <div className="text-xs text-muted-foreground">{option.description}</div>
              </div>
              {isSelected && (
                <Check className="w-4 h-4 text-[var(--monday-green)]" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}