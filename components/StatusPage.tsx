"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Shield,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock,
  Activity,
  Server,
  Cloud,
  Zap,
  Globe,
  Database,
  Wifi,
  AlertCircle,
  ExternalLink,
  Calendar,
  TrendingUp,
  BarChart3,
  RefreshCw,
  ArrowRight,
  MessageSquare,
  Bug,
  Sparkles,
  Timer,
  Users,
  Gauge
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

type ServiceStatus = 'operational' | 'degraded' | 'outage' | 'maintenance';

interface SystemService {
  id: string;
  name: string;
  description: string;
  status: ServiceStatus;
  uptime: number;
  responseTime: number;
  icon: React.ElementType;
  lastChecked: string;
  region?: string;
}

interface Incident {
  id: string;
  title: string;
  description: string;
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  severity: 'low' | 'medium' | 'high' | 'critical';
  startTime: string;
  endTime?: string;
  updates: {
    time: string;
    message: string;
    status: string;
  }[];
  affectedServices: string[];
}

interface Metric {
  name: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
  color: string;
}

const systemServices: SystemService[] = [
  {
    id: 'api',
    name: 'API Principal',
    description: 'Endpoints REST para aplicações',
    status: 'operational',
    uptime: 99.98,
    responseTime: 245,
    icon: Server,
    lastChecked: '30 segundos atrás',
    region: 'São Paulo'
  },
  {
    id: 'platform',
    name: 'Plataforma Web',
    description: 'Interface principal do ProjectFlow',
    status: 'operational',
    uptime: 99.95,
    responseTime: 312,
    icon: Globe,
    lastChecked: '45 segundos atrás',
    region: 'Global'
  },
  {
    id: 'database',
    name: 'Banco de Dados',
    description: 'Armazenamento e persistência',
    status: 'operational',
    uptime: 99.99,
    responseTime: 89,
    icon: Database,
    lastChecked: '1 minuto atrás',
    region: 'São Paulo'
  },
  {
    id: 'integrations',
    name: 'Integrações',
    description: 'Conectores e APIs externas',
    status: 'degraded',
    uptime: 98.76,
    responseTime: 1250,
    icon: Zap,
    lastChecked: '2 minutos atrás',
    region: 'Global'
  },
  {
    id: 'cdn',
    name: 'CDN & Assets',
    description: 'Distribuição de conteúdo',
    status: 'operational',
    uptime: 99.97,
    responseTime: 156,
    icon: Cloud,
    lastChecked: '1 minuto atrás',
    region: 'Global'
  },
  {
    id: 'auth',
    name: 'Autenticação',
    description: 'Login e controle de acesso',
    status: 'operational',
    uptime: 99.94,
    responseTime: 203,
    icon: Shield,
    lastChecked: '30 segundos atrás',
    region: 'São Paulo'
  }
];

