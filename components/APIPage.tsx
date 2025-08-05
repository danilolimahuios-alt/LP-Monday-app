"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Code,
  Book,
  Zap,
  Shield,
  Globe,
  ArrowRight,
  Copy,
  CheckCircle,
  ExternalLink,
  Terminal,
  Database,
  Key,
  Webhook,
  Clock,
  Users,
  BarChart3,
  FileText,
  Settings,
  Play,
  Download,
  MessageSquare,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface Endpoint {
  method: string;
  path: string;
  description: string;
  example: string;
  response: string;
  category: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

const endpoints: Endpoint[] = [
  {
    method: 'GET',
    path: '/api/v1/projects',
    description: 'Lista todos os projetos do usuário',
    category: 'Projetos',
    example: `curl -X GET "https://api.projectflow.com/v1/projects" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`,
    response: `{
  "data": [
    {
      "id": "proj_12345",
      "name": "Website Redesign",
      "status": "active",
      "created_at": "2024-01-15T10:30:00Z",
      "team_size": 5
    }
  ],
  "pagination": {
    "page": 1,
    "per_page": 20,
    "total": 1
  }
}`
  },
  {
    method: 'POST',
    path: '/api/v1/projects',
    description: 'Cria um novo projeto',
    category: 'Projetos',
    example: `curl -X POST "https://api.projectflow.com/v1/projects" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "New Project",
    "description": "Project description",
    "template": "kanban"
  }'`,
    response: `{
  "data": {
    "id": "proj_67890",
    "name": "New Project",
    "status": "active",
    "created_at": "2024-01-20T14:25:00Z",
    "board_url": "https://app.projectflow.com/board/proj_67890"
  }
}`
  },
  {
    method: 'GET',
    path: '/api/v1/projects/{id}/tasks',
    description: 'Lista todas as tarefas de um projeto',
    category: 'Tarefas',
    example: `curl -X GET "https://api.projectflow.com/v1/projects/proj_12345/tasks" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`,
    response: `{
  "data": [
    {
      "id": "task_98765",
      "title": "Design homepage",
      "status": "in_progress",
      "assignee": "user_123",
      "due_date": "2024-01-25T00:00:00Z"
    }
  ]
}`
  },
  {
    method: 'POST',
    path: '/api/v1/webhooks',
    description: 'Configura um webhook para receber notificações',
    category: 'Webhooks',
    example: `curl -X POST "https://api.projectflow.com/v1/webhooks" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://your-app.com/webhook",
    "events": ["task.created", "task.updated"],
    "project_id": "proj_12345"
  }'`,
    response: `{
  "data": {
    "id": "webhook_456",
    "url": "https://your-app.com/webhook",
    "events": ["task.created", "task.updated"],
    "created_at": "2024-01-20T14:30:00Z"
  }
}`
  },
  {
    method: 'GET',
    path: '/api/v1/analytics/projects/{id}',
    description: 'Obtém métricas e analytics de um projeto',
    category: 'Analytics',
    example: `curl -X GET "https://api.projectflow.com/v1/analytics/projects/proj_12345" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`,
    response: `{
  "data": {
    "project_id": "proj_12345",
    "total_tasks": 45,
    "completed_tasks": 32,
    "active_users": 5,
    "completion_rate": 71.1,
    "avg_completion_time": "3.2 days"
  }
}`
  },
  {
    method: 'GET',
    path: '/api/v1/users/me',
    description: 'Obtém informações do usuário atual',
    category: 'Usuários',
    example: `curl -X GET "https://api.projectflow.com/v1/users/me" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`,
    response: `{
  "data": {
    "id": "user_123",
    "name": "João Silva",
    "email": "joao@empresa.com",
    "role": "admin",
    "created_at": "2023-12-01T10:00:00Z"
  }
}`
  }
];

const faqItems: FAQItem[] = [
  {
    question: "Como obtenho uma chave de API?",
    answer: "Você pode gerar chaves de API na seção 'Configurações > API' do seu dashboard. Cada chave pode ter permissões específicas e escopos definidos para maior segurança."
  },
  {
    question: "Existe limite de rate limiting?",
    answer: "Sim, temos limites de 1000 requisições por minuto para usuários gratuitos e 10.000 para planos pagos. Headers de rate limit são incluídos em todas as respostas."
  },
  {
    question: "A API é RESTful?",
    answer: "Sim, nossa API segue princípios REST com endpoints intuitivos, uso correto de métodos HTTP e códigos de status padronizados."
  },
  {
    question: "Vocês oferecem webhooks?",
    answer: "Sim! Configurar webhooks para receber notificações em tempo real sobre eventos como criação/atualização de tarefas, mudanças de status e mais."
  },
  {
    question: "Como funciona a autenticação?",
    answer: "Usamos Bearer tokens. Inclua sua chave API no header Authorization: 'Bearer YOUR_API_KEY' em todas as requisições."
  },
  {
    question: "Há SDKs disponíveis?",
    answer: "Sim, oferecemos SDKs oficiais para JavaScript/Node.js, Python, PHP e Go. SDKs para outras linguagens estão em desenvolvimento."
  },
  {
    question: "A API tem versionamento?",
    answer: "Sim, usamos versionamento via URL (/v1/, /v2/, etc.). Sempre comunicaremos mudanças breaking com antecedência e manteremos compatibilidade."
  },
  {
    question: "Posso usar a API em produção?",
    answer: "Absolutamente! Nossa API é estável e usada por milhares de aplicações em produção. Oferecemos SLA de 99.9% uptime para planos pagos."
  }
];

interface APIPageProps {
  onGetStarted: () => void;
}

export function APIPage({ onGetStarted }: APIPageProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const categories = [...new Set(endpoints.map(e => e.category))];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-purple)]/10 text-[var(--monday-purple)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Code className="w-4 h-4" />
              <span>API</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              API aberta para
              <br />
              <span className="text-gradient-primary">integrações personalizadas</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
              Construa integrações poderosas com nossa API REST completa. 
              Acesse todos os dados e funcionalidades do ProjectFlow programaticamente.
            </p>
          </motion.div>

          {/* API Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {[
              { icon: Zap, label: 'Endpoints', value: '50+' },
              { icon: Clock, label: 'Uptime', value: '99.9%' },
              { icon: Shield, label: 'Segurança', value: 'OAuth 2.0' },
              { icon: Globe, label: 'Requisições/mês', value: '10M+' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-[20px] shadow-soft flex items-center justify-center">
                  <stat.icon className="w-8 h-8 text-[var(--monday-purple)]" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Getting Started */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Como <span className="text-gradient-primary">começar</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Integre nossa API em minutos com estas instruções simples
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Obtenha sua API Key',
                description: 'Gere uma chave de API nas configurações do seu dashboard',
                icon: Key,
                color: 'var(--monday-green)',
                code: `// Configure sua chave API
const API_KEY = 'your_api_key_here';
const BASE_URL = 'https://api.projectflow.com/v1';`
              },
              {
                step: '2',
                title: 'Faça sua primeira requisição',
                description: 'Teste a conexão listando seus projetos',
                icon: Terminal,
                color: 'var(--monday-blue)',
                code: `fetch(\`\${BASE_URL}/projects\`, {
  headers: {
    'Authorization': \`Bearer \${API_KEY}\`,
    'Content-Type': 'application/json'
  }
}).then(res => res.json());`
              },
              {
                step: '3',
                title: 'Configure webhooks',
                description: 'Receba notificações em tempo real de mudanças',
                icon: Webhook,
                color: 'var(--monday-purple)',
                code: `// Configure webhook para eventos
const webhook = {
  url: 'https://sua-app.com/webhook',
  events: ['task.created', 'task.updated']
};`
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="h-full hover:shadow-soft-lg transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      <div 
                        className="w-12 h-12 rounded-[16px] flex items-center justify-center mr-4 relative"
                        style={{ backgroundColor: `${step.color}15` }}
                      >
                        <step.icon className="w-6 h-6" style={{ color: step.color }} />
                        <div 
                          className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold"
                          style={{ backgroundColor: step.color }}
                        >
                          {step.step}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6">{step.description}</p>
                    
                    {/* Code Example */}
                    <div className="relative">
                      <pre className="bg-[var(--gray-light)] p-4 rounded-[12px] text-sm overflow-x-auto">
                        <code className="text-foreground">{step.code}</code>
                      </pre>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(step.code, `step-${index}`)}
                        className="absolute top-2 right-2 h-8 w-8 p-0"
                      >
                        {copiedCode === `step-${index}` ? (
                          <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* API Endpoints */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Endpoints <span className="text-gradient-primary">principais</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore nossos endpoints mais utilizados com exemplos práticos
            </p>
          </motion.div>

          <Tabs defaultValue={categories[0]} className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category} className="text-sm">
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {categories.map((category) => (
              <TabsContent key={category} value={category}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {endpoints
                    .filter(endpoint => endpoint.category === category)
                    .map((endpoint, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <Card className="h-full">
                          <CardContent className="p-6">
                            {/* Method and Path */}
                            <div className="flex items-center mb-4">
                              <Badge 
                                className={`mr-3 ${
                                  endpoint.method === 'GET' ? 'bg-[var(--monday-green)]/10 text-[var(--monday-green)]' :
                                  endpoint.method === 'POST' ? 'bg-[var(--monday-blue)]/10 text-[var(--monday-blue)]' :
                                  'bg-[var(--monday-purple)]/10 text-[var(--monday-purple)]'
                                }`}
                              >
                                {endpoint.method}
                              </Badge>
                              <code className="text-sm bg-[var(--gray-light)] px-2 py-1 rounded">
                                {endpoint.path}
                              </code>
                            </div>

                            <p className="text-muted-foreground mb-6">
                              {endpoint.description}
                            </p>

                            {/* Request Example */}
                            <div className="mb-6">
                              <h4 className="text-sm font-semibold text-foreground mb-3">Exemplo de Requisição:</h4>
                              <div className="relative">
                                <pre className="bg-[var(--gray-light)] p-4 rounded-[12px] text-xs overflow-x-auto">
                                  <code className="text-foreground">{endpoint.example}</code>
                                </pre>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => copyToClipboard(endpoint.example, `req-${index}`)}
                                  className="absolute top-2 right-2 h-8 w-8 p-0"
                                >
                                  {copiedCode === `req-${index}` ? (
                                    <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                                  ) : (
                                    <Copy className="w-4 h-4" />
                                  )}
                                </Button>
                              </div>
                            </div>

                            {/* Response Example */}
                            <div>
                              <h4 className="text-sm font-semibold text-foreground mb-3">Exemplo de Resposta:</h4>
                              <div className="relative">
                                <pre className="bg-[var(--gray-light)] p-4 rounded-[12px] text-xs overflow-x-auto">
                                  <code className="text-foreground">{endpoint.response}</code>
                                </pre>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => copyToClipboard(endpoint.response, `res-${index}`)}
                                  className="absolute top-2 right-2 h-8 w-8 p-0"
                                >
                                  {copiedCode === `res-${index}` ? (
                                    <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                                  ) : (
                                    <Copy className="w-4 h-4" />
                                  )}
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* SDK Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              SDKs <span className="text-gradient-primary">oficiais</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Acelere o desenvolvimento com nossos SDKs oficiais
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'JavaScript/Node.js', icon: '📦', command: 'npm install projectflow-sdk' },
              { name: 'Python', icon: '🐍', command: 'pip install projectflow-python' },
              { name: 'PHP', icon: '🐘', command: 'composer require projectflow/sdk' },
              { name: 'Go', icon: '🐹', command: 'go get github.com/projectflow/go-sdk' }
            ].map((sdk, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-soft-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{sdk.icon}</div>
                    <h3 className="font-semibold text-foreground mb-3">{sdk.name}</h3>
                    <code className="text-xs bg-[var(--gray-light)] px-2 py-1 rounded block">
                      {sdk.command}
                    </code>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              <span className="text-gradient-primary">FAQ</span> Técnico
            </h2>
            <p className="text-xl text-muted-foreground">
              Respostas para as dúvidas mais frequentes de desenvolvedores
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                      className="w-full text-left p-6 hover:bg-[var(--gray-light)] transition-colors duration-200 flex items-center justify-between"
                    >
                      <span className="font-semibold text-foreground pr-4">{item.question}</span>
                      {expandedFAQ === index ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      )}
                    </button>
                    {expandedFAQ === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-6"
                      >
                        <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-[var(--monday-blue)]/5 via-[var(--monday-purple)]/5 to-[var(--monday-green)]/5 border-border rounded-[32px] shadow-soft-lg overflow-hidden">
              <CardContent className="p-12 text-center relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="grid grid-cols-12 grid-rows-8 w-full h-full">
                    {[...Array(96)].map((_, i) => (
                      <div key={i} className="border border-[var(--monday-purple)]" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] rounded-full flex items-center justify-center">
                    <Code className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Pronto para começar a
                    <br />
                    <span className="text-gradient-primary">desenvolver?</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Acesse nossa documentação completa ou solicite acesso à API para começar 
                    sua integração hoje mesmo.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                    <Button 
                      size="lg"
                      className="bg-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/90 text-white shadow-soft px-8 py-4 text-lg rounded-[16px]"
                    >
                      <Book className="w-5 h-5 mr-2" />
                      Acessar documentação completa
                      <ExternalLink className="w-5 h-5 ml-2" />
                    </Button>
                    
                    <Button 
                      variant="outline"
                      size="lg"
                      onClick={onGetStarted}
                      className="border-2 border-[var(--monday-purple)] text-[var(--monday-purple)] hover:bg-[var(--monday-purple)] hover:text-white px-8 py-4 text-lg rounded-[16px]"
                    >
                      <Key className="w-5 h-5 mr-2" />
                      Solicitar acesso à API
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>

                  {/* Feature Highlights */}
                  <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-[var(--monday-green)]" />
                      <span>OAuth 2.0</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-[var(--monday-blue)]" />
                      <span>99.9% uptime</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-4 h-4 text-[var(--monday-purple)]" />
                      <span>Suporte dedicado</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}