"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { motion } from "motion/react";
import { 
  Search, 
  Bell, 
  HelpCircle, 
  Globe, 
  Settings, 
  User, 
  LogOut,
  UserPlus,
  ChevronDown
} from "lucide-react";
import { useAuth } from "./AuthContext";

interface DashboardHeaderProps {
  sidebarWidth: number;
}

export function DashboardHeader({ sidebarWidth }: DashboardHeaderProps) {
  const { user, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationCount] = useState(3);

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <header 
      className="fixed top-0 right-0 h-16 bg-background/95 backdrop-blur-md border-b border-border z-30 flex items-center px-6"
      style={{ left: `${sidebarWidth}px` }}
    >
      <div className="flex items-center justify-between w-full max-w-screen-2xl mx-auto">
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl mr-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Pesquisar projetos, boards ou pessoas…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-12 pr-4 bg-input-background border border-border/50 focus:border-[var(--monday-blue)] transition-all duration-200 text-foreground placeholder:text-muted-foreground"
              style={{ borderRadius: '12px' }}
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-4">
          {/* Invite Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              className="h-9 px-4 bg-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/90 text-white font-medium border-0 shadow-sm hover:shadow-md transition-all duration-200"
              style={{ borderRadius: '12px' }}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Convidar
            </Button>
          </motion.div>

          {/* Help */}
          <Button
            variant="ghost"
            size="icon"
            className="w-9 h-9 hover:bg-accent text-muted-foreground hover:text-foreground"
            style={{ borderRadius: '8px' }}
          >
            <HelpCircle className="w-4 h-4" />
          </Button>

          {/* Language */}
          <Button
            variant="ghost"
            size="icon"
            className="w-9 h-9 hover:bg-accent text-muted-foreground hover:text-foreground"
            style={{ borderRadius: '8px' }}
          >
            <Globe className="w-4 h-4" />
          </Button>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="w-9 h-9 hover:bg-accent text-muted-foreground hover:text-foreground relative"
            style={{ borderRadius: '8px' }}
          >
            <Bell className="w-4 h-4" />
            {notificationCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs font-semibold bg-[var(--monday-orange)] hover:bg-[var(--monday-orange)]"
              >
                {notificationCount}
              </Badge>
            )}
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-9 px-2 hover:bg-accent flex items-center space-x-2"
                style={{ borderRadius: '12px' }}
              >
                <Avatar className="w-7 h-7">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white text-xs font-semibold">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-foreground max-w-24 truncate">
                  {user?.user_metadata?.name || 'Usuário'}
                </span>
                <ChevronDown className="w-3 h-3 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-2">
              <div className="flex items-center space-x-3 p-2 mb-2">
                <Avatar className="w-10 h-10">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white font-semibold">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {user?.user_metadata?.name || 'Usuário'}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {user?.email}
                  </p>
                </div>
              </div>
              
              <DropdownMenuSeparator />
              
              <DropdownMenuItem className="flex items-center space-x-2 p-2 rounded-lg">
                <User className="w-4 h-4" />
                <span>Meu Perfil</span>
              </DropdownMenuItem>
              
              <DropdownMenuItem className="flex items-center space-x-2 p-2 rounded-lg">
                <Settings className="w-4 h-4" />
                <span>Configurações</span>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator />
              
              <DropdownMenuItem 
                onClick={handleSignOut}
                className="flex items-center space-x-2 p-2 rounded-lg text-destructive focus:text-destructive"
              >
                <LogOut className="w-4 h-4" />
                <span>Sair</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}