const recentIncidents: Incident[] = [
  {
    id: 'inc-001',
    title: 'Lentidão nas integrações com Slack',
    description: 'Alguns usuários podem experimentar demora na sincronização de notificações do Slack.',
    status: 'monitoring',
    severity: 'medium',
    startTime: '2024-02-08T14:30:00Z',
    updates: [
      {
        time: '15:45',
        message: 'Implementamos uma correção temporária. Monitorando a estabilidade.',
        status: 'monitoring'
      },
      {
        time: '15:15',
        message: 'Identificamos a causa raiz relacionada a limitação de rate do Slack API.',
        status: 'identified'
      },
      {
        time: '14:30',
        message: 'Recebemos relatórios de lentidão nas integrações. Investigando.',
        status: 'investigating'
      }
    ],
    affectedServices: ['integrations']
  },
  {
    id: 'inc-002',
    title: 'Manutenção programada - Banco de dados',
    description: 'Manutenção de rotina para otimização de performance.',
    status: 'resolved',
    severity: 'low',
    startTime: '2024-02-07T02:00:00Z',
    endTime: '2024-02-07T04:30:00Z',
    updates: [
      {
        time: '04:30',
        message: 'Manutenção concluída com sucesso. Todos os sistemas operacionais.',
        status: 'resolved'
      },
      {
        time: '02:00',
        message: 'Iniciando manutenção programada do banco de dados.',
        status: 'maintenance'
      }
    ],
    affectedServices: ['database', 'api']
  },
  {
    id: 'inc-003',
    title: 'Instabilidade temporária na API',
    description: 'Picos de latência foram detectados em alguns endpoints.',
    status: 'resolved',
    severity: 'high',
    startTime: '2024-02-05T16:20:00Z',
    endTime: '2024-02-05T17:45:00Z',
    updates: [
      {
        time: '17:45',
        message: 'Problema totalmente resolvido. Performance voltou ao normal.',
        status: 'resolved'
      },
      {
        time: '17:20',
        message: 'Aplicamos escalonamento automático. Monitorando melhoria.',
        status: 'monitoring'
      },
      {
        time: '16:20',
        message: 'Detectado pico de tráfego incomum. Investigando origem.',
        status: 'investigating'
      }
    ],
    affectedServices: ['api', 'platform']
  }
];

const systemMetrics: Metric[] = [
  {
    name: 'Uptime Global',
    value: '99.95%',
    change: '+0.02%',
    trend: 'up',
    color: 'var(--monday-green)'
  },
  {
    name: 'Tempo de Resposta',
    value: '284ms',
    change: '-15ms',
    trend: 'up',
    color: 'var(--monday-blue)'
  },
  {
    name: 'Usuários Ativos',
    value: '12.4K',
    change: '+2.1K',
    trend: 'up',
    color: 'var(--monday-purple)'
  },
  {
    name: 'Incidentes (30d)',
    value: '3',
    change: '-2',
    trend: 'up',
    color: 'var(--monday-yellow)'
  }
];

interface StatusPageProps {
  onReportProblem: () => void;
  onContactSupport: () => void;
}

