"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { motion, AnimatePresence } from "motion/react";
import { useAppData } from "./AppDataContext";
import { 
  X, 
  ArrowRight, 
  ArrowLeft,
  Folder,
  Target,
  Users,
  Calendar,
  Zap,
  Sparkles,
  CheckCircle,
  Plus
} from "lucide-react";

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProjectCreated: (project: any) => void;
}

type ProjectStep = 'basic' | 'details' | 'team' | 'complete';

interface ProjectData {
  name: string;
  description: string;
  color: string;
  template: string;
  goals: string[];
  teamSize: string;
  deadline: string;
}

const projectTemplates = [
  {
    id: 'marketing',
    name: 'Campanha de Marketing',
    description: 'Planeje e execute campanhas de marketing',
    icon: Target,
    color: 'var(--monday-orange)',
    defaultGoals: ['Aumentar engajamento', 'Gerar leads', 'Melhorar brand awareness']
  },
  {
    id: 'product',
    name: 'Desenvolvimento de Produto',
    description: 'Gerencie o ciclo de vida do produto',
    icon: Zap,
    color: 'var(--monday-blue)',
    defaultGoals: ['MVP funcional', 'Testes de usabilidade', 'Launch do produto']
  },
  {
    id: 'content',
    name: 'Produção de Conteúdo',
    description: 'Crie e publique conteúdo consistentemente',
    icon: Sparkles,
    color: 'var(--monday-purple)',
    defaultGoals: ['Calendário editorial', 'Conteúdo semanal', 'Engajamento crescente']
  },
  {
    id: 'event',
    name: 'Organização de Eventos',
    description: 'Planeje eventos do início ao fim',
    icon: Calendar,
    color: 'var(--monday-green)',
    defaultGoals: ['Planejamento completo', 'Gestão de fornecedores', 'Evento bem-sucedido']
  }
];

const projectColors = [
  { name: 'Azul', value: 'var(--monday-blue)' },
  { name: 'Verde', value: 'var(--monday-green)' },
  { name: 'Roxo', value: 'var(--monday-purple)' },
  { name: 'Laranja', value: 'var(--monday-orange)' },
  { name: 'Rosa', value: 'var(--monday-pink)' },
  { name: 'Amarelo', value: 'var(--monday-yellow)' }
];

