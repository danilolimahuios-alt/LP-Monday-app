"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from "sonner@2.0.3";

interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  status: string;
  tasks: number;
  progress: number;
  createdAt: Date;
  icon: any;
}

interface Board {
  id: string;
  name: string;
  projectId?: string;
  createdAt: Date;
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  status: 'online' | 'away' | 'offline';
  joinedAt: Date;
}

interface Conversation {
  id: string;
  type: 'channel' | 'dm';
  name: string;
  participants: string[];
  unreadCount: number;
  lastMessage?: Date;
}

interface AppData {
  projects: Project[];
  boards: Board[];
  teamMembers: TeamMember[];
  conversations: Conversation[];
  tasks: any[];
}

interface AppDataContextValue {
  data: AppData;
  
  // Counters (computed from data)
  projectsCount: number;
  boardsCount: number;
  teamCount: number;
  messagesCount: number;
  tasksCount: number;
  
  // Actions
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  addBoard: (board: Omit<Board, 'id' | 'createdAt'>) => void;
  addTeamMember: (member: Omit<TeamMember, 'id' | 'joinedAt'>) => void;
  addConversation: (conversation: Omit<Conversation, 'id'>) => void;
  addTask: (task: any) => void;
  
  // Getters
  getRecentProjects: () => Project[];
  hasAnyData: () => boolean;
}

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return context;
}

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>({
    projects: [],
    boards: [],
    teamMembers: [],
    conversations: [],
    tasks: []
  });

  // Computed counters
  const projectsCount = data.projects.length;
  const boardsCount = data.boards.length;
  const teamCount = data.teamMembers.length;
  const messagesCount = data.conversations.reduce((total, conv) => total + conv.unreadCount, 0);
  const tasksCount = data.tasks.length;

  // Actions
  const addProject = (projectData: Omit<Project, 'id' | 'createdAt'>) => {
    const newProject: Project = {
      ...projectData,
      id: `project-${Date.now()}`,
      createdAt: new Date()
    };
    
    setData(prev => ({
      ...prev,
      projects: [...prev.projects, newProject]
    }));
    
    toast.success('Projeto criado com sucesso!', {
      description: `${newProject.name} foi adicionado ao seu workspace.`
    });
    
    return newProject;
  };

  const addBoard = (boardData: Omit<Board, 'id' | 'createdAt'>) => {
    const newBoard: Board = {
      ...boardData,
      id: `board-${Date.now()}`,
      createdAt: new Date()
    };
    
    setData(prev => ({
      ...prev,
      boards: [...prev.boards, newBoard]
    }));
    
    toast.success('Board criado com sucesso!', {
      description: `${newBoard.name} está pronto para uso.`
    });
    
    return newBoard;
  };

  const addTeamMember = (memberData: Omit<TeamMember, 'id' | 'joinedAt'>) => {
    const newMember: TeamMember = {
      ...memberData,
      id: `member-${Date.now()}`,
      joinedAt: new Date()
    };
    
    setData(prev => ({
      ...prev,
      teamMembers: [...prev.teamMembers, newMember]
    }));
    
    toast.success('Membro convidado!', {
      description: `${newMember.name} foi adicionado à equipe.`
    });
    
    return newMember;
  };

  const addConversation = (conversationData: Omit<Conversation, 'id'>) => {
    const newConversation: Conversation = {
      ...conversationData,
      id: `conv-${Date.now()}`
    };
    
    setData(prev => ({
      ...prev,
      conversations: [...prev.conversations, newConversation]
    }));
    
    const type = newConversation.type === 'channel' ? 'Canal' : 'Conversa';
    toast.success(`${type} criado!`, {
      description: `${newConversation.name} está disponível.`
    });
    
    return newConversation;
  };

  const addTask = (taskData: any) => {
    const newTask = {
      ...taskData,
      id: `task-${Date.now()}`,
      createdAt: new Date()
    };
    
    setData(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask]
    }));
    
    return newTask;
  };

  // Getters
  const getRecentProjects = (): Project[] => {
    return data.projects
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 5);
  };

  const hasAnyData = (): boolean => {
    return projectsCount > 0 || boardsCount > 0 || teamCount > 0 || tasksCount > 0;
  };

  // Load data from localStorage on mount (simple persistence)
  useEffect(() => {
    try {
      const savedData = localStorage.getItem('monday-app-data');
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        // Convert date strings back to Date objects
        const convertDates = (items: any[]) => {
          return items.map(item => ({
            ...item,
            createdAt: new Date(item.createdAt),
            joinedAt: item.joinedAt ? new Date(item.joinedAt) : undefined
          }));
        };

        setData({
          projects: convertDates(parsedData.projects || []),
          boards: convertDates(parsedData.boards || []),
          teamMembers: convertDates(parsedData.teamMembers || []),
          conversations: parsedData.conversations || [],
          tasks: convertDates(parsedData.tasks || [])
        });
      }
    } catch (error) {
      console.warn('Failed to load app data from localStorage:', error);
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('monday-app-data', JSON.stringify(data));
    } catch (error) {
      console.warn('Failed to save app data to localStorage:', error);
    }
  }, [data]);

  const contextValue: AppDataContextValue = {
    data,
    projectsCount,
    boardsCount,
    teamCount,
    messagesCount,
    tasksCount,
    addProject,
    addBoard,
    addTeamMember,
    addConversation,
    addTask,
    getRecentProjects,
    hasAnyData
  };

  return (
    <AppDataContext.Provider value={contextValue}>
      {children}
    </AppDataContext.Provider>
  );
}