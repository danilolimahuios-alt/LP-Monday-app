"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Shield,
  Lock,
  Eye,
  Database,
  Users,
  Mail,
  Phone,
  FileText,
  Calendar,
  ExternalLink,
  Download,
  Trash2,
  Edit,
  AlertCircle,
  CheckCircle,
  Clock,
  Globe,
  ArrowRight,
  MessageSquare,
  Info,
  BookOpen,
  Scale,
  UserCheck,
  Settings,
  Share2,
  AlertTriangle,
  HelpCircle,
  User
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Alert, AlertDescription } from "./ui/alert";

interface PolicySection {
  id: string;
  title: string;
  icon: React.ElementType;
  content: React.ReactNode;
}

interface PolicyUpdate {
  version: string;
  date: string;
  changes: string[];
  type: 'major' | 'minor' | 'patch';
}

interface DataCategory {
  name: string;
  description: string;
  examples: string[];
  purpose: string;
  retention: string;
  icon: React.ElementType;
}

interface UserRight {
  title: string;
  description: string;
  icon: React.ElementType;
  howToExercise: string;
}

const dataCategories: DataCategory[] = [
  {
    name: "Dados de Identificação",
    description: "Informações que identificam você diretamente",
    examples: ["Nome completo", "E-mail", "Telefone", "Documento de identidade"],
    purpose: "Criar e gerenciar sua conta, comunicação e suporte",
    retention: "Enquanto a conta estiver ativa + 5 anos após encerramento",
    icon: User
  },
  {
    name: "Dados de Uso",
    description: "Como você utiliza nossa plataforma",
    examples: ["Páginas visitadas", "Funcionalidades utilizadas", "Tempo de sessão", "Cliques e interações"],
    purpose: "Melhorar a experiência do usuário e desenvolver novos recursos",
    retention: "24 meses após a coleta",
    icon: Eye
  },
  {
    name: "Dados Técnicos",
    description: "Informações sobre seu dispositivo e navegação",
    examples: ["Endereço IP", "Tipo de navegador", "Sistema operacional", "Resolução de tela"],
    purpose: "Garantir segurança, compatibilidade e performance",
    retention: "12 meses após a coleta",
    icon: Settings
  },
  {
    name: "Dados de Projetos",
    description: "Conteúdo criado por você na plataforma",
    examples: ["Nomes de projetos", "Tarefas", "Comentários", "Arquivos enviados"],
    purpose: "Fornecer os serviços da plataforma e colaboração",
    retention: "Enquanto a conta estiver ativa + 2 anos após exclusão",
    icon: FileText
  }
];

const userRights: UserRight[] = [
  {
    title: "Acesso aos Dados",
    description: "Obter uma cópia de todos os dados pessoais que temos sobre você",
    icon: Download,
    howToExercise: "Entre em contato conosco pelo e-mail dpo@projectflow.com"
  },
  {
    title: "Retificação",
    description: "Corrigir dados pessoais incorretos ou incompletos",
    icon: Edit,
    howToExercise: "Atualize diretamente em sua conta ou solicite via suporte"
  },
  {
    title: "Exclusão",
    description: "Solicitar a exclusão de seus dados pessoais",
    icon: Trash2,
    howToExercise: "Exclua sua conta nas configurações ou entre em contato conosco"
  },
  {
    title: "Portabilidade",
    description: "Transferir seus dados para outro serviço em formato estruturado",
    icon: Share2,
    howToExercise: "Solicite via e-mail com verificação de identidade"
  },
  {
    title: "Oposição",
    description: "Opor-se ao processamento de seus dados em determinadas situações",
    icon: AlertTriangle,
    howToExercise: "Entre em contato especificando o tipo de processamento"
  },
  {
    title: "Limitação",
    description: "Solicitar a limitação do processamento de seus dados",
    icon: Clock,
    howToExercise: "Solicite via nossos canais oficiais de contato"
  }
];

