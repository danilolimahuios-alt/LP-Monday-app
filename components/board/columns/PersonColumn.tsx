"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Button } from "../../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { Checkbox } from "../../ui/checkbox";
import { Input } from "../../ui/input";
import { motion } from "motion/react";
import { Plus, X, Search, User } from "lucide-react";

interface PersonColumnProps {
  value: string[];
  participants: Array<{
    id: string;
    name: string;
    avatar: string;
    email: string;
  }>;
  onChange: (value: string[]) => void;
}

export function PersonColumn({ value, participants, onChange }: PersonColumnProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const filteredParticipants = participants.filter(participant =>
    participant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    participant.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedParticipants = participants.filter(p => value.includes(p.id));

  const handleTogglePerson = (personId: string) => {
    if (value.includes(personId)) {
      onChange(value.filter(id => id !== personId));
    } else {
      onChange([...value, personId]);
    }
  };

  const handleRemovePerson = (personId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(value.filter(id => id !== personId));
  };

  if (value.length === 0) {
    return (
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-2 text-muted-foreground hover:text-foreground hover:bg-accent"
          >
            <User className="w-4 h-4 mr-2" />
            Atribuir
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-80 p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Atribuir Pessoas</h4>
              <span className="text-xs text-muted-foreground">
                {value.length} selecionada{value.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar pessoas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-9"
              />
            </div>

            <div className="max-h-48 overflow-y-auto space-y-2">
              {filteredParticipants.map((participant) => (
                <div
                  key={participant.id}
                  onClick={() => handleTogglePerson(participant.id)}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent cursor-pointer transition-colors"
                >
                  <Checkbox
                    checked={value.includes(participant.id)}
                    onChange={() => {}}
                    className="pointer-events-none"
                  />
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={participant.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white text-xs font-semibold">
                      {getInitials(participant.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm">{participant.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{participant.email}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div className="flex items-center space-x-1 cursor-pointer">
          <div className="flex -space-x-2">
            {selectedParticipants.slice(0, 3).map((participant) => (
              <motion.div
                key={participant.id}
                whileHover={{ scale: 1.1, zIndex: 10 }}
                className="relative group"
              >
                <Avatar className="w-8 h-8 border-2 border-background hover:border-[var(--monday-blue)] transition-colors">
                  <AvatarImage src={participant.avatar} />
                  <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white text-xs font-semibold">
                    {getInitials(participant.name)}
                  </AvatarFallback>
                </Avatar>
                
                {/* Remove button on hover */}
                <button
                  onClick={(e) => handleRemovePerson(participant.id, e)}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <X className="w-2 h-2" />
                </button>
              </motion.div>
            ))}
            
            {value.length > 3 && (
              <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                <span className="text-xs font-medium text-muted-foreground">
                  +{value.length - 3}
                </span>
              </div>
            )}
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            className="w-6 h-6 text-muted-foreground hover:text-[var(--monday-blue)]"
          >
            <Plus className="w-3 h-3" />
          </Button>
        </div>
      </PopoverTrigger>
      
      <PopoverContent align="start" className="w-80 p-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">Gerenciar Pessoas</h4>
            <span className="text-xs text-muted-foreground">
              {value.length} selecionada{value.length !== 1 ? 's' : ''}
            </span>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar pessoas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-9"
            />
          </div>

          <div className="max-h-48 overflow-y-auto space-y-2">
            {filteredParticipants.map((participant) => (
              <div
                key={participant.id}
                onClick={() => handleTogglePerson(participant.id)}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent cursor-pointer transition-colors"
              >
                <Checkbox
                  checked={value.includes(participant.id)}
                  onChange={() => {}}
                  className="pointer-events-none"
                />
                <Avatar className="w-8 h-8">
                  <AvatarImage src={participant.avatar} />
                  <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white text-xs font-semibold">
                    {getInitials(participant.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{participant.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{participant.email}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}