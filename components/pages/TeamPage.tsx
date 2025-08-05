"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { motion } from "motion/react";
import { 
  Users, 
  Plus,
  Search,
  Mail,
  UserPlus,
  Crown,
  Shield,
  User,
  Globe,
  Clock,
  CheckCircle,
  Sparkles,
  Send,
  Settings,
  MoreHorizontal
} from "lucide-react";

interface TeamPageProps {
  sidebarWidth: number;
}

export function TeamPage({ sidebarWidth }: TeamPageProps) {
  const [hasMembers, setHasMembers] = useState(false); // Start empty
  const [members, setMembers] = useState<any[]>([]); // Start empty
  const [searchQuery, setSearchQuery] = useState('');

  const handleInviteFirstMember = () => {
    // This would open invite modal
    setHasMembers(true);
    console.log('Invite first team member');
  };

  const handleCreateTeam = () => {
    // This would set up team structure
    console.log('Create team structure');
  };

  // Empty State Component
  const EmptyTeamState = () => (
    <div className="flex items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] rounded-[24px] flex items-center justify-center shadow-soft">
          <Users className="w-12 h-12 text-white" />
        </div>
        
        <h2 className="text-2xl font-bold mb-2">Sua equipe está vazia</h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Colaboração é fundamental para o sucesso. Convide membros para sua equipe 
          e comece a trabalhar juntos em projetos incríveis.
        </p>
        
        <div className="space-y-4">
          <Button 
            onClick={handleInviteFirstMember}
            className="w-full bg-gradient-to-r from-[var(--monday-purple)] to-[var(--monday-pink)] text-white"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Convidar Primeiro Membro
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handleCreateTeam}
            className="w-full"
          >
            <Settings className="w-4 h-4 mr-2" />
            Configurar Equipe
          </Button>
        </div>
        
        <div className="mt-8 p-4 bg-accent/30 rounded-lg border border-border/50">
          <h4 className="font-medium mb-2 flex items-center justify-center space-x-2">
            <Sparkles className="w-4 h-4 text-[var(--monday-yellow)]" />
            <span>Benefícios de ter uma equipe:</span>
          </h4>
          <ul className="text-sm text-muted-foreground space-y-1 text-left">
            <li>• Colaboração em tempo real</li>
            <li>• Comentários e feedback instantâneo</li>
            <li>• Atribuição de tarefas específicas</li>
            <li>• Transparência e accountability</li>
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
                <h1 className="text-3xl font-bold mb-2">Minha Equipe</h1>
                <p className="text-muted-foreground">
                  {hasMembers 
                    ? `Gerencie ${members.length} membros da sua equipe`
                    : "Convide e gerencie membros da sua equipe"
                  }
                </p>
              </div>
              
              {hasMembers && (
                <Button>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Convidar Membro
                </Button>
              )}
            </motion.div>
          </div>

          {!hasMembers ? (
            <EmptyTeamState />
          ) : (
            <>
              {/* Search and Filters */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-8"
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Membros da Equipe</CardTitle>
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            placeholder="Buscar membros..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 w-64"
                          />
                        </div>
                        <Button variant="outline">
                          Filtros
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>

              {/* Team Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total de Membros</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">8</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+2 este mês</span>
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Online Agora</CardTitle>
                    <Globe className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">6</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">75% da equipe</span>
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Tarefas Ativas</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">24</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-blue-600">3 por pessoa</span>
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Concluídas Hoje</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">12</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+50% vs ontem</span>
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Members Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {/* Sample members would be mapped here */}
                {[
                  { 
                    name: "Ana Silva", 
                    role: "Product Manager", 
                    status: "online", 
                    avatar: "", 
                    tasks: 5, 
                    completed: 3,
                    isAdmin: true
                  },
                  { 
                    name: "João Doe", 
                    role: "Developer", 
                    status: "online", 
                    avatar: "", 
                    tasks: 4, 
                    completed: 2,
                    isAdmin: false
                  },
                  { 
                    name: "Maria Rosa", 
                    role: "Designer", 
                    status: "away", 
                    avatar: "", 
                    tasks: 3, 
                    completed: 3,
                    isAdmin: false
                  }
                ].map((member, index) => (
                  <Card key={index} className="hover:shadow-soft transition-all duration-200">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <Avatar className="w-12 h-12">
                              <AvatarImage src={member.avatar} />
                              <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-blue)] text-white font-semibold">
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${
                              member.status === 'online' ? 'bg-green-500' : 
                              member.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                            }`} />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold">{member.name}</h4>
                              {member.isAdmin && (
                                <Crown className="w-4 h-4 text-[var(--monday-yellow)]" />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{member.role}</p>
                          </div>
                        </div>
                        
                        <Button variant="ghost" size="icon" className="w-8 h-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {/* Task Progress */}
                        <div>
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-muted-foreground">Tarefas</span>
                            <span className="font-medium">{member.completed}/{member.tasks}</span>
                          </div>
                          <div className="w-full bg-accent rounded-full h-2">
                            <div 
                              className="bg-[var(--monday-green)] h-2 rounded-full transition-all"
                              style={{ width: `${(member.completed / member.tasks) * 100}%` }}
                            />
                          </div>
                        </div>

                        {/* Status and Actions */}
                        <div className="flex items-center justify-between">
                          <Badge 
                            variant="secondary" 
                            className={
                              member.status === 'online' ? 'bg-green-100 text-green-700' :
                              member.status === 'away' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-gray-100 text-gray-700'
                            }
                          >
                            {member.status === 'online' ? 'Online' : 
                             member.status === 'away' ? 'Ausente' : 'Offline'}
                          </Badge>
                          
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="icon" className="w-8 h-8">
                              <Mail className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="w-8 h-8">
                              <Send className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Add Member Card */}
                <Card className="border-dashed border-2 hover:shadow-soft transition-all duration-200 cursor-pointer" onClick={handleInviteFirstMember}>
                  <CardContent className="flex flex-col items-center justify-center p-8 text-center min-h-[200px]">
                    <div className="w-12 h-12 bg-[var(--monday-blue)]/10 rounded-full flex items-center justify-center mb-4">
                      <UserPlus className="w-6 h-6 text-[var(--monday-blue)]" />
                    </div>
                    <h4 className="font-semibold mb-2">Convidar Membro</h4>
                    <p className="text-sm text-muted-foreground">
                      Adicione mais pessoas à sua equipe
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}