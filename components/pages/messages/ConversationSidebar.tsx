"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { motion } from "motion/react";
import { 
  Plus,
  Search,
  Hash,
  Lock
} from "lucide-react";
import { sampleChannels, sampleDirectMessages } from "./constants";

interface ConversationSidebarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function ConversationSidebar({ searchQuery, onSearchChange }: ConversationSidebarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <Card className="h-[calc(100vh-200px)]">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Conversas</CardTitle>
            <Button variant="ghost" size="icon" className="w-8 h-8">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar conversas..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {/* Channels */}
          <div className="space-y-1">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide px-2 py-1">
              Canais
            </h4>
            
            <div className="space-y-1">
              {sampleChannels.map((channel, index) => (
                <div 
                  key={index}
                  className={`flex items-center space-x-2 p-2 rounded-lg hover:bg-accent cursor-pointer ${
                    channel.isActive ? 'bg-accent' : ''
                  }`}
                >
                  {channel.icon === 'hash' ? (
                    <Hash className={`w-4 h-4 ${channel.isActive ? 'text-[var(--monday-blue)]' : 'text-muted-foreground'}`} />
                  ) : (
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  )}
                  <span className={`flex-1 text-sm ${channel.isActive ? 'font-medium' : ''}`}>
                    {channel.name}
                  </span>
                  {channel.unread > 0 && (
                    <Badge 
                      variant="secondary" 
                      className={`text-xs ${
                        channel.isActive ? 'bg-[var(--monday-blue)] text-white' : ''
                      }`}
                    >
                      {channel.unread}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Direct Messages */}
          <div className="space-y-1 pt-4">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide px-2 py-1">
              Mensagens Diretas
            </h4>
            
            <div className="space-y-1">
              {sampleDirectMessages.map((user, index) => (
                <div key={index} className="flex items-center space-x-2 p-2 rounded-lg hover:bg-accent cursor-pointer">
                  <div className="relative">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white text-xs">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border border-background ${
                      user.status === 'online' ? 'bg-green-500' : 
                      user.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                    }`} />
                  </div>
                  <span className="flex-1 text-sm">{user.name}</span>
                  {user.unread > 0 && (
                    <Badge variant="destructive" className="text-xs w-5 h-5 rounded-full p-0 flex items-center justify-center">
                      {user.unread}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}