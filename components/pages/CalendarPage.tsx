"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { motion } from "motion/react";
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Clock,
  Users,
  MapPin,
  Video,
  Sparkles,
  CalendarDays,
  CalendarPlus,
  CalendarCheck
} from "lucide-react";

interface CalendarPageProps {
  sidebarWidth: number;
}

export function CalendarPage({ sidebarWidth }: CalendarPageProps) {
  const [hasEvents, setHasEvents] = useState(false); // Start empty
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<any[]>([]); // Start empty

  const handleCreateFirstEvent = () => {
    // This would open event creation modal
    setHasEvents(true);
    console.log('Create first calendar event');
  };

  const handleScheduleTask = () => {
    // This would schedule a task on calendar
    console.log('Schedule task on calendar');
  };

  // Get month/year for display
  const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];
  
  const currentMonth = monthNames[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();

  // Generate calendar days
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Previous month's trailing days
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const day = new Date(year, month, -i);
      days.push({ date: day, isCurrentMonth: false });
    }
    
    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      days.push({ date, isCurrentMonth: true });
    }
    
    // Next month's leading days
    const remainingDays = 42 - days.length; // 6 weeks * 7 days
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month + 1, day);
      days.push({ date, isCurrentMonth: false });
    }
    
    return days;
  };

  const calendarDays = getDaysInMonth(currentDate);
  const today = new Date();

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  // Empty State Component
  const EmptyCalendarState = () => (
    <div className="flex items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[var(--monday-orange)] to-[var(--monday-yellow)] rounded-[24px] flex items-center justify-center shadow-soft">
          <Calendar className="w-12 h-12 text-white" />
        </div>
        
        <h2 className="text-2xl font-bold mb-2">Nenhum evento agendado</h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Organize seus compromissos, reuniões e deadlines em um calendário visual. 
          Mantenha sua equipe sincronizada e nunca perca um prazo importante.
        </p>
        
        <div className="space-y-4">
          <Button 
            onClick={handleCreateFirstEvent}
            className="w-full bg-gradient-to-r from-[var(--monday-orange)] to-[var(--monday-yellow)] text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Criar Primeiro Evento
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handleScheduleTask}
            className="w-full"
          >
            <CalendarPlus className="w-4 h-4 mr-2" />
            Agendar Tarefa
          </Button>
        </div>
        
        <div className="mt-8 p-4 bg-accent/30 rounded-lg border border-border/50">
          <h4 className="font-medium mb-2 flex items-center justify-center space-x-2">
            <Sparkles className="w-4 h-4 text-[var(--monday-yellow)]" />
            <span>Recursos do calendário:</span>
          </h4>
          <ul className="text-sm text-muted-foreground space-y-1 text-left">
            <li>• Sincronização com Google Calendar</li>
            <li>• Lembretes automáticos</li>
            <li>• Reuniões por videoconferência</li>
            <li>• Compartilhamento com equipe</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div 
      className="min-h-screen bg-background transition-all duration-300"
      style={{ marginLeft: `${sidebarWidth}px` }}
    >
      <div className="pt-20 pb-8">
        <div className="max-w-screen-2xl mx-auto px-6">
          {/* Header */}
          <div className="mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-between"
            >
              <div>
                <h1 className="text-3xl font-bold mb-2">Calendário</h1>
                <p className="text-muted-foreground">
                  {hasEvents 
                    ? "Gerencie seus compromissos e deadlines"
                    : "Organize eventos, reuniões e prazos importantes"
                  }
                </p>
              </div>
              
              {hasEvents && (
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Evento
                </Button>
              )}
            </motion.div>
          </div>

          {!hasEvents ? (
            <EmptyCalendarState />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Calendar */}
              <div className="lg:col-span-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">
                          {currentMonth} {currentYear}
                        </CardTitle>
                        <div className="flex items-center space-x-2">
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => navigateMonth('prev')}
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setCurrentDate(new Date())}
                          >
                            Hoje
                          </Button>
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => navigateMonth('next')}
                          >
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {/* Calendar Grid */}
                      <div className="grid grid-cols-7 gap-1">
                        {/* Week days header */}
                        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
                          <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                            {day}
                          </div>
                        ))}
                        
                        {/* Calendar days */}
                        {calendarDays.map((day, index) => {
                          const isToday = day.date.toDateString() === today.toDateString();
                          
                          return (
                            <div
                              key={index}
                              className={`
                                p-2 min-h-[80px] border border-border/50 cursor-pointer hover:bg-accent/50 transition-colors
                                ${!day.isCurrentMonth ? 'text-muted-foreground bg-muted/20' : ''}
                                ${isToday ? 'bg-[var(--monday-blue)]/10 border-[var(--monday-blue)]' : ''}
                              `}
                            >
                              <div className={`text-sm ${isToday ? 'font-bold text-[var(--monday-blue)]' : ''}`}>
                                {day.date.getDate()}
                              </div>
                              
                              {/* Sample events would go here */}
                              {day.isCurrentMonth && day.date.getDate() === 15 && (
                                <div className="mt-1">
                                  <div className="text-xs bg-[var(--monday-green)] text-white px-1 py-0.5 rounded truncate">
                                    Reunião de equipe
                                  </div>
                                </div>
                              )}
                              
                              {day.isCurrentMonth && day.date.getDate() === 22 && (
                                <div className="mt-1 space-y-1">
                                  <div className="text-xs bg-[var(--monday-orange)] text-white px-1 py-0.5 rounded truncate">
                                    Deadline projeto
                                  </div>
                                  <div className="text-xs bg-[var(--monday-blue)] text-white px-1 py-0.5 rounded truncate">
                                    Apresentação
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Today's Events */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <CalendarCheck className="w-5 h-5" />
                        <span>Hoje</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-8 text-muted-foreground">
                        <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Nenhum evento hoje</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Upcoming Events */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Clock className="w-5 h-5" />
                        <span>Próximos</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-accent/50 cursor-pointer">
                          <div className="w-3 h-3 bg-[var(--monday-green)] rounded-full mt-1.5" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium">Reunião de equipe</p>
                            <p className="text-xs text-muted-foreground">15 Ago • 14:00</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="secondary" className="text-xs">
                                <Users className="w-3 h-3 mr-1" />
                                8 pessoas
                              </Badge>
                              <Badge variant="secondary" className="text-xs">
                                <Video className="w-3 h-3 mr-1" />
                                Online
                              </Badge>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-accent/50 cursor-pointer">
                          <div className="w-3 h-3 bg-[var(--monday-orange)] rounded-full mt-1.5" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium">Deadline projeto X</p>
                            <p className="text-xs text-muted-foreground">22 Ago • 18:00</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="secondary" className="text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                Prazo final
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Ações Rápidas</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarPlus className="w-4 h-4 mr-2" />
                        Agendar reunião
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Clock className="w-4 h-4 mr-2" />
                        Definir deadline
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarDays className="w-4 h-4 mr-2" />
                        Sincronizar calendário
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}