"use client";

import { useState } from "react";
import { Button } from "../../ui/button";
import { Calendar } from "../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { motion } from "motion/react";
import { Calendar as CalendarIcon, Clock, AlertTriangle } from "lucide-react";
import { format, isAfter, isBefore, isToday, addDays } from "date-fns";
import { ptBR } from "date-fns/locale";

interface DateColumnProps {
  value: string | null;
  onChange: (value: string | null) => void;
}

export function DateColumn({ value, onChange }: DateColumnProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    value ? new Date(value) : undefined
  );

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    onChange(date ? date.toISOString().split('T')[0] : null);
    setIsOpen(false);
  };

  const getDateStatus = (dateStr: string | null) => {
    if (!dateStr) return 'none';
    
    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    
    if (isBefore(date, today)) return 'overdue';
    if (isToday(date)) return 'today';
    if (isBefore(date, addDays(today, 3))) return 'soon';
    return 'normal';
  };

  const getDateColor = (status: string) => {
    switch (status) {
      case 'overdue': return 'var(--monday-pink)';
      case 'today': return 'var(--monday-orange)';
      case 'soon': return 'var(--monday-yellow)';
      default: return 'var(--monday-blue)';
    }
  };

  const getDateIcon = (status: string) => {
    switch (status) {
      case 'overdue': return AlertTriangle;
      case 'today': return Clock;
      case 'soon': return Clock;
      default: return CalendarIcon;
    }
  };

  const dateStatus = getDateStatus(value);
  const DateIcon = getDateIcon(dateStatus);

  if (!value) {
    return (
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-2 text-muted-foreground hover:text-foreground hover:bg-accent"
          >
            <CalendarIcon className="w-4 h-4 mr-2" />
            Data
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Definir Data</h4>
            </div>
            
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={handleDateSelect}
              locale={ptBR}
              initialFocus
              className="rounded-lg border"
            />
            
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDateSelect(new Date())}
                className="h-8"
              >
                Hoje
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDateSelect(addDays(new Date(), 7))}
                className="h-8"
              >
                +7 dias
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    );
  }

  const formattedDate = format(new Date(value), "d MMM", { locale: ptBR });

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="cursor-pointer"
        >
          <div
            className="flex items-center space-x-2 px-3 py-2 rounded-lg h-8 hover:opacity-90 transition-opacity"
            style={{ 
              backgroundColor: `${getDateColor(dateStatus)}15`,
              border: `1px solid ${getDateColor(dateStatus)}30`
            }}
          >
            <DateIcon 
              className="w-3 h-3" 
              style={{ color: getDateColor(dateStatus) }}
            />
            <span 
              className="text-sm font-medium"
              style={{ color: getDateColor(dateStatus) }}
            >
              {formattedDate}
            </span>
          </div>
        </motion.div>
      </PopoverTrigger>
      
      <PopoverContent align="start" className="w-auto p-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">Alterar Data</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDateSelect(undefined)}
              className="h-6 px-2 text-destructive hover:text-destructive"
            >
              Remover
            </Button>
          </div>
          
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            locale={ptBR}
            initialFocus
            className="rounded-lg border"
          />
          
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDateSelect(new Date())}
              className="h-8"
            >
              Hoje
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDateSelect(addDays(new Date(), 3))}
              className="h-8"
            >
              +3 dias
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDateSelect(addDays(new Date(), 7))}
              className="h-8"
            >
              +7 dias
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}