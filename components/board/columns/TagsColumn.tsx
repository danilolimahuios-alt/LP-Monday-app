"use client";

import { useState } from "react";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { motion } from "motion/react";
import { Plus, X, Tag } from "lucide-react";

interface TagsColumnProps {
  value: string[];
  onChange: (value: string[]) => void;
}

const predefinedTags = [
  { label: 'Marketing', color: 'var(--monday-blue)' },
  { label: 'Design', color: 'var(--monday-purple)' },
  { label: 'Desenvolvimento', color: 'var(--monday-green)' },
  { label: 'Teste', color: 'var(--monday-orange)' },
  { label: 'Pesquisa', color: 'var(--monday-yellow)' },
  { label: 'Social Media', color: 'var(--monday-pink)' },
  { label: 'Automação', color: 'var(--monday-blue)' },
  { label: 'E-mail', color: 'var(--monday-green)' },
  { label: 'Conversão', color: 'var(--monday-orange)' },
];

export function TagsColumn({ value, onChange }: TagsColumnProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [newTag, setNewTag] = useState('');

  const handleAddTag = (tag: string) => {
    if (tag && !value.includes(tag)) {
      onChange([...value, tag]);
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    onChange(value.filter(tag => tag !== tagToRemove));
  };

  const handleAddNewTag = () => {
    if (newTag.trim()) {
      handleAddTag(newTag.trim());
      setNewTag('');
    }
  };

  const getTagColor = (tag: string) => {
    const predefined = predefinedTags.find(t => t.label === tag);
    return predefined?.color || 'var(--monday-blue)';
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
            <Tag className="w-4 h-4 mr-2" />
            Tags
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-80 p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Adicionar Tags</h4>
            </div>
            
            <div className="flex space-x-2">
              <Input
                placeholder="Nova tag..."
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleAddNewTag();
                  }
                }}
                className="h-8"
              />
              <Button size="sm" onClick={handleAddNewTag} className="h-8 px-3">
                <Plus className="w-3 h-3" />
              </Button>
            </div>

            <div className="space-y-2">
              <h5 className="text-sm font-medium text-muted-foreground">Tags Sugeridas</h5>
              <div className="flex flex-wrap gap-2">
                {predefinedTags.map((tag) => (
                  <motion.div
                    key={tag.label}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      style={{ 
                        borderColor: tag.color,
                        color: tag.color
                      }}
                      onClick={() => handleAddTag(tag.label)}
                    >
                      {tag.label}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div className="flex flex-wrap gap-1 cursor-pointer">
          {value.slice(0, 2).map((tag) => (
            <motion.div
              key={tag}
              whileHover={{ scale: 1.05 }}
              className="group relative"
            >
              <Badge
                variant="outline"
                className="text-xs hover:opacity-80 transition-opacity pr-6"
                style={{ 
                  borderColor: getTagColor(tag),
                  color: getTagColor(tag)
                }}
              >
                {tag}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveTag(tag);
                  }}
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-2 h-2" />
                </button>
              </Badge>
            </motion.div>
          ))}
          
          {value.length > 2 && (
            <Badge variant="secondary" className="text-xs">
              +{value.length - 2}
            </Badge>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            className="w-5 h-5 text-muted-foreground hover:text-[var(--monday-blue)]"
          >
            <Plus className="w-3 h-3" />
          </Button>
        </div>
      </PopoverTrigger>
      
      <PopoverContent align="start" className="w-80 p-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">Gerenciar Tags</h4>
            <span className="text-xs text-muted-foreground">
              {value.length} tag{value.length !== 1 ? 's' : ''}
            </span>
          </div>
          
          <div className="flex space-x-2">
            <Input
              placeholder="Nova tag..."
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleAddNewTag();
                }
              }}
              className="h-8"
            />
            <Button size="sm" onClick={handleAddNewTag} className="h-8 px-3">
              <Plus className="w-3 h-3" />
            </Button>
          </div>

          {value.length > 0 && (
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-muted-foreground">Tags Atuais</h5>
              <div className="flex flex-wrap gap-2">
                {value.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="relative group pr-6"
                    style={{ 
                      borderColor: getTagColor(tag),
                      color: getTagColor(tag)
                    }}
                  >
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity"
                    >
                      <X className="w-2 h-2" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <h5 className="text-sm font-medium text-muted-foreground">Tags Disponíveis</h5>
            <div className="flex flex-wrap gap-2">
              {predefinedTags
                .filter(tag => !value.includes(tag.label))
                .map((tag) => (
                  <motion.div
                    key={tag.label}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      style={{ 
                        borderColor: tag.color,
                        color: tag.color
                      }}
                      onClick={() => handleAddTag(tag.label)}
                    >
                      {tag.label}
                    </Badge>
                  </motion.div>
                ))}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}