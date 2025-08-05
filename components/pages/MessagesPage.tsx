"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { motion } from "motion/react";
import { 
  Hash,
  Plus
} from "lucide-react";
import { EmptyMessagesState } from "./messages/EmptyMessagesState";
import { ConversationSidebar } from "./messages/ConversationSidebar";
import { ChatArea } from "./messages/ChatArea";

interface MessagesPageProps {
  sidebarWidth: number;
}

export function MessagesPage({ sidebarWidth }: MessagesPageProps) {
  const [hasConversations, setHasConversations] = useState(false); // Start empty
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');

  const handleCreateFirstChannel = () => {
    // This would create the first channel
    setHasConversations(true);
    console.log('Create first channel');
  };

  const handleStartDirectMessage = () => {
    // This would start a DM
    console.log('Start direct message');
  };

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
                <h1 className="text-3xl font-bold mb-2">Mensagens</h1>
                <p className="text-muted-foreground">
                  {hasConversations 
                    ? "Mantenha-se conectado com sua equipe"
                    : "Comunique-se em tempo real com sua equipe"
                  }
                </p>
              </div>
              
              {hasConversations && (
                <div className="flex items-center space-x-2">
                  <Button variant="outline">
                    <Hash className="w-4 h-4 mr-2" />
                    Novo Canal
                  </Button>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Nova Conversa
                  </Button>
                </div>
              )}
            </motion.div>
          </div>

          {!hasConversations ? (
            <EmptyMessagesState 
              onCreateFirstChannel={handleCreateFirstChannel}
              onStartDirectMessage={handleStartDirectMessage}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar - Conversations List */}
              <div className="lg:col-span-1">
                <ConversationSidebar 
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              </div>

              {/* Main Chat Area */}
              <div className="lg:col-span-3">
                <ChatArea 
                  newMessage={newMessage}
                  onNewMessageChange={setNewMessage}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}