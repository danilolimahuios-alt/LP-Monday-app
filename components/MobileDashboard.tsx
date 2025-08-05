"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "./ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu,
  Search, 
  Bell, 
  UserPlus,
  Plus,
  Home, 
  Briefcase, 
  MessageCircle, 
  LayoutGrid, 
  BarChart3, 
  FileText, 
  FormInput, 
  Grid3X3,
  Settings,
  LogOut,
  Moon,
  Sun,
  X,
  Star,
  Clock,
  CheckSquare,
  TrendingUp,
  Calendar,
  Users,
  ArrowRight,
  Zap,
  Target,
  Globe,
  MoreVertical,
  ChevronDown
} from "lucide-react";
import { useAuth } from "./AuthContext";

interface MobileDashboardProps {
  isDark: boolean;
  onThemeToggle: () => void;
}

export function MobileDashboard({ isDark, onThemeToggle }: MobileDashboardProps) {
  const { user, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [activeMenuItem, setActiveMenuItem] = useState("home");
  const [activeBanners, setActiveBanners] = useState([
    { id: 1, type: "profile", title: "Complete seu perfil", description: "Adicione uma foto e mais informações", action: "Completar" },
    { id: 2, type: "notifications", title: "Ative as notificações", description: "Não perca nenhuma atualização importante", action: "Ativar" }
  ]);

  const dismissBanner = (bannerId: number) => {
    setActiveBanners(banners => banners.filter(banner => banner.id !== bannerId));
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const navigationItems = [
    { id: "home", icon: Home, label: "Home", color: "var(--monday-blue)" },
    { id: "work", icon: Briefcase, label: "Meu trabalho", color: "var(--monday-purple)" },
    { id: "chat", icon: MessageCircle, label: "Chat", color: "var(--monday-green)" },
    { id: "boards", icon: LayoutGrid, label: "Boards", color: "var(--monday-orange)" },
    { id: "dashboards", icon: BarChart3, label: "Dashboards", color: "var(--monday-yellow)" },
    { id: "workdocs", icon: FileText, label: "WorkDocs", color: "var(--monday-pink)" },
    { id: "workforms", icon: FormInput, label: "WorkForms", color: "var(--monday-blue)" },
    { id: "apps", icon: Grid3X3, label: "Apps", color: "var(--monday-purple)" },
  ];

  const recentProjects = [
    { id: 1, name: "Projeto Marketing", progress: 68, members: 5, color: "var(--monday-green)", dueDate: "2024-08-15" },
    { id: 2, name: "Design System", progress: 45, members: 3, color: "var(--monday-purple)", dueDate: "2024-08-20" },
    { id: 3, name: "Landing Page", progress: 92, members: 2, color: "var(--monday-blue)", dueDate: "2024-08-10" },
  ];

  const tasks = [
    { id: 1, title: "Revisar protótipo", status: "Em andamento", priority: "alta", assignee: "AS", color: "var(--monday-orange)" },
    { id: 2, title: "Atualizar documentação", status: "Pendente", priority: "média", assignee: "JD", color: "var(--monday-yellow)" },
    { id: 3, title: "Testar nova funcionalidade", status: "Concluído", priority: "baixa", assignee: "MR", color: "var(--monday-green)" },
    { id: 4, title: "Preparar apresentação", status: "Em andamento", priority: "alta", assignee: "LS", color: "var(--monday-blue)" },
  ];

  const quickActions = [
    { icon: Plus, label: "Novo Projeto", color: "var(--monday-green)" },
    { icon: Users, label: "Convidar Equipe", color: "var(--monday-blue)" },
    { icon: FileText, label: "Criar Board", color: "var(--monday-purple)" },
    { icon: MessageCircle, label: "Iniciar Chat", color: "var(--monday-yellow)" },
  ];

  const todayChecklist = [
    { task: "Reunião com cliente", completed: true },
    { task: "Revisar design", completed: true },
    { task: "Atualizar roadmap", completed: false },
    { task: "Preparar demo", completed: false },
  ];

  const languages = ["Português", "English", "Español", "Français"];

  const MobileHeader = () => (
    <header className="fixed top-0 left-0 right-0 h-16 bg-background/95 backdrop-blur-md border-b border-border z-50 px-4">
      <div className="flex items-center justify-between h-full">
        {/* Left: Menu + Logo */}
        <div className="flex items-center space-x-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 hover:bg-accent"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              {/* Accessibility Elements */}
              <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
              <SheetDescription className="sr-only">
                Acesse as principais funcionalidades do WorkFlow através deste menu lateral
              </SheetDescription>
              
              <div className="flex flex-col h-full">
                {/* Drawer Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] flex items-center justify-center mr-3">
                      <div className="w-4 h-4 bg-white rounded-sm"></div>
                    </div>
                    <span className="text-lg font-bold">WorkFlow</span>
                  </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-2">
                  {navigationItems.map((item) => (
                    <motion.div
                      key={item.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveMenuItem(item.id)}
                      className={`flex items-center w-full p-4 rounded-[16px] cursor-pointer transition-all duration-200 ${
                        activeMenuItem === item.id 
                          ? 'bg-accent border border-border' 
                          : 'hover:bg-accent/50'
                      }`}
                      style={{
                        backgroundColor: activeMenuItem === item.id ? `${item.color}15` : undefined,
                        borderColor: activeMenuItem === item.id ? `${item.color}30` : undefined,
                      }}
                    >
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                        style={{ 
                          backgroundColor: activeMenuItem === item.id ? item.color : `${item.color}15`,
                        }}
                      >
                        <item.icon 
                          className="w-6 h-6"
                          style={{ color: activeMenuItem === item.id ? 'white' : item.color }}
                        />
                      </div>
                      <span className="font-medium text-base">{item.label}</span>
                    </motion.div>
                  ))}
                  
                  {/* New Board Button */}
                  <div className="pt-4">
                    <Button
                      className="w-full h-14 bg-[var(--monday-green)] hover:bg-[var(--monday-green)]/90 text-white font-semibold text-base rounded-[16px]"
                    >
                      <Plus className="w-5 h-5 mr-3" />
                      Novo Board
                    </Button>
                  </div>
                </nav>

                {/* Drawer Footer */}
                <div className="p-4 border-t border-border space-y-3">
                  {/* Theme Toggle */}
                  <Button
                    variant="ghost"
                    onClick={onThemeToggle}
                    className="w-full h-12 justify-start text-base hover:bg-accent"
                  >
                    {isDark ? <Sun className="w-5 h-5 mr-3" /> : <Moon className="w-5 h-5 mr-3" />}
                    {isDark ? 'Modo Claro' : 'Modo Escuro'}
                  </Button>

                  {/* Settings */}
                  <Button
                    variant="ghost"
                    className="w-full h-12 justify-start text-base hover:bg-accent"
                  >
                    <Settings className="w-5 h-5 mr-3" />
                    Configurações
                  </Button>

                  {/* User Profile */}
                  <div className="flex items-center justify-between p-3 rounded-[16px] bg-accent/50">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white font-semibold">
                          {user?.email?.charAt(0).toUpperCase() || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">
                          {user?.user_metadata?.name || 'Usuário'}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleSignOut}
                      className="w-10 h-10 hover:bg-destructive/10 hover:text-destructive"
                    >
                      <LogOut className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo - only show when search not expanded */}
          <AnimatePresence>
            {!searchExpanded && (
              <motion.div
                initial={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="flex items-center overflow-hidden"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] flex items-center justify-center mr-2">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <span className="font-bold text-lg">WorkFlow</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Center: Search */}
        <div className="flex-1 max-w-xs mx-4">
          <div className="relative">
            <AnimatePresence>
              {searchExpanded ? (
                <motion.div
                  initial={{ width: 40 }}
                  animate={{ width: "100%" }}
                  exit={{ width: 40 }}
                  className="relative"
                >
                  <Input
                    type="text"
                    placeholder="Pesquisar..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-10 pl-10 pr-10 bg-input-background border border-border focus:border-[var(--monday-blue)] rounded-[12px]"
                    autoFocus
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setSearchExpanded(false);
                      setSearchQuery("");
                    }}
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 w-8 h-8"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ width: "100%" }}
                  animate={{ width: 40 }}
                  className="relative"
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSearchExpanded(true)}
                    className="w-10 h-10 hover:bg-accent"
                  >
                    <Search className="w-5 h-5" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-2">
          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="w-10 h-10 hover:bg-accent relative"
          >
            <Bell className="w-5 h-5" />
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs font-semibold bg-[var(--monday-orange)]"
            >
              3
            </Badge>
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="w-10 h-10 p-0 hover:bg-accent"
              >
                <Avatar className="w-8 h-8">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white text-xs font-semibold">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-2">
              <div className="flex items-center space-x-3 p-3 mb-2">
                <Avatar className="w-12 h-12">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white font-semibold">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">
                    {user?.user_metadata?.name || 'Usuário'}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {user?.email}
                  </p>
                </div>
              </div>
              
              <DropdownMenuSeparator />
              
              <DropdownMenuItem className="flex items-center space-x-3 p-3 rounded-lg h-12">
                <Settings className="w-5 h-5" />
                <span>Configurações</span>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator />
              
              <DropdownMenuItem 
                onClick={handleSignOut}
                className="flex items-center space-x-3 p-3 rounded-lg text-destructive focus:text-destructive h-12"
              >
                <LogOut className="w-5 h-5" />
                <span>Sair</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-background">
      <MobileHeader />
      
      {/* Main Content */}
      <main className="pt-16 pb-24">
        <div className="px-4 py-6 space-y-6">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            <div className="flex items-center space-x-3">
              <div className="text-3xl">👋</div>
              <h1 className="text-2xl sm:text-3xl font-bold">
                Olá, {user?.user_metadata?.name || 'Usuário'}!
              </h1>
            </div>
            <p className="text-base sm:text-lg text-muted-foreground">
              Orgulhe-se do que você fez hoje.
            </p>
          </motion.div>

          {/* Activation Banners */}
          {activeBanners.length > 0 && (
            <div className="space-y-4">
              {activeBanners.map((banner, index) => (
                <motion.div
                  key={banner.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border border-border shadow-soft rounded-[24px]">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-start justify-between space-x-4">
                        <div className="flex items-start space-x-4 flex-1">
                          <div 
                            className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `${banner.type === 'profile' ? 'var(--monday-blue)' : 'var(--monday-green)'}15` }}
                          >
                            {banner.type === 'profile' ? (
                              <Users className="w-6 h-6" style={{ color: 'var(--monday-blue)' }} />
                            ) : (
                              <Zap className="w-6 h-6" style={{ color: 'var(--monday-green)' }} />
                            )}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-sm sm:text-base">{banner.title}</h3>
                            <p className="text-xs sm:text-sm text-muted-foreground mt-1">{banner.description}</p>
                            <Button
                              className="mt-3 h-10 px-4 bg-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/90 text-white font-medium text-sm rounded-[12px]"
                            >
                              {banner.action}
                            </Button>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => dismissBanner(banner.id)}
                          className="w-8 h-8 hover:bg-accent text-muted-foreground hover:text-foreground flex-shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {/* Quick Actions - Stacked */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3"
          >
            <h2 className="text-lg font-semibold">Ações Rápidas</h2>
            <div className="space-y-3">
              {quickActions.map((action, index) => (
                <motion.div
                  key={action.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="border border-border shadow-soft hover:shadow-md transition-all duration-200 cursor-pointer rounded-[20px]">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <div 
                          className="w-12 h-12 rounded-2xl flex items-center justify-center"
                          style={{ backgroundColor: `${action.color}15` }}
                        >
                          <action.icon className="w-6 h-6" style={{ color: action.color }} />
                        </div>
                        <span className="font-medium text-base">{action.label}</span>
                        <ArrowRight className="w-5 h-5 text-muted-foreground ml-auto" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="border border-border shadow-soft rounded-[24px]">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <Star className="w-5 h-5 text-[var(--monday-yellow)]" />
                  <span>Projetos Recentes</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="p-4 rounded-2xl hover:bg-accent/50 transition-colors duration-200 cursor-pointer"
                  >
                    <div className="flex items-start space-x-4">
                      <div 
                        className="w-4 h-16 rounded-full flex-shrink-0"
                        style={{ backgroundColor: project.color }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-base">{project.name}</h4>
                        <div className="mt-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">Progresso</span>
                            <span className="text-sm font-medium">{project.progress}%</span>
                          </div>
                          <Progress value={project.progress} className="h-2" />
                        </div>
                        <div className="flex items-center justify-between mt-3 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{project.members} membros</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(project.dueDate).toLocaleDateString('pt-BR')}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Tasks in Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Card className="border border-border shadow-soft rounded-[24px]">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <CheckSquare className="w-5 h-5 text-[var(--monday-green)]" />
                  <span>Tarefas em Andamento</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {tasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                    className="p-4 rounded-2xl hover:bg-accent/30 transition-colors duration-200 cursor-pointer"
                  >
                    <div className="flex items-start space-x-4">
                      <div 
                        className="w-4 h-4 rounded flex-shrink-0 mt-1"
                        style={{ backgroundColor: task.color }}
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="font-medium text-sm sm:text-base">{task.title}</h5>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <Badge 
                            variant="secondary" 
                            className={`text-xs ${
                              task.status === 'Concluído' ? 'bg-[var(--monday-green)]/15 text-[var(--monday-green)]' :
                              task.status === 'Em andamento' ? 'bg-[var(--monday-blue)]/15 text-[var(--monday-blue)]' :
                              'bg-[var(--monday-yellow)]/15 text-[var(--monday-yellow)]'
                            }`}
                          >
                            {task.status}
                          </Badge>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
                              task.priority === 'alta' ? 'border-[var(--monday-orange)] text-[var(--monday-orange)]' :
                              task.priority === 'média' ? 'border-[var(--monday-yellow)] text-[var(--monday-yellow)]' :
                              'border-[var(--monday-green)] text-[var(--monday-green)]'
                            }`}
                          >
                            {task.priority}
                          </Badge>
                        </div>
                      </div>
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                          {task.assignee}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Today's Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Card className="border border-border shadow-soft rounded-[24px]">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <Clock className="w-5 h-5 text-[var(--monday-purple)]" />
                  <span>Checklist de Hoje</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {todayChecklist.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                    className="flex items-center space-x-4 p-3 rounded-xl hover:bg-accent/30 transition-colors cursor-pointer"
                  >
                    <div 
                      className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors duration-200 ${
                        item.completed 
                          ? 'bg-[var(--monday-green)] border-[var(--monday-green)] text-white' 
                          : 'border-border hover:border-[var(--monday-green)]'
                      }`}
                    >
                      {item.completed && <CheckSquare className="w-4 h-4" />}
                    </div>
                    <span className={`text-sm sm:text-base ${item.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                      {item.task}
                    </span>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Productivity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <Card className="border border-border shadow-soft rounded-[24px]">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <TrendingUp className="w-5 h-5 text-[var(--monday-orange)]" />
                  <span>Produtividade</span>
                </CardTitle>
                <CardDescription className="text-sm">Esta semana vs. semana anterior</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-accent/20 rounded-2xl">
                    <div>
                      <span className="text-sm text-muted-foreground">Tarefas completadas</span>
                      <p className="text-2xl font-bold text-[var(--monday-green)] mt-1">24</p>
                    </div>
                    <Target className="w-8 h-8 text-[var(--monday-green)]" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-accent/20 rounded-2xl">
                    <div>
                      <span className="text-sm text-muted-foreground">Projetos ativos</span>
                      <p className="text-2xl font-bold text-[var(--monday-blue)] mt-1">8</p>
                    </div>
                    <LayoutGrid className="w-8 h-8 text-[var(--monday-blue)]" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-accent/20 rounded-2xl">
                    <div>
                      <span className="text-sm text-muted-foreground">Tempo focado</span>
                      <p className="text-2xl font-bold text-[var(--monday-purple)] mt-1">32h</p>
                    </div>
                    <Clock className="w-8 h-8 text-[var(--monday-purple)]" />
                  </div>
                  <div className="p-4 bg-[var(--monday-green)]/10 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5 text-[var(--monday-green)]" />
                      <span className="font-medium text-[var(--monday-green)]">+18% esta semana</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>

      {/* Floating Action Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
        className="fixed bottom-6 right-4 z-40"
      >
        <Button
          size="icon"
          className="w-14 h-14 rounded-full bg-[var(--monday-green)] hover:bg-[var(--monday-green)]/90 text-white shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </motion.div>

      {/* Footer */}
      <footer className="bg-background border-t border-border p-4 space-y-4">
        {/* Language Selector */}
        <div className="flex justify-center">
          <div className="inline-flex items-center space-x-2 bg-accent/50 rounded-[16px] p-3 border border-border">
            <Globe className="w-4 h-4 text-muted-foreground" />
            <select 
              className="bg-transparent text-sm text-muted-foreground border-none outline-none cursor-pointer"
              defaultValue="Português"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          <a 
            href="#" 
            className="hover:text-foreground transition-colors py-3 px-4 rounded-lg hover:bg-accent/50 min-h-[44px] flex items-center"
          >
            Privacidade
          </a>
          <a 
            href="#" 
            className="hover:text-foreground transition-colors py-3 px-4 rounded-lg hover:bg-accent/50 min-h-[44px] flex items-center"
          >
            Termos
          </a>
          <a 
            href="#" 
            className="hover:text-foreground transition-colors py-3 px-4 rounded-lg hover:bg-accent/50 min-h-[44px] flex items-center"
          >
            Suporte
          </a>
        </div>

        {/* Status Badge */}
        <div className="flex justify-center">
          <Badge className="text-xs rounded-full bg-[var(--monday-green)]/15 text-[var(--monday-green)]">
            Sistema Online
          </Badge>
        </div>
      </footer>
    </div>
  );
}