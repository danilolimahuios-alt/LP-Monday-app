"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Badge } from "../ui/badge";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  Star, 
  MoreHorizontal, 
  Settings, 
  Share2, 
  Copy, 
  Archive, 
  Trash2,
  UserPlus,
  Download,
  Eye,
  EyeOff
} from "lucide-react";

interface BoardHeaderProps {
  boardData: {
    id: string;
    title: string;
    favorite: boolean;
    participants: Array<{
      id: string;
      name: string;
      avatar: string;
      email: string;
    }>;
  };
  onBackToDashboard: () => void;
  isMobile: boolean;
}

export function BoardHeader({ boardData, onBackToDashboard, isMobile }: BoardHeaderProps) {
  const [isFavorite, setIsFavorite] = useState(boardData.favorite);
  const [isPrivate, setIsPrivate] = useState(false);

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleTogglePrivacy = () => {
    setIsPrivate(!isPrivate);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (isMobile) {
    return (
      <header className="fixed top-0 left-0 right-0 h-16 bg-background/95 backdrop-blur-md border-b border-border z-50 px-4">
        <div className="flex items-center justify-between h-full">
          {/* Left: Back + Title */}
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBackToDashboard}
              className="w-10 h-10 hover:bg-accent flex-shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="font-semibold text-base truncate">{boardData.title}</h1>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center space-x-2">
            {/* Participants - Show max 3 */}
            <div className="flex -space-x-2">
              {boardData.participants.slice(0, 3).map((participant, index) => (
                <Avatar key={participant.id} className="w-8 h-8 border-2 border-background">
                  <AvatarImage src={participant.avatar} />
                  <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white text-xs font-semibold">
                    {getInitials(participant.name)}
                  </AvatarFallback>
                </Avatar>
              ))}
              {boardData.participants.length > 3 && (
                <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                  <span className="text-xs font-medium text-muted-foreground">
                    +{boardData.participants.length - 3}
                  </span>
                </div>
              )}
            </div>

            {/* Board Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="w-10 h-10 hover:bg-accent">
                  <MoreHorizontal className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 p-2">
                <DropdownMenuItem 
                  onClick={handleToggleFavorite}
                  className="flex items-center space-x-3 p-3 rounded-lg h-12"
                >
                  <Star className={`w-5 h-5 ${isFavorite ? 'fill-[var(--monday-yellow)] text-[var(--monday-yellow)]' : ''}`} />
                  <span>{isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}</span>
                </DropdownMenuItem>
                
                <DropdownMenuItem className="flex items-center space-x-3 p-3 rounded-lg h-12">
                  <UserPlus className="w-5 h-5" />
                  <span>Convidar pessoas</span>
                </DropdownMenuItem>
                
                <DropdownMenuItem className="flex items-center space-x-3 p-3 rounded-lg h-12">
                  <Share2 className="w-5 h-5" />
                  <span>Compartilhar board</span>
                </DropdownMenuItem>
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem className="flex items-center space-x-3 p-3 rounded-lg h-12">
                  <Settings className="w-5 h-5" />
                  <span>Configurações</span>
                </DropdownMenuItem>
                
                <DropdownMenuItem className="flex items-center space-x-3 p-3 rounded-lg h-12">
                  <Download className="w-5 h-5" />
                  <span>Exportar</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-background/95 backdrop-blur-md border-b border-border z-50 px-6">
      <div className="flex items-center justify-between h-full max-w-screen-2xl mx-auto">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBackToDashboard}
            className="w-10 h-10 hover:bg-accent"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl font-bold text-foreground">{boardData.title}</h1>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleToggleFavorite}
              className="p-1"
            >
              <Star 
                className={`w-5 h-5 transition-colors duration-200 ${
                  isFavorite 
                    ? 'fill-[var(--monday-yellow)] text-[var(--monday-yellow)]' 
                    : 'text-muted-foreground hover:text-[var(--monday-yellow)]'
                }`} 
              />
            </motion.button>
            
            {isPrivate && (
              <Badge variant="secondary" className="text-xs">
                <EyeOff className="w-3 h-3 mr-1" />
                Privado
              </Badge>
            )}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Participants */}
          <div className="flex items-center space-x-3">
            <div className="flex -space-x-3">
              {boardData.participants.map((participant, index) => (
                <motion.div
                  key={participant.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Avatar className="w-10 h-10 border-2 border-background hover:scale-110 transition-transform duration-200 cursor-pointer">
                    <AvatarImage src={participant.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white font-semibold">
                      {getInitials(participant.name)}
                    </AvatarFallback>
                  </Avatar>
                </motion.div>
              ))}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              className="h-10 px-4 text-[var(--monday-blue)] border-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/10"
              style={{ borderRadius: '12px' }}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Convidar
            </Button>
          </div>

          {/* Board Actions */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              className="h-10 px-4"
              style={{ borderRadius: '12px' }}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Compartilhar
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="w-10 h-10 hover:bg-accent">
                  <MoreHorizontal className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 p-2">
                <DropdownMenuItem 
                  onClick={handleTogglePrivacy}
                  className="flex items-center space-x-3 p-3 rounded-lg h-12"
                >
                  {isPrivate ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  <span>{isPrivate ? 'Tornar público' : 'Tornar privado'}</span>
                </DropdownMenuItem>
                
                <DropdownMenuItem className="flex items-center space-x-3 p-3 rounded-lg h-12">
                  <Copy className="w-5 h-5" />
                  <span>Duplicar board</span>
                </DropdownMenuItem>
                
                <DropdownMenuItem className="flex items-center space-x-3 p-3 rounded-lg h-12">
                  <Download className="w-5 h-5" />
                  <span>Exportar para Excel</span>
                </DropdownMenuItem>
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem className="flex items-center space-x-3 p-3 rounded-lg h-12">
                  <Settings className="w-5 h-5" />
                  <span>Configurações do board</span>
                </DropdownMenuItem>
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem className="flex items-center space-x-3 p-3 rounded-lg h-12">
                  <Archive className="w-5 h-5" />
                  <span>Arquivar board</span>
                </DropdownMenuItem>
                
                <DropdownMenuItem className="flex items-center space-x-3 p-3 rounded-lg h-12 text-destructive focus:text-destructive">
                  <Trash2 className="w-5 h-5" />
                  <span>Excluir board</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}