export function StatusPage({ onReportProblem, onContactSupport }: StatusPageProps) {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastUpdate(new Date());
    setRefreshing(false);
  };

  const getStatusColor = (status: ServiceStatus) => {
    switch (status) {
      case 'operational': return 'var(--monday-green)';
      case 'degraded': return 'var(--monday-yellow)';
      case 'outage': return '#d4183d';
      case 'maintenance': return 'var(--monday-blue)';
      default: return 'var(--monday-green)';
    }
  };

  const getStatusIcon = (status: ServiceStatus) => {
    switch (status) {
      case 'operational': return CheckCircle;
      case 'degraded': return AlertTriangle;
      case 'outage': return XCircle;
      case 'maintenance': return Clock;
      default: return CheckCircle;
    }
  };

  const getStatusText = (status: ServiceStatus) => {
    switch (status) {
      case 'operational': return 'Operacional';
      case 'degraded': return 'Degradado';
      case 'outage': return 'Indisponível';
      case 'maintenance': return 'Manutenção';
      default: return 'Operacional';
    }
  };

  const getIncidentSeverityColor = (severity: Incident['severity']) => {
    switch (severity) {
      case 'low': return 'var(--monday-blue)';
      case 'medium': return 'var(--monday-yellow)';
      case 'high': return 'var(--monday-orange)';
      case 'critical': return '#d4183d';
      default: return 'var(--monday-blue)';
    }
  };

  const getIncidentStatusColor = (status: Incident['status']) => {
    switch (status) {
      case 'investigating': return 'var(--monday-orange)';
      case 'identified': return 'var(--monday-yellow)';
      case 'monitoring': return 'var(--monday-blue)';
      case 'resolved': return 'var(--monday-green)';
      default: return 'var(--monday-blue)';
    }
  };

  const overallStatus = systemServices.every(service => service.status === 'operational') 
    ? 'operational' 
    : systemServices.some(service => service.status === 'outage')
    ? 'outage'
    : 'degraded';

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-green)]/10 text-[var(--monday-green)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Activity className="w-4 h-4" />
              <span>Status em Tempo Real</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Status dos sistemas
              <br />
              <span className="text-gradient-primary">em tempo real</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Acompanhe o status operacional de todos os nossos serviços e 
              seja informado sobre qualquer incidente em tempo real.
            </p>

            {/* Overall Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-[20px] px-6 py-4 shadow-soft"
            >
              <div 
                className="w-4 h-4 rounded-full animate-pulse"
                style={{ backgroundColor: getStatusColor(overallStatus) }}
              />
              <span className="text-lg font-bold text-foreground">
                {overallStatus === 'operational' 
                  ? 'Todos os sistemas operacionais' 
                  : overallStatus === 'degraded'
                  ? 'Alguns serviços com degradação'
                  : 'Sistemas com problemas'}
              </span>
            </motion.div>

            {/* Last Update */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center justify-center space-x-4 mt-6 text-sm text-muted-foreground"
            >
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Última atualização: {lastUpdate.toLocaleTimeString('pt-BR')}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRefresh}
                disabled={refreshing}
                className="h-8 px-3"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              </Button>
            </motion.div>
          </motion.div>

          {/* System Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {systemMetrics.map((metric, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-border rounded-[20px] shadow-soft">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-foreground mb-1">{metric.value}</div>
                  <div className="text-sm text-muted-foreground mb-2">{metric.name}</div>
                  <div className="flex items-center justify-center space-x-1">
                    <TrendingUp className="w-3 h-3" style={{ color: metric.color }} />
                    <span className="text-xs font-medium" style={{ color: metric.color }}>
                      {metric.change}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Status */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Status dos <span className="text-gradient-primary">serviços</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Monitoramento em tempo real de todos os componentes críticos
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {systemServices.map((service, index) => {
              const StatusIcon = getStatusIcon(service.status);
              const ServiceIcon = service.icon;
              
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-soft-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-10 h-10 rounded-[12px] flex items-center justify-center"
                            style={{ backgroundColor: `${getStatusColor(service.status)}15` }}
                          >
                            <ServiceIcon className="w-5 h-5" style={{ color: getStatusColor(service.status) }} />
                          </div>
                          <div>
                            <h3 className="font-bold text-foreground">{service.name}</h3>
                            <p className="text-sm text-muted-foreground">{service.description}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <StatusIcon 
                            className="w-5 h-5" 
                            style={{ color: getStatusColor(service.status) }}
                          />
                          <Badge 
                            className="text-xs font-medium"
                            style={{ 
                              backgroundColor: `${getStatusColor(service.status)}15`,
                              color: getStatusColor(service.status)
                            }}
                          >
                            {getStatusText(service.status)}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Uptime</span>
                          <span className="font-medium text-foreground">{service.uptime}%</span>
                        </div>
                        
                        <Progress 
                          value={service.uptime} 
                          className="h-2"
                          style={{ 
                            backgroundColor: `${getStatusColor(service.status)}20`
                          }}
                        />
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Resposta</span>
                            <div className="font-medium text-foreground">{service.responseTime}ms</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Região</span>
                            <div className="font-medium text-foreground">{service.region}</div>
                          </div>
                        </div>
                        
                        <div className="text-xs text-muted-foreground pt-2 border-t border-border">
                          Verificado {service.lastChecked}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Incidents History */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Histórico de <span className="text-gradient-primary">incidentes</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transparência total sobre problemas passados e suas resoluções
            </p>
          </motion.div>

          <div className="space-y-6">
            {recentIncidents.map((incident, index) => (
              <motion.div
                key={incident.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <Badge 
                              className="text-xs font-medium"
                              style={{ 
                                backgroundColor: `${getIncidentStatusColor(incident.status)}15`,
                                color: getIncidentStatusColor(incident.status)
                              }}
                            >
                              {incident.status === 'investigating' && 'Investigando'}
                              {incident.status === 'identified' && 'Identificado'}
                              {incident.status === 'monitoring' && 'Monitorando'}
                              {incident.status === 'resolved' && 'Resolvido'}
                            </Badge>
                            
                            <Badge 
                              variant="outline"
                              className="text-xs"
                              style={{ 
                                borderColor: getIncidentSeverityColor(incident.severity),
                                color: getIncidentSeverityColor(incident.severity)
                              }}
                            >
                              {incident.severity === 'low' && 'Baixa'}
                              {incident.severity === 'medium' && 'Média'}
                              {incident.severity === 'high' && 'Alta'}
                              {incident.severity === 'critical' && 'Crítica'}
                            </Badge>
                          </div>
                          
                          <h3 className="text-lg font-bold text-foreground mb-2">{incident.title}</h3>
                          <p className="text-muted-foreground text-sm mb-4">{incident.description}</p>
                          
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{new Date(incident.startTime).toLocaleString('pt-BR')}</span>
                            </div>
                            {incident.endTime && (
                              <div className="flex items-center space-x-1">
                                <Timer className="w-4 h-4" />
                                <span>
                                  Duração: {Math.round((new Date(incident.endTime).getTime() - new Date(incident.startTime).getTime()) / (1000 * 60))}min
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 ml-4">
                          {incident.affectedServices.map(serviceId => {
                            const service = systemServices.find(s => s.id === serviceId);
                            return service ? (
                              <Badge key={serviceId} variant="outline" className="text-xs">
                                {service.name}
                              </Badge>
                            ) : null;
                          })}
                        </div>
                      </div>

                      {/* Timeline Updates */}
                      <div className="border-t border-border pt-4">
                        <h4 className="font-medium text-foreground mb-3">Atualizações:</h4>
                        <div className="space-y-3">
                          {incident.updates.map((update, updateIndex) => (
                            <div key={updateIndex} className="flex items-start space-x-3">
                              <div className="w-2 h-2 rounded-full bg-[var(--monday-blue)] mt-2 flex-shrink-0" />
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <span className="text-xs font-medium text-muted-foreground">{update.time}</span>
                                  <Badge 
                                    variant="outline" 
                                    className="text-xs"
                                    style={{ 
                                      borderColor: getIncidentStatusColor(update.status as Incident['status']),
                                      color: getIncidentStatusColor(update.status as Incident['status'])
                                    }}
                                  >
                                    {update.status}
                                  </Badge>
                                </div>
                                <p className="text-sm text-foreground">{update.message}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Report Problem CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-[var(--monday-orange)]/5 via-[var(--monday-blue)]/5 to-[var(--monday-purple)]/5 border-border rounded-[32px] shadow-soft-lg overflow-hidden">
              <CardContent className="p-12 text-center relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="grid grid-cols-12 grid-rows-8 w-full h-full">
                    {[...Array(96)].map((_, i) => (
                      <div key={i} className="border border-[var(--monday-orange)]" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-orange)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
                    <AlertCircle className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Encontrou um
                    <br />
                    <span className="text-gradient-primary">problema?</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Nos ajude a manter a qualidade do serviço. Reporte problemas ou 
                    entre em contato com nossa equipe de suporte.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      size="lg"
                      onClick={onReportProblem}
                      className="bg-gradient-to-r from-[var(--monday-orange)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 px-8 py-4 text-lg rounded-[16px]"
                    >
                      <Bug className="w-5 h-5 mr-2" />
                      Reportar problema
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>

                    <Button 
                      size="lg"
                      variant="outline"
                      onClick={onContactSupport}
                      className="border-2 px-8 py-4 text-lg rounded-[16px]"
                    >
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Falar com suporte
                      <ExternalLink className="w-5 h-5 ml-2" />
                    </Button>
                  </div>

                  <div className="mt-8 text-sm text-muted-foreground">
                    <p>
                      <strong>Tempo médio de resposta:</strong> 15 minutos | 
                      <strong> Disponibilidade:</strong> 24/7
                    </p>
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