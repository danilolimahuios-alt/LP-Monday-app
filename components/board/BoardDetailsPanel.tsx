"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner@2.0.3";
import { 
  X, 
  Calendar, 
  User, 
  MessageSquare, 
  Paperclip, 
  Clock,
  Eye,
  Heart,
  Share2,
  MoreHorizontal,
  Send,
  Smile,
  Link,
  Download,
  Edit3,
  Archive,
  Trash2,
  Upload,
  Star,
  Plus,
  CheckCircle,
  AlertCircle,
  UserPlus,
  FileText,
  Image as ImageIcon,
  Video,
  Music,
  Zap,
  GitBranch,
  Tag,
  Flag,
  Copy,
  ExternalLink,
  Bookmark,
  ThumbsUp,
  MessageCircle,
  Reply
} from "lucide-react";
import { BoardItem } from "../BoardScreen";
import { StatusColumn } from "./columns/StatusColumn";
import { PersonColumn } from "./columns/PersonColumn";
import { DateColumn } from "./columns/DateColumn";
import { TagsColumn } from "./columns/TagsColumn";

interface BoardDetailsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  item: BoardItem | null;
  onItemUpdate: (itemId: string, updates: Partial<BoardItem>) => void;
  boardData: any;
  isMobile: boolean;
}

interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  reactions: { emoji: string; count: number; users: string[] }[];
  replies?: Comment[];
}

interface Activity {
  id: string;
  type: 'status' | 'assignment' | 'comment' | 'file' | 'date' | 'priority' | 'created';
  action: string;
  details: string;
  author: string;
  timestamp: string;
  icon: typeof CheckCircle;
  color: string;
}

export function BoardDetailsPanel({ 
  isOpen, 
  onClose, 
  item, 
  onItemUpdate, 
  boardData,
  isMobile 
}: BoardDetailsPanelProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [newComment, setNewComment] = useState('');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedDescription, setEditedDescription] = useState<string | undefined>(undefined);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');

  if (!item) return null;

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done': return 'var(--monday-green)';
      case 'in-progress': return 'var(--monday-blue)';
      case 'stuck': return 'var(--monday-orange)';
      case 'pending': return 'var(--monday-yellow)';
      default: return 'var(--monday-blue)';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'done': return 'Concluído';
      case 'in-progress': return 'Em Andamento';
      case 'stuck': return 'Travado';
      case 'pending': return 'Pendente';
      default: return status;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'var(--monday-pink)';
      case 'high': return 'var(--monday-orange)';
      case 'medium': return 'var(--monday-yellow)';
      case 'low': return 'var(--monday-green)';
      default: return 'var(--monday-blue)';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'critical': return 'Crítico';
      case 'high': return 'Alto';
      case 'medium': return 'Médio';
      case 'low': return 'Baixo';
      default: return priority;
    }
  };

  const handleTitleEdit = () => {
    if (isEditingTitle && editedTitle.trim()) {
      onItemUpdate(item.id, { title: editedTitle.trim() });
      toast.success('Título atualizado com sucesso');
    }
    setIsEditingTitle(!isEditingTitle);
    if (!isEditingTitle) {
      setEditedTitle(item.title);
    }
  };

  const handleSaveDescription = () => {
    if (editedDescription !== undefined) {
      onItemUpdate(item.id, { description: editedDescription });
      setEditedDescription(undefined);
      toast.success('Descrição atualizada com sucesso');
    }
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const currentComments = item.comments || 0;
      onItemUpdate(item.id, { comments: currentComments + 1 });
      setNewComment('');
      toast.success('Comentário adicionado');
    }
  };

  const handleAddReply = (commentId: string) => {
    if (replyContent.trim()) {
      setReplyContent('');
      setReplyingTo(null);
      toast.success('Resposta adicionada');
    }
  };

  const handleReaction = (commentId: string, emoji: string) => {
    toast.success(`Reação ${emoji} adicionada`);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copiado para área de transferência');
  };

  const handleBookmark = () => {
    toast.success('Item favoritado');
  };

  // Sample enhanced comments data
  const comments: Comment[] = [
    {
      id: '1',
      author: 'Ana Silva',
      avatar: '',
      content: 'Acabei de revisar os materiais, ficaram excelentes! Podemos prosseguir com a aprovação. O design está muito alinhado com o briefing inicial.',
      timestamp: '2 horas atrás',
      reactions: [
        { emoji: '👍', count: 3, users: ['João Doe', 'Maria Rosa', 'Lucas Santos'] },
        { emoji: '❤️', count: 2, users: ['Pedro Costa', 'Carla Oliveira'] }
      ],
      replies: [
        {
          id: '1-1',
          author: 'João Doe',
          avatar: '',
          content: 'Concordo! Excelente trabalho da equipe.',
          timestamp: '1 hora atrás',
          reactions: [{ emoji: '👍', count: 1, users: ['Ana Silva'] }]
        }
      ]
    },
    {
      id: '2', 
      author: 'João Doe',
      avatar: '',
      content: 'Ótimo trabalho! Fiz algumas sugestões no Figma. Podem dar uma olhada quando tiverem um tempo? @maria.rosa',
      timestamp: '5 horas atrás',
      reactions: [
        { emoji: '👍', count: 1, users: ['Maria Rosa'] }
      ]
    },
    {
      id: '3',
      author: 'Maria Rosa',
      avatar: '',
      content: 'Upload dos arquivos finais concluído na pasta compartilhada. Versão final aprovada pelo cliente! 🎉',
      timestamp: '1 dia atrás',
      reactions: [
        { emoji: '🎉', count: 4, users: ['Ana Silva', 'João Doe', 'Lucas Santos', 'Pedro Costa'] },
        { emoji: '👏', count: 2, users: ['Carla Oliveira', 'Ana Silva'] }
      ]
    }
  ];

  // Enhanced activity log with more variety
  const activities: Activity[] = [
    {
      id: '1',
      type: 'status',
      action: 'alterou o status',
      details: 'de "Em Andamento" para "Concluído"',
      author: 'Ana Silva',
      timestamp: '1 hora atrás',
      icon: CheckCircle,
      color: 'var(--monday-green)'
    },
    {
      id: '2',
      type: 'file',
      action: 'adicionou arquivo',
      details: 'design-final-v2.figma (2.4 MB)',
      author: 'João Doe',
      timestamp: '3 horas atrás',
      icon: Paperclip,
      color: 'var(--monday-blue)'
    },
    {
      id: '3',
      type: 'assignment',
      action: 'atribuiu tarefa para',
      details: 'Maria Rosa e Pedro Costa',
      author: 'Ana Silva',
      timestamp: '4 horas atrás',
      icon: UserPlus,
      color: 'var(--monday-purple)'
    },
    {
      id: '4',
      type: 'comment',
      action: 'comentou',
      details: '"Aprovação final do cliente recebida"',
      author: 'Maria Rosa',
      timestamp: '6 horas atrás',
      icon: MessageSquare,
      color: 'var(--monday-orange)'
    },
    {
      id: '5',
      type: 'priority',
      action: 'alterou prioridade',
      details: 'de "Médio" para "Alto"',
      author: 'Lucas Santos',
      timestamp: '1 dia atrás',
      icon: Flag,
      color: 'var(--monday-yellow)'
    },
    {
      id: '6',
      type: 'date',
      action: 'alterou data de vencimento',
      details: 'para 15 de agosto',
      author: 'Ana Silva',
      timestamp: '2 dias atrás',
      icon: Calendar,
      color: 'var(--monday-pink)'
    }
  ];

  // Sample files with different types
  const files = [
    {
      id: '1',
      name: 'design-campanha-v3.figma',
      size: '2.4 MB',
      type: 'design',
      modified: '2 horas atrás',
      author: 'João Doe',
      icon: Edit3,
      color: 'var(--monday-blue)'
    },
    {
      id: '2',
      name: 'brief-projeto.pdf',
      size: '1.8 MB',
      type: 'document',
      modified: '1 dia atrás',
      author: 'Ana Silva',
      icon: FileText,
      color: 'var(--monday-green)'
    },
    {
      id: '3',
      name: 'apresentacao-cliente.pptx',
      size: '5.2 MB',
      type: 'presentation',
      modified: '2 dias atrás',
      author: 'Maria Rosa',
      icon: FileText,
      color: 'var(--monday-orange)'
    },
    {
      id: '4',
      name: 'mockup-mobile.png',
      size: '856 KB',
      type: 'image',
      modified: '3 dias atrás',
      author: 'Pedro Costa',
      icon: ImageIcon,
      color: 'var(--monday-purple)'
    }
  ];

  const assignedUsers = boardData.participants.filter((p: any) => 
    item.assignee.includes(p.id)
  );

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent 
        side="right" 
        className={`${isMobile ? 'w-full' : 'w-[700px]'} p-0 overflow-hidden`}
      >
        {/* Header */}
        <SheetHeader className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-10 p-6 pb-4">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0 pr-4">
              {isEditingTitle ? (
                <Input
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleTitleEdit();
                    if (e.key === 'Escape') {
                      setIsEditingTitle(false);
                      setEditedTitle(item.title);
                    }
                  }}
                  onBlur={handleTitleEdit}
                  className="text-xl font-semibold"
                  autoFocus
                />
              ) : (
                <SheetTitle 
                  className="text-xl font-semibold cursor-pointer hover:bg-accent/50 rounded-lg p-2 -m-2 transition-colors"
                  onClick={handleTitleEdit}
                >
                  {item.title}
                </SheetTitle>
              )}
              
              <div className="flex items-center space-x-2 mt-3">
                <StatusColumn
                  value={item.status}
                  onChange={(value) => onItemUpdate(item.id, { status: value })}
                  color={getStatusColor(item.status)}
                  label={getStatusLabel(item.status)}
                />
                
                <Badge
                  variant="outline"
                  className="font-medium border-2"
                  style={{ 
                    borderColor: getPriorityColor(item.priority),
                    color: getPriorityColor(item.priority)
                  }}
                >
                  {getPriorityLabel(item.priority)}
                </Badge>
                
                {item.tags.length > 0 && (
                  <div className="flex space-x-1">
                    {item.tags.slice(0, 2).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {item.tags.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{item.tags.length - 2}
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8" 
                onClick={handleBookmark}
              >
                <Star className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8"
                onClick={handleCopy}
              >
                <Copy className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="w-8 h-8">
                <Share2 className="w-4 h-4" />
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Edit3 className="w-4 h-4 mr-2" />
                    Editar item
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Copy className="w-4 h-4 mr-2" />
                    Duplicar
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Abrir em nova aba
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Archive className="w-4 h-4 mr-2" />
                    Arquivar
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Excluir
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <Button variant="ghost" size="icon" onClick={onClose} className="w-8 h-8">
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </SheetHeader>

        {/* Content with Tabs */}
        <div className="flex-1 h-[calc(100vh-140px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <div className="px-6 pt-4 border-b border-border">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview" className="text-sm">
                  <Eye className="w-4 h-4 mr-2" />
                  Visão Geral
                </TabsTrigger>
                <TabsTrigger value="comments" className="text-sm">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Comentários ({comments.length})
                </TabsTrigger>
                <TabsTrigger value="activity" className="text-sm">
                  <Clock className="w-4 h-4 mr-2" />
                  Atividade ({activities.length})
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Overview Tab */}
            <TabsContent value="overview" className="flex-1 m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-8">
                  {/* Main Properties */}
                  <div className="grid grid-cols-1 gap-6">
                    {/* Assignee */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-muted-foreground flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>Responsável</span>
                      </label>
                      <PersonColumn
                        value={item.assignee}
                        participants={boardData.participants}
                        onChange={(value) => onItemUpdate(item.id, { assignee: value })}
                      />
                    </div>

                    {/* Due Date */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-muted-foreground flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>Data de Vencimento</span>
                      </label>
                      <DateColumn
                        value={item.dueDate}
                        onChange={(value) => onItemUpdate(item.id, { dueDate: value })}
                      />
                    </div>

                    {/* Tags */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-muted-foreground flex items-center space-x-2">
                        <Tag className="w-4 h-4" />
                        <span>Tags</span>
                      </label>
                      <TagsColumn
                        value={item.tags}
                        onChange={(value) => onItemUpdate(item.id, { tags: value })}
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Description */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold flex items-center space-x-2">
                        <FileText className="w-4 h-4" />
                        <span>Descrição</span>
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditedDescription(item.description || '')}
                      >
                        <Edit3 className="w-4 h-4 mr-2" />
                        Editar
                      </Button>
                    </div>
                    
                    {editedDescription !== undefined ? (
                      <div className="space-y-3">
                        <Textarea
                          value={editedDescription}
                          onChange={(e) => setEditedDescription(e.target.value)}
                          placeholder="Adicione uma descrição detalhada..."
                          className="min-h-[120px] resize-none"
                        />
                        <div className="flex space-x-2">
                          <Button size="sm" onClick={handleSaveDescription}>
                            Salvar
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => setEditedDescription(undefined)}
                          >
                            Cancelar
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground p-4 bg-accent/30 rounded-lg border-l-4 border-l-accent">
                        {item.description || 'Nenhuma descrição fornecida. Clique em "Editar" para adicionar uma.'}
                      </div>
                    )}
                  </div>

                  <Separator />

                  {/* Files */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold flex items-center space-x-2">
                        <Paperclip className="w-4 h-4" />
                        <span>Arquivos ({files.length})</span>
                      </h3>
                      <Button variant="outline" size="sm">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload
                      </Button>
                    </div>
                    
                    {files.length > 0 ? (
                      <div className="space-y-3">
                        {files.map((file) => (
                          <motion.div
                            key={file.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center space-x-3 p-3 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors cursor-pointer group"
                          >
                            <div 
                              className="w-10 h-10 rounded-lg flex items-center justify-center"
                              style={{ backgroundColor: `${file.color}20` }}
                            >
                              <file.icon className="w-5 h-5" style={{ color: file.color }} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm">{file.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {file.size} • Por {file.author} • {file.modified}
                              </div>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                              <Button variant="ghost" size="icon" className="w-8 h-8">
                                <Download className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="w-8 h-8">
                                <ExternalLink className="w-4 h-4" />
                              </Button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Paperclip className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Nenhum arquivo anexado</p>
                        <Button variant="outline" size="sm" className="mt-3">
                          <Plus className="w-4 h-4 mr-2" />
                          Adicionar arquivo
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>

            {/* Comments Tab */}
            <TabsContent value="comments" className="flex-1 m-0">
              <div className="h-full flex flex-col">
                <ScrollArea className="flex-1">
                  <div className="p-6 space-y-6">
                    {/* Comments List */}
                    <AnimatePresence>
                      {comments.map((comment, index) => (
                        <motion.div
                          key={comment.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="space-y-3"
                        >
                          <div className="flex space-x-3">
                            <Avatar className="w-9 h-9">
                              <AvatarImage src={comment.avatar} />
                              <AvatarFallback className="bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] text-white text-sm font-semibold">
                                {getInitials(comment.author)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 space-y-2">
                              <div className="bg-accent/50 rounded-xl p-4 border border-border/50">
                                <div className="flex items-center space-x-2 mb-2">
                                  <span className="font-medium text-sm">{comment.author}</span>
                                  <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                                </div>
                                <p className="text-sm leading-relaxed">{comment.content}</p>
                              </div>
                              
                              {/* Reactions */}
                              <div className="flex items-center space-x-2">
                                {comment.reactions.map((reaction, reactionIndex) => (
                                  <button
                                    key={reactionIndex}
                                    onClick={() => handleReaction(comment.id, reaction.emoji)}
                                    className="flex items-center space-x-1 px-2 py-1 bg-accent/70 rounded-full hover:bg-accent transition-colors text-sm"
                                  >
                                    <span>{reaction.emoji}</span>
                                    <span className="text-xs text-muted-foreground">{reaction.count}</span>
                                  </button>
                                ))}
                                <Button variant="ghost" size="icon" className="w-7 h-7">
                                  <Smile className="w-4 h-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="w-7 h-7"
                                  onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                                >
                                  <Reply className="w-4 h-4" />
                                </Button>
                              </div>

                              {/* Reply input */}
                              {replyingTo === comment.id && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  className="flex space-x-3 mt-3"
                                >
                                  <Avatar className="w-7 h-7">
                                    <AvatarFallback className="bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] text-white text-xs font-semibold">
                                      EU
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1 space-y-2">
                                    <Textarea
                                      placeholder={`Responder para ${comment.author}...`}
                                      value={replyContent}
                                      onChange={(e) => setReplyContent(e.target.value)}
                                      className="min-h-[60px] resize-none text-sm"
                                    />
                                    <div className="flex space-x-2">
                                      <Button 
                                        size="sm" 
                                        onClick={() => handleAddReply(comment.id)}
                                        disabled={!replyContent.trim()}
                                        className="h-8"
                                      >
                                        Responder
                                      </Button>
                                      <Button 
                                        variant="outline" 
                                        size="sm" 
                                        onClick={() => setReplyingTo(null)}
                                        className="h-8"
                                      >
                                        Cancelar
                                      </Button>
                                    </div>
                                  </div>
                                </motion.div>
                              )}

                              {/* Replies */}
                              {comment.replies && comment.replies.length > 0 && (
                                <div className="ml-6 space-y-3 pt-3 border-l-2 border-accent pl-4">
                                  {comment.replies.map((reply) => (
                                    <div key={reply.id} className="flex space-x-3">
                                      <Avatar className="w-7 h-7">
                                        <AvatarImage src={reply.avatar} />
                                        <AvatarFallback className="bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-green)] text-white text-xs font-semibold">
                                          {getInitials(reply.author)}
                                        </AvatarFallback>
                                      </Avatar>
                                      <div className="flex-1">
                                        <div className="bg-accent/30 rounded-lg p-3 border border-border/30">
                                          <div className="flex items-center space-x-2 mb-1">
                                            <span className="font-medium text-sm">{reply.author}</span>
                                            <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
                                          </div>
                                          <p className="text-sm">{reply.content}</p>
                                        </div>
                                        {reply.reactions && reply.reactions.length > 0 && (
                                          <div className="flex items-center space-x-1 mt-2">
                                            {reply.reactions.map((reaction, idx) => (
                                              <button
                                                key={idx}
                                                className="flex items-center space-x-1 px-2 py-1 bg-accent/50 rounded-full hover:bg-accent transition-colors text-xs"
                                              >
                                                <span>{reaction.emoji}</span>
                                                <span className="text-xs text-muted-foreground">{reaction.count}</span>
                                              </button>
                                            ))}
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </ScrollArea>

                {/* Add Comment */}
                <div className="border-t border-border p-6">
                  <div className="flex space-x-3">
                    <Avatar className="w-9 h-9">
                      <AvatarFallback className="bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] text-white text-sm font-semibold">
                        EU
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-3">
                      <Textarea
                        placeholder="Adicione um comentário..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="min-h-[80px] resize-none"
                      />
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="icon" className="w-8 h-8">
                            <Smile className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="w-8 h-8">
                            <Paperclip className="w-4 h-4" />
                          </Button>
                        </div>
                        <Button 
                          size="sm" 
                          onClick={handleAddComment} 
                          disabled={!newComment.trim()}
                          className="bg-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/90"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Comentar
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity" className="flex-1 m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-4">
                  <div className="text-sm text-muted-foreground mb-6">
                    Histórico completo de todas as alterações neste item
                  </div>
                  
                  <div className="space-y-4">
                    {activities.map((activity, index) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-start space-x-4 p-3 rounded-lg hover:bg-accent/30 transition-colors"
                      >
                        <div 
                          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${activity.color}20` }}
                        >
                          <activity.icon 
                            className="w-4 h-4" 
                            style={{ color: activity.color }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm">
                            <span className="font-medium">{activity.author}</span>
                            <span className="text-muted-foreground"> {activity.action} </span>
                            <span className="font-medium">{activity.details}</span>
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {activity.timestamp}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="text-center py-8 text-muted-foreground border-t border-border">
                    <Clock className="w-6 h-6 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Fim do histórico de atividades</p>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}