export function NewProjectModal({ isOpen, onClose, onProjectCreated }: NewProjectModalProps) {
  const { addProject } = useAppData();
  const [currentStep, setCurrentStep] = useState<ProjectStep>('basic');
  const [isCreating, setIsCreating] = useState(false);
  const [projectData, setProjectData] = useState<ProjectData>({
    name: '',
    description: '',
    color: 'var(--monday-blue)',
    template: '',
    goals: [],
    teamSize: '',
    deadline: ''
  });

  const resetModal = () => {
    setCurrentStep('basic');
    setIsCreating(false);
    setProjectData({
      name: '',
      description: '',
      color: 'var(--monday-blue)',
      template: '',
      goals: [],
      teamSize: '',
      deadline: ''
    });
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const handleNext = () => {
    switch (currentStep) {
      case 'basic':
        setCurrentStep('details');
        break;
      case 'details':
        setCurrentStep('team');
        break;
      case 'team':
        handleCreateProject();
        break;
    }
  };

  const handleBack = () => {
    switch (currentStep) {
      case 'details':
        setCurrentStep('basic');
        break;
      case 'team':
        setCurrentStep('details');
        break;
      case 'complete':
        handleClose();
        break;
    }
  };

  const handleTemplateSelect = (template: typeof projectTemplates[0]) => {
    setProjectData(prev => ({
      ...prev,
      template: template.id,
      color: template.color,
      goals: [...template.defaultGoals]
    }));
  };

  const addGoal = (goal: string) => {
    if (goal.trim() && !projectData.goals.includes(goal.trim())) {
      setProjectData(prev => ({
        ...prev,
        goals: [...prev.goals, goal.trim()]
      }));
    }
  };

  const removeGoal = (goalToRemove: string) => {
    setProjectData(prev => ({
      ...prev,
      goals: prev.goals.filter(goal => goal !== goalToRemove)
    }));
  };

  const handleCreateProject = async () => {
    setIsCreating(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const selectedTemplate = projectTemplates.find(t => t.id === projectData.template);
      
      const newProject = addProject({
        name: projectData.name,
        description: projectData.description,
        color: projectData.color,
        status: 'active',
        tasks: 0,
        progress: 0,
        icon: selectedTemplate?.icon || Folder
      });
      
      setCurrentStep('complete');
      
      // Auto-close after showing success
      setTimeout(() => {
        onProjectCreated(newProject);
        handleClose();
      }, 2000);
      
    } catch (error) {
      console.error('Failed to create project:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 'basic':
        return projectData.name.trim().length > 0;
      case 'details':
        return projectData.template !== '';
      case 'team':
        return true; // Team step is optional
      default:
        return false;
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case 'basic':
        return 'Configure as informações básicas do seu projeto';
      case 'details':
        return 'Escolha um template e defina o escopo do projeto';
      case 'team':
        return 'Configure objetivos e estrutura da equipe';
      case 'complete':
        return 'Projeto criado com sucesso';
      default:
        return 'Criação de novo projeto';
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'basic':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] rounded-[16px] flex items-center justify-center mb-4">
                <Folder className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Informações Básicas</h3>
              <p className="text-muted-foreground">Vamos começar com o nome e descrição do seu projeto.</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="project-name">Nome do Projeto</Label>
                <Input
                  id="project-name"
                  placeholder="Ex: Campanha de Verão 2024"
                  value={projectData.name}
                  onChange={(e) => setProjectData(prev => ({ ...prev, name: e.target.value }))}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="project-description">Descrição (Opcional)</Label>
                <Textarea
                  id="project-description"
                  placeholder="Descreva brevemente os objetivos e escopo do projeto..."
                  value={projectData.description}
                  onChange={(e) => setProjectData(prev => ({ ...prev, description: e.target.value }))}
                  className="mt-1 min-h-[80px] resize-none"
                />
              </div>

              <div>
                <Label>Cor do Projeto</Label>
                <div className="flex space-x-2 mt-2">
                  {projectColors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setProjectData(prev => ({ ...prev, color: color.value }))}
                      className={`w-8 h-8 rounded-full transition-all duration-200 ${
                        projectData.color === color.value
                          ? 'ring-2 ring-offset-2 ring-foreground scale-110'
                          : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'details':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-[16px] flex items-center justify-center mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Escolha um Template</h3>
              <p className="text-muted-foreground">Selecione um template que melhor se adequa ao seu projeto.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectTemplates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => handleTemplateSelect(template)}
                  className={`p-4 border-2 rounded-[16px] cursor-pointer transition-all duration-200 hover:shadow-soft ${
                    projectData.template === template.id
                      ? 'border-foreground bg-accent'
                      : 'border-border hover:border-accent'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${template.color}20` }}
                    >
                      <template.icon className="w-5 h-5" style={{ color: template.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm mb-1">{template.name}</h4>
                      <p className="text-xs text-muted-foreground">{template.description}</p>
                    </div>
                  </div>
                  
                  {projectData.template === template.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-3 pt-3 border-t border-border"
                    >
                      <p className="text-xs text-muted-foreground mb-2">Objetivos sugeridos:</p>
                      <div className="flex flex-wrap gap-1">
                        {template.defaultGoals.map((goal, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {goal}
                          </Badge>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'team':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[var(--monday-purple)] to-[var(--monday-pink)] rounded-[16px] flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Configuração da Equipe</h3>
              <p className="text-muted-foreground">Defina metas e configure sua equipe (opcional).</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Objetivos do Projeto</Label>
                <div className="flex flex-wrap gap-2 mt-2 mb-2">
                  {projectData.goals.map((goal, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {goal}
                      <button
                        onClick={() => removeGoal(goal)}
                        className="ml-2 text-xs hover:text-destructive"
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Adicionar objetivo..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        addGoal(e.currentTarget.value);
                        e.currentTarget.value = '';
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={(e) => {
                      const input = e.currentTarget.parentElement?.querySelector('input');
                      if (input) {
                        addGoal(input.value);
                        input.value = '';
                      }
                    }}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="team-size">Tamanho da Equipe</Label>
                  <Input
                    id="team-size"
                    placeholder="Ex: 5 pessoas"
                    value={projectData.teamSize}
                    onChange={(e) => setProjectData(prev => ({ ...prev, teamSize: e.target.value }))}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="deadline">Prazo Estimado</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={projectData.deadline}
                    onChange={(e) => setProjectData(prev => ({ ...prev, deadline: e.target.value }))}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'complete':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 mx-auto bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-full flex items-center justify-center mb-6"
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>
            
            <h3 className="text-2xl font-bold mb-2">Projeto Criado! 🎉</h3>
            <p className="text-muted-foreground mb-4">
              <strong>{projectData.name}</strong> foi criado com sucesso.
            </p>
            <p className="text-sm text-muted-foreground">
              Redirecionando para o dashboard...
            </p>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="border-b pb-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl">
              {currentStep === 'complete' ? 'Sucesso!' : 'Criar Novo Projeto'}
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="w-6 h-6"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <DialogDescription className="text-muted-foreground">
            {getStepDescription()}
          </DialogDescription>
          
          {currentStep !== 'complete' && (
            <div className="flex items-center space-x-2 mt-4">
              {['basic', 'details', 'team'].map((step, index) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200 ${
                      currentStep === step
                        ? 'bg-primary text-primary-foreground'
                        : ['basic', 'details', 'team'].indexOf(currentStep) > index
                        ? 'bg-green-500 text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {['basic', 'details', 'team'].indexOf(currentStep) > index ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  {index < 2 && (
                    <div
                      className={`w-12 h-0.5 mx-2 transition-all duration-200 ${
                        ['basic', 'details', 'team'].indexOf(currentStep) > index
                          ? 'bg-green-500'
                          : 'bg-muted'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </DialogHeader>

        <div className="overflow-y-auto max-h-[60vh] p-6">
          <AnimatePresence mode="wait">
            {renderStepContent()}
          </AnimatePresence>
        </div>

        {currentStep !== 'complete' && (
          <div className="flex items-center justify-between border-t pt-4">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 'basic'}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>

            <Button
              onClick={handleNext}
              disabled={!canProceed() || isCreating}
              className="bg-gradient-to-r from-[var(--monday-blue)] to-[var(--monday-purple)] text-white"
            >
              {isCreating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Criando...
                </>
              ) : currentStep === 'team' ? (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Criar Projeto
                </>
              ) : (
                <>
                  Próximo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}