const policyUpdates: PolicyUpdate[] = [
  {
    version: "3.1",
    date: "2024-02-01",
    type: "minor",
    changes: [
      "Atualização das práticas de cookies para maior transparência",
      "Clarificação sobre retenção de dados de análise",
      "Inclusão de novas integrações de terceiros"
    ]
  },
  {
    version: "3.0",
    date: "2024-01-15",
    type: "major",
    changes: [
      "Adequação completa à Lei Geral de Proteção de Dados (LGPD)",
      "Nova estrutura de consentimentos granulares",
      "Implementação de novos direitos dos titulares",
      "Atualização das bases legais para processamento"
    ]
  },
  {
    version: "2.8",
    date: "2023-12-10",
    type: "patch",
    changes: [
      "Correções menores na redação",
      "Atualização de informações de contato do DPO",
      "Ajustes nos prazos de retenção de logs"
    ]
  }
];

interface PrivacyPolicyPageProps {
  onContactDPO: () => void;
}

export function PrivacyPolicyPage({ onContactDPO }: PrivacyPolicyPageProps) {
  const [activeSection, setActiveSection] = useState<string>("overview");

  const policySections: PolicySection[] = [
    {
      id: "overview",
      title: "Visão Geral",
      icon: Info,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Nosso Compromisso com sua Privacidade</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              No ProjectFlow, respeitamos e protegemos a privacidade de nossos usuários. Esta Política de Privacidade 
              explica como coletamos, usamos, armazenamos e protegemos suas informações pessoais quando você utiliza 
              nossa plataforma de gestão de projetos.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Estamos comprometidos com a transparência e conformidade com a Lei Geral de Proteção de Dados (LGPD) 
              e outras regulamentações aplicáveis de proteção de dados.
            </p>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Última atualização:</strong> 1º de fevereiro de 2024 (Versão 3.1)
            </AlertDescription>
          </Alert>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Transparência Total",
                description: "Explicamos claramente como seus dados são utilizados",
                icon: Eye
              },
              {
                title: "Controle do Usuário", 
                description: "Você tem controle sobre seus dados pessoais",
                icon: UserCheck
              },
              {
                title: "Segurança Robusta",
                description: "Implementamos as melhores práticas de segurança",
                icon: Shield
              }
            ].map((principle, index) => {
              const PrincipleIcon = principle.icon;
              return (
                <Card key={index} className="border-border">
                  <CardContent className="p-6 text-center">
                    <div 
                      className="w-12 h-12 mx-auto mb-4 rounded-[12px] flex items-center justify-center"
                      style={{ backgroundColor: `var(--monday-blue)15` }}
                    >
                      <PrincipleIcon className="w-6 h-6 text-[var(--monday-blue)]" />
                    </div>
                    <h4 className="font-bold text-foreground mb-2">{principle.title}</h4>
                    <p className="text-sm text-muted-foreground">{principle.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )
    },
    {
      id: "data-collection",
      title: "Coleta de Dados",
      icon: Database,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Quais Dados Coletamos</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Coletamos diferentes tipos de dados para fornecer e melhorar nossos serviços. 
              Todos os dados são coletados de forma transparente e com base legal adequada.
            </p>
          </div>

          <div className="space-y-6">
            {dataCategories.map((category, index) => {
              const CategoryIcon = category.icon;
              return (
                <Card key={index} className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div 
                        className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `var(--monday-green)15` }}
                      >
                        <CategoryIcon className="w-5 h-5 text-[var(--monday-green)]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-foreground mb-2">{category.name}</h4>
                        <p className="text-muted-foreground text-sm mb-3">{category.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <h5 className="font-medium text-foreground mb-2">Exemplos:</h5>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {category.examples.map((example, idx) => (
                                <li key={idx} className="flex items-center space-x-2">
                                  <div className="w-1.5 h-1.5 bg-[var(--monday-green)] rounded-full" />
                                  <span>{example}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="font-medium text-foreground mb-2">Finalidade:</h5>
                            <p className="text-sm text-muted-foreground mb-3">{category.purpose}</p>
                            <h5 className="font-medium text-foreground mb-2">Retenção:</h5>
                            <p className="text-sm text-muted-foreground">{category.retention}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )
    },
    {
      id: "data-usage",
      title: "Uso dos Dados",
      icon: Settings,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Como Utilizamos seus Dados</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Utilizamos seus dados pessoais apenas para as finalidades descritas nesta política e 
              sempre com base legal adequada conforme a LGPD.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Prestação de Serviços",
                description: "Fornecer, operar e manter a plataforma ProjectFlow",
                examples: ["Criar e gerenciar contas", "Sincronizar dados entre dispositivos", "Fornecer suporte técnico"],
                legalBasis: "Execução de contrato"
              },
              {
                title: "Comunicação",
                description: "Enviar comunicações importantes e de marketing (com consentimento)",
                examples: ["Notificações de sistema", "Atualizações de produto", "Newsletter (opcional)"],
                legalBasis: "Interesse legítimo / Consentimento"
              },
              {
                title: "Melhoria do Produto",
                description: "Analisar uso e desenvolver novos recursos",
                examples: ["Análise de performance", "Testes A/B", "Pesquisas de satisfação"],
                legalBasis: "Interesse legítimo"
              },
              {
                title: "Segurança",
                description: "Proteger a plataforma e prevenir fraudes",
                examples: ["Detecção de atividades suspeitas", "Prevenção de spam", "Backup de dados"],
                legalBasis: "Interesse legítimo / Obrigação legal"
              },
              {
                title: "Conformidade Legal",
                description: "Cumprir obrigações legais e regulamentares",
                examples: ["Responder a solicitações judiciais", "Relatórios fiscais", "Auditoria de segurança"],
                legalBasis: "Obrigação legal"
              }
            ].map((usage, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-foreground">{usage.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {usage.legalBasis}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">{usage.description}</p>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-foreground mb-2">Exemplos práticos:</h5>
                    <div className="flex flex-wrap gap-2">
                      {usage.examples.map((example, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "data-storage",
      title: "Armazenamento",
      icon: Database,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Como Armazenamos seus Dados</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Implementamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais 
              contra acesso não autorizado, alteração, divulgação ou destruição.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-blue)]/15 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-[var(--monday-blue)]" />
                  </div>
                  <h4 className="font-bold text-foreground">Localização</h4>
                </div>
                <p className="text-muted-foreground text-sm mb-3">
                  Dados armazenados em servidores seguros localizados no Brasil, em conformidade com a LGPD.
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                    <span>Data centers certificados ISO 27001</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                    <span>Redundância geográfica</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-green)]/15 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[var(--monday-green)]" />
                  </div>
                  <h4 className="font-bold text-foreground">Segurança</h4>
                </div>
                <p className="text-muted-foreground text-sm mb-3">
                  Múltiplas camadas de segurança para proteger seus dados.
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                    <span>Criptografia AES-256</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[var(--monday-green)]" />
                    <span>Autenticação multifator</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border">
            <CardContent className="p-6">
              <h4 className="font-bold text-foreground mb-4">Medidas de Segurança Implementadas</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-foreground mb-3">Técnicas:</h5>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-center space-x-2">
                      <Lock className="w-4 h-4 text-[var(--monday-purple)]" />
                      <span>Criptografia em trânsito e em repouso</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Lock className="w-4 h-4 text-[var(--monday-purple)]" />
                      <span>Firewalls e sistemas de detecção de intrusão</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Lock className="w-4 h-4 text-[var(--monday-purple)]" />
                      <span>Backups automatizados e criptografados</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Lock className="w-4 h-4 text-[var(--monday-purple)]" />
                      <span>Monitoramento 24/7 de segurança</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-foreground mb-3">Organizacionais:</h5>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-[var(--monday-orange)]" />
                      <span>Treinamento regular da equipe</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-[var(--monday-orange)]" />
                      <span>Controle de acesso baseado em funções</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-[var(--monday-orange)]" />
                      <span>Auditoria e logs de acesso</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-[var(--monday-orange)]" />
                      <span>Processo de resposta a incidentes</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    },
    {
      id: "user-rights",
      title: "Seus Direitos",
      icon: Scale,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Seus Direitos como Titular de Dados</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Conforme a LGPD, você possui diversos direitos em relação aos seus dados pessoais. 
              Facilitamos o exercício desses direitos através de processos simples e transparentes.
            </p>
          </div>

          <div className="space-y-6">
            {userRights.map((right, index) => {
              const RightIcon = right.icon;
              return (
                <Card key={index} className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div 
                        className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `var(--monday-purple)15` }}
                      >
                        <RightIcon className="w-5 h-5 text-[var(--monday-purple)]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-foreground mb-2">{right.title}</h4>
                        <p className="text-muted-foreground text-sm mb-3">{right.description}</p>
                        <div className="bg-accent rounded-[12px] p-3">
                          <div className="text-xs font-medium text-foreground mb-1">Como exercer:</div>
                          <div className="text-xs text-muted-foreground">{right.howToExercise}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Prazo de resposta:</strong> Respondemos às solicitações em até 15 dias corridos, 
              podendo ser prorrogado por mais 15 dias mediante justificativa.
            </AlertDescription>
          </Alert>
        </div>
      )
    },
    {
      id: "sharing",
      title: "Compartilhamento",
      icon: Share2,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Compartilhamento de Dados</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Não vendemos seus dados pessoais. Compartilhamos informações apenas nas situações 
              descritas abaixo e sempre com as devidas proteções.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Prestadores de Serviços",
                description: "Terceiros que nos ajudam a operar a plataforma",
                examples: ["Provedores de nuvem", "Serviços de análise", "Suporte técnico"],
                safeguards: "Contratos de proteção de dados e auditoria regular"
              },
              {
                title: "Integrações Autorizadas",
                description: "Serviços que você conecta voluntariamente",
                examples: ["Slack", "Google Drive", "Microsoft Teams"],
                safeguards: "Consentimento explícito e controle granular"
              },
              {
                title: "Obrigações Legais",
                description: "Quando exigido por lei ou autoridades competentes",
                examples: ["Ordens judiciais", "Investigações criminais", "Auditorias fiscais"],
                safeguards: "Análise jurídica antes do compartilhamento"
              },
              {
                title: "Proteção de Direitos",
                description: "Para proteger nossos direitos e dos usuários",
                examples: ["Prevenção de fraudes", "Violações de termos", "Segurança da plataforma"],
                safeguards: "Proporcionalidade e minimização de dados"
              }
            ].map((sharing, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <h4 className="font-bold text-foreground mb-2">{sharing.title}</h4>
                    <p className="text-muted-foreground text-sm mb-3">{sharing.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-foreground mb-2">Exemplos:</h5>
                      <div className="flex flex-wrap gap-2">
                        {sharing.examples.map((example, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {example}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-foreground mb-2">Proteções:</h5>
                      <p className="text-xs text-muted-foreground">{sharing.safeguards}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "contact",
      title: "Contato e DPO",
      icon: MessageSquare,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Entre em Contato</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Nossa equipe de privacidade está disponível para esclarecer dúvidas e auxiliar 
              no exercício de seus direitos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-blue)]/15 flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-[var(--monday-blue)]" />
                  </div>
                  <h4 className="font-bold text-foreground">Encarregado de Proteção de Dados (DPO)</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="w-4 h-4 text-[var(--monday-green)]" />
                    <span className="font-medium text-foreground">dpo@projectflow.com</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="w-4 h-4 text-[var(--monday-green)]" />
                    <span className="font-medium text-foreground">+55 (51) 3333-5566</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="w-4 h-4 text-[var(--monday-green)]" />
                    <span className="text-muted-foreground">Seg-Sex: 9h às 17h</span>
                  </div>
                </div>
                <Button 
                  onClick={onContactDPO}
                  className="w-full mt-4 bg-[var(--monday-blue)] text-white hover:bg-[var(--monday-blue)]/90"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Entrar em contato
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-purple)]/15 flex items-center justify-center">
                    <HelpCircle className="w-5 h-5 text-[var(--monday-purple)]" />
                  </div>
                  <h4 className="font-bold text-foreground">Outras Formas de Contato</h4>
                </div>
                <div className="space-y-3">
                  <a href="#" className="flex items-center space-x-2 text-sm text-[var(--monday-blue)] hover:underline">
                    <BookOpen className="w-4 h-4" />
                    <span>Central de Ajuda</span>
                  </a>
                  <a href="#" className="flex items-center space-x-2 text-sm text-[var(--monday-blue)] hover:underline">
                    <Users className="w-4 h-4" />
                    <span>Comunidade</span>
                  </a>
                  <a href="#" className="flex items-center space-x-2 text-sm text-[var(--monday-blue)] hover:underline">
                    <MessageSquare className="w-4 h-4" />
                    <span>Suporte Técnico</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Para questões urgentes de privacidade,</strong> entre em contato diretamente com nosso DPO. 
              Todas as comunicações são tratadas de forma confidencial.
            </AlertDescription>
          </Alert>
        </div>
      )
    }
  ];

  const currentSection = policySections.find(section => section.id === activeSection);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-purple)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-purple)]/10 text-[var(--monday-purple)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Lock className="w-4 h-4" />
              <span>Política de Privacidade</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Política de
              <br />
              <span className="text-gradient-primary">Privacidade</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Transparência total sobre como coletamos, usamos e protegemos seus dados pessoais. 
              Seu direito à privacidade é nossa prioridade.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Última atualização: 1º de fevereiro de 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Versão 3.1</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Navigation Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-8">
                <h3 className="font-bold text-foreground mb-6">Navegação</h3>
                <nav className="space-y-2">
                  {policySections.map((section) => {
                    const SectionIcon = section.icon;
                    return (
                      <button
                        key={section.id}
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-[12px] text-left transition-all duration-200 ${
                          activeSection === section.id
                            ? 'bg-[var(--monday-blue)]/10 text-[var(--monday-blue)] border border-[var(--monday-blue)]/20'
                            : 'hover:bg-accent text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <SectionIcon className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm font-medium">{section.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </motion.div>

            {/* Content Area */}
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3"
            >
              <Card className="shadow-soft-lg">
                <CardContent className="p-8">
                  {currentSection && currentSection.content}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Policy Updates */}
      <section className="py-16 bg-gradient-to-br from-[var(--gray-light)] to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Histórico de <span className="text-gradient-primary">atualizações</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Mantemos você informado sobre todas as mudanças em nossa política
            </p>
          </motion.div>

          <div className="space-y-6">
            {policyUpdates.map((update, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Badge 
                          className={`text-xs ${
                            update.type === 'major' ? 'bg-[var(--monday-orange)]/10 text-[var(--monday-orange)]' :
                            update.type === 'minor' ? 'bg-[var(--monday-blue)]/10 text-[var(--monday-blue)]' :
                            'bg-[var(--monday-green)]/10 text-[var(--monday-green)]'
                          }`}
                        >
                          {update.type === 'major' && 'Atualização Maior'}
                          {update.type === 'minor' && 'Atualização Menor'}
                          {update.type === 'patch' && 'Correção'}
                        </Badge>
                        <span className="font-bold text-foreground">Versão {update.version}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(update.date).toLocaleDateString('pt-BR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground mb-3">Mudanças:</h4>
                      <ul className="space-y-2">
                        {update.changes.map((change, changeIndex) => (
                          <li key={changeIndex} className="flex items-start space-x-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-[var(--monday-blue)] rounded-full mt-2 flex-shrink-0" />
                            <span>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}