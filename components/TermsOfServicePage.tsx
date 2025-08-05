"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Scale,
  FileText,
  Shield,
  Users,
  CreditCard,
  AlertTriangle,
  CheckCircle,
  Calendar,
  ExternalLink,
  MessageSquare,
  Mail,
  Phone,
  Info,
  BookOpen,
  UserCheck,
  Settings,
  Globe,
  Lock,
  Eye,
  Clock,
  ArrowRight,
  HelpCircle,
  Gavel,
  Handshake,
  Ban,
  RefreshCw,
  Database
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";

interface TermsSection {
  id: string;
  title: string;
  icon: React.ElementType;
  content: React.ReactNode;
}

interface TermsUpdate {
  version: string;
  date: string;
  changes: string[];
  type: 'major' | 'minor' | 'patch';
}

const termsUpdates: TermsUpdate[] = [
  {
    version: "2.3",
    date: "2024-02-01",
    type: "minor",
    changes: [
      "Atualização das condições de pagamento",
      "Clarificação sobre uso de dados analíticos",
      "Inclusão de novas funcionalidades de IA"
    ]
  },
  {
    version: "2.2",
    date: "2024-01-15",
    type: "major",
    changes: [
      "Adequação completa ao Marco Civil da Internet",
      "Nova política de reembolsos",
      "Atualização dos termos de responsabilidade",
      "Inclusão de cláusulas sobre propriedade intelectual"
    ]
  },
  {
    version: "2.1",
    date: "2023-12-10",
    type: "patch",
    changes: [
      "Correções menores na redação",
      "Atualização de informações de contato",
      "Ajustes nos prazos de cancelamento"
    ]
  }
];

interface TermsOfServicePageProps {
  onContactSupport: () => void;
}

export function TermsOfServicePage({ onContactSupport }: TermsOfServicePageProps) {
  const [activeSection, setActiveSection] = useState<string>("overview");

  const termsSections: TermsSection[] = [
    {
      id: "overview",
      title: "Visão Geral",
      icon: Info,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Bem-vindo ao ProjectFlow</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Estes Termos de Uso regem o acesso e a utilização da plataforma ProjectFlow, 
              estabelecendo os direitos e obrigações entre você (usuário) e nossa empresa. 
              Ao utilizar nossos serviços, você concorda em cumprir estes termos.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Recomendamos a leitura completa deste documento. Em caso de dúvidas, 
              nossa equipe de suporte está disponível para esclarecimentos.
            </p>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Vigência:</strong> Estes termos entram em vigor a partir de 1º de fevereiro de 2024 (Versão 2.3)
            </AlertDescription>
          </Alert>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Transparência Legal",
                description: "Termos claros e de fácil compreensão",
                icon: Scale
              },
              {
                title: "Conformidade",
                description: "Adequado às leis brasileiras vigentes",
                icon: Shield
              },
              {
                title: "Suporte Ativo",
                description: "Equipe disponível para esclarecimentos",
                icon: HelpCircle
              }
            ].map((principle, index) => {
              const PrincipleIcon = principle.icon;
              return (
                <Card key={index} className="border-border">
                  <CardContent className="p-6 text-center">
                    <div 
                      className="w-12 h-12 mx-auto mb-4 rounded-[12px] flex items-center justify-center"
                      style={{ backgroundColor: `var(--monday-green)15` }}
                    >
                      <PrincipleIcon className="w-6 h-6 text-[var(--monday-green)]" />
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
      id: "acceptance",
      title: "Aceitação",
      icon: CheckCircle,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Aceitação dos Termos</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Ao acessar ou utilizar o ProjectFlow, você confirma que leu, compreendeu e 
              concorda em ficar vinculado a estes Termos de Uso e nossa Política de Privacidade.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Capacidade Legal",
                description: "Você declara ter capacidade legal para firmar contratos",
                requirements: [
                  "Ser maior de 18 anos ou possuir autorização dos responsáveis",
                  "Não estar impedido por lei de utilizar nossos serviços",
                  "Fornecer informações verdadeiras e atualizadas"
                ]
              },
              {
                title: "Representação Empresarial",
                description: "Se você representa uma empresa ou organização",
                requirements: [
                  "Possuir autorização para vincular a entidade a estes termos",
                  "Ser responsável pelo cumprimento dos termos por todos os usuários da conta",
                  "Manter as informações corporativas atualizadas"
                ]
              },
              {
                title: "Atualizações dos Termos",
                description: "Como tratamos mudanças nos termos",
                requirements: [
                  "Notificaremos sobre alterações significativas com 30 dias de antecedência",
                  "Pequenas correções podem ser feitas sem aviso prévio",
                  "O uso continuado implica aceitação das alterações"
                ]
              }
            ].map((item, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                  <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                  <p className="text-muted-foreground text-sm mb-4">{item.description}</p>
                  
                  <div>
                    <h5 className="font-medium text-foreground mb-2">Requisitos:</h5>
                    <ul className="space-y-2">
                      {item.requirements.map((requirement, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-[var(--monday-green)] mt-0.5 flex-shrink-0" />
                          <span>{requirement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "services",
      title: "Serviços",
      icon: Settings,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Descrição dos Serviços</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              O ProjectFlow é uma plataforma de gestão de projetos e colaboração em equipe 
              que oferece diversas funcionalidades para aumentar a produtividade.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Funcionalidades Principais",
                icon: FileText,
                items: [
                  "Criação e gerenciamento de projetos e tarefas",
                  "Colaboração em tempo real entre membros da equipe",
                  "Integrações com ferramentas populares (Slack, Google Drive, etc.)",
                  "Relatórios e análises de produtividade",
                  "Armazenamento seguro de arquivos e documentos"
                ]
              },
              {
                title: "Disponibilidade",
                icon: Globe,
                items: [
                  "Disponibilidade de 99.9% (sujeita a manutenções programadas)",
                  "Acesso via navegador web e aplicativos móveis",
                  "Sincronização automática entre dispositivos",
                  "Backup automático de dados",
                  "Suporte técnico durante horário comercial"
                ]
              },
              {
                title: "Limitações",
                icon: AlertTriangle,
                items: [
                  "Limites de armazenamento conforme plano contratado",
                  "Número máximo de usuários por conta",
                  "Restrições de API para uso automatizado",
                  "Funcionalidades podem variar entre planos",
                  "Alguns recursos em desenvolvimento (beta)"
                ]
              }
            ].map((category, index) => {
              const CategoryIcon = category.icon;
              return (
                <Card key={index} className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div 
                        className="w-10 h-10 rounded-[12px] flex items-center justify-center"
                        style={{ backgroundColor: `var(--monday-blue)15` }}
                      >
                        <CategoryIcon className="w-5 h-5 text-[var(--monday-blue)]" />
                      </div>
                      <h4 className="font-bold text-foreground">{category.title}</h4>
                    </div>
                    
                    <ul className="space-y-2">
                      {category.items.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-[var(--monday-blue)] rounded-full mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )
    },
    {
      id: "user-obligations",
      title: "Obrigações do Usuário",
      icon: UserCheck,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Seus Deveres e Responsabilidades</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Como usuário do ProjectFlow, você tem certas responsabilidades para garantir 
              um ambiente seguro e produtivo para todos.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "Uso Apropriado",
                description: "Como você deve utilizar nossa plataforma",
                obligations: [
                  "Utilizar os serviços apenas para fins legais e legítimos",
                  "Não interferir no funcionamento da plataforma",
                  "Não tentar acessar dados de outros usuários",
                  "Respeitar os direitos de propriedade intelectual",
                  "Manter a confidencialidade de suas credenciais de acesso"
                ],
                icon: Shield
              },
              {
                title: "Conduta Proibida",
                description: "Atividades que não são permitidas",
                obligations: [
                  "Não enviar spam, malware ou conteúdo malicioso",
                  "Não assediar, ameaçar ou discriminar outros usuários",
                  "Não publicar conteúdo ilegal, ofensivo ou inadequado",
                  "Não realizar engenharia reversa da plataforma",
                  "Não criar contas falsas ou múltiplas sem autorização"
                ],
                icon: Ban
              },
              {
                title: "Segurança da Conta",
                description: "Sua responsabilidade pela segurança",
                obligations: [
                  "Manter suas informações de login seguras e confidenciais",
                  "Notificar imediatamente sobre uso não autorizado",
                  "Utilizar senhas fortes e únicas",
                  "Ativar autenticação de dois fatores quando disponível",
                  "Fazer logout em dispositivos compartilhados"
                ],
                icon: Lock
              }
            ].map((category, index) => {
              const CategoryIcon = category.icon;
              return (
                <Card key={index} className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div 
                        className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `var(--monday-orange)15` }}
                      >
                        <CategoryIcon className="w-5 h-5 text-[var(--monday-orange)]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-foreground mb-2">{category.title}</h4>
                        <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                        
                        <ul className="space-y-2">
                          {category.obligations.map((obligation, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-sm text-muted-foreground">
                              <CheckCircle className="w-4 h-4 text-[var(--monday-orange)] mt-0.5 flex-shrink-0" />
                              <span>{obligation}</span>
                            </li>
                          ))}
                        </ul>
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
      id: "payment",
      title: "Pagamento",
      icon: CreditCard,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Condições de Pagamento</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Informações sobre cobrança, cancelamentos e reembolsos para assinantes dos planos pagos.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "Planos e Preços",
                items: [
                  "Plano Gratuito: Funcionalidades básicas sem custo",
                  "Planos Pagos: Cobrança mensal ou anual conforme escolhido",
                  "Preços em reais (BRL) incluindo impostos aplicáveis",
                  "Descontos para pagamento anual antecipado",
                  "Upgrades e downgrades processados no próximo ciclo"
                ]
              },
              {
                title: "Cobrança e Faturamento",
                items: [
                  "Cobrança automática no mesmo dia de cada mês/ano",
                  "Aceeitamos cartões de crédito e PIX",
                  "Notificação prévia em caso de falha no pagamento",
                  "Suspensão da conta após 7 dias de inadimplência",
                  "Emissão de nota fiscal conforme legislação"
                ]
              },
              {
                title: "Cancelamento e Reembolso",
                items: [
                  "Cancelamento a qualquer momento sem multas",
                  "Acesso mantido até o final do período pago",
                  "Reembolso proporcional em caso de downgrade",
                  "Política de reembolso de 30 dias para novos usuários",
                  "Dados mantidos por 30 dias após cancelamento"
                ]
              }
            ].map((section, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                  <h4 className="font-bold text-foreground mb-4">{section.title}</h4>
                  <ul className="space-y-3">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CreditCard className="w-4 h-4 text-[var(--monday-green)] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Importante:</strong> Mudanças de preço serão comunicadas com 30 dias de antecedência. 
              Você pode cancelar antes da vigência dos novos preços.
            </AlertDescription>
          </Alert>
        </div>
      )
    },
    {
      id: "intellectual-property",
      title: "Propriedade Intelectual",
      icon: FileText,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Direitos de Propriedade Intelectual</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Definição clara sobre a propriedade dos conteúdos, dados e direitos autorais 
              relacionados ao uso da plataforma.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-purple)]/15 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[var(--monday-purple)]" />
                  </div>
                  <h4 className="font-bold text-foreground">Nossos Direitos</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[var(--monday-purple)] rounded-full mt-2 flex-shrink-0" />
                    <span>Marca ProjectFlow e logotipos</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[var(--monday-purple)] rounded-full mt-2 flex-shrink-0" />
                    <span>Código-fonte da plataforma</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[var(--monday-purple)] rounded-full mt-2 flex-shrink-0" />
                    <span>Design e interface do usuário</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[var(--monday-purple)] rounded-full mt-2 flex-shrink-0" />
                    <span>Documentação e materiais</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-blue)]/15 flex items-center justify-center">
                    <Users className="w-5 h-5 text-[var(--monday-blue)]" />
                  </div>
                  <h4 className="font-bold text-foreground">Seus Direitos</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[var(--monday-blue)] rounded-full mt-2 flex-shrink-0" />
                    <span>Conteúdo criado por você</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[var(--monday-blue)] rounded-full mt-2 flex-shrink-0" />
                    <span>Dados dos seus projetos</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[var(--monday-blue)] rounded-full mt-2 flex-shrink-0" />
                    <span>Arquivos enviados</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[var(--monday-blue)] rounded-full mt-2 flex-shrink-0" />
                    <span>Propriedade intelectual prévia</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border">
            <CardContent className="p-6">
              <h4 className="font-bold text-foreground mb-4">Licença de Uso</h4>
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>
                  <strong>Licença que concedemos a você:</strong> Direito limitado, não exclusivo e 
                  revogável de usar a plataforma conforme estes termos.
                </p>
                <p>
                  <strong>Licença que você nos concede:</strong> Permissão para processar, armazenar 
                  e exibir seu conteúdo exclusivamente para fornecer nossos serviços.
                </p>
                <p>
                  <strong>Restrições:</strong> Não é permitido copiar, modificar, distribuir ou 
                  criar obras derivadas de nossa plataforma.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    },
    {
      id: "liability",
      title: "Responsabilidade",
      icon: Scale,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Limitação de Responsabilidade</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Definição das responsabilidades e limitações legais aplicáveis ao uso da plataforma, 
              de acordo com a legislação brasileira.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Nossa Responsabilidade",
                description: "O que garantimos e nossos compromissos",
                items: [
                  "Fornecer os serviços conforme descritos",
                  "Manter a segurança e integridade da plataforma",
                  "Respeitar sua privacidade e proteção de dados",
                  "Oferecer suporte técnico adequado",
                  "Corrigir falhas e problemas identificados"
                ],
                color: "var(--monday-green)"
              },
              {
                title: "Limitações",
                description: "Situações onde nossa responsabilidade é limitada",
                items: [
                  "Falhas causadas por fatores externos (internet, energia)",
                  "Uso inadequado ou em desacordo com os termos",
                  "Problemas em integrações de terceiros",
                  "Perda de dados por ação do usuário",
                  "Danos indiretos ou consequenciais"
                ],
                color: "var(--monday-yellow)"
              },
              {
                title: "Sua Responsabilidade",
                description: "Seus deveres e responsabilidades como usuário",
                items: [
                  "Fazer backup de dados importantes",
                  "Usar a plataforma conforme os termos",
                  "Manter suas credenciais seguras",
                  "Cumprir leis e regulamentações aplicáveis",
                  "Não prejudicar outros usuários ou a plataforma"
                ],
                color: "var(--monday-blue)"
              }
            ].map((section, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div 
                      className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${section.color}15` }}
                    >
                      <Scale className="w-5 h-5" style={{ color: section.color }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-foreground mb-2">{section.title}</h4>
                      <p className="text-muted-foreground text-sm mb-4">{section.description}</p>
                      
                      <ul className="space-y-2">
                        {section.items.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: section.color }} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Importante:</strong> A responsabilidade total do ProjectFlow está limitada ao valor 
              pago nos últimos 12 meses, conforme permitido por lei.
            </AlertDescription>
          </Alert>
        </div>
      )
    },
    {
      id: "termination",
      title: "Rescisão",
      icon: RefreshCw,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Rescisão e Cancelamento</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Condições e procedimentos para encerramento da conta e término do relacionamento contratual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-blue)]/15 flex items-center justify-center">
                    <Users className="w-5 h-5 text-[var(--monday-blue)]" />
                  </div>
                  <h4 className="font-bold text-foreground">Cancelamento pelo Usuário</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-[var(--monday-blue)] mt-0.5 flex-shrink-0" />
                    <span>Pode cancelar a qualquer momento</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-[var(--monday-blue)] mt-0.5 flex-shrink-0" />
                    <span>Acesso até o fim do período pago</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-[var(--monday-blue)] mt-0.5 flex-shrink-0" />
                    <span>Dados mantidos por 30 dias</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-[var(--monday-blue)] mt-0.5 flex-shrink-0" />
                    <span>Possibilidade de reativação</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-orange)]/15 flex items-center justify-center">
                    <Ban className="w-5 h-5 text-[var(--monday-orange)]" />
                  </div>
                  <h4 className="font-bold text-foreground">Rescisão pela Empresa</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <AlertTriangle className="w-4 h-4 text-[var(--monday-orange)] mt-0.5 flex-shrink-0" />
                    <span>Violação dos termos de uso</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertTriangle className="w-4 h-4 text-[var(--monday-orange)] mt-0.5 flex-shrink-0" />
                    <span>Atividades ilegais ou maliciosas</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertTriangle className="w-4 h-4 text-[var(--monday-orange)] mt-0.5 flex-shrink-0" />
                    <span>Inadimplência prolongada</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertTriangle className="w-4 h-4 text-[var(--monday-orange)] mt-0.5 flex-shrink-0" />
                    <span>Notificação prévia quando possível</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border">
            <CardContent className="p-6">
              <h4 className="font-bold text-foreground mb-4">Efeitos da Rescisão</h4>
              <div className="space-y-4">
                <div>
                  <h5 className="font-medium text-foreground mb-2">Imediatos:</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-[var(--monday-orange)] rounded-full mt-2 flex-shrink-0" />
                      <span>Suspensão do acesso à plataforma</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-[var(--monday-orange)] rounded-full mt-2 flex-shrink-0" />
                      <span>Cancelamento de cobranças futuras</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-[var(--monday-orange)] rounded-full mt-2 flex-shrink-0" />
                      <span>Interrupção de notificações e comunicações</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h5 className="font-medium text-foreground mb-2">Após 30 dias:</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-[var(--monday-red)] rounded-full mt-2 flex-shrink-0" />
                      <span>Exclusão permanente de dados e projetos</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-[var(--monday-red)] rounded-full mt-2 flex-shrink-0" />
                      <span>Remoção de arquivos e documentos</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-[var(--monday-red)] rounded-full mt-2 flex-shrink-0" />
                      <span>Impossibilidade de recuperação</span>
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
      id: "legal",
      title: "Disposições Legais",
      icon: Gavel,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Disposições Legais</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Informações sobre legislação aplicável, resolução de conflitos e outras disposições legais.
            </p>
          </div>

          <div className="space-y-6">
            <Card className="border-border">
              <CardContent className="p-6">
                <h4 className="font-bold text-foreground mb-4">Lei Aplicável e Jurisdição</h4>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    <strong>Lei Brasileira:</strong> Estes termos são regidos pelas leis da República Federativa do Brasil.
                  </p>
                  <p>
                    <strong>Foro Competente:</strong> Foro da Comarca de Porto Alegre, Estado do Rio Grande do Sul, 
                    para dirimir questões relacionadas a estes termos.
                  </p>
                  <p>
                    <strong>Idioma:</strong> A versão em português destes termos prevalece sobre qualquer tradução.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <h4 className="font-bold text-foreground mb-4">Resolução de Conflitos</h4>
                <div className="space-y-4">
                  <div>
                    <h5 className="font-medium text-foreground mb-2">1. Tentativa de Resolução Amigável</h5>
                    <p className="text-sm text-muted-foreground">
                      Encorajamos a resolução amigável de conflitos através do nosso suporte. 
                      Entre em contato conosco antes de iniciar processos legais.
                    </p>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-foreground mb-2">2. Mediação</h5>
                    <p className="text-sm text-muted-foreground">
                      Em caso de disputa, podemos optar por mediação através de instituição 
                      reconhecida, dividindo os custos.
                    </p>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-foreground mb-2">3. Ação Judicial</h5>
                    <p className="text-sm text-muted-foreground">
                      Como último recurso, questões serão resolvidas no foro competente 
                      estabelecido nestes termos.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <h4 className="font-bold text-foreground mb-4">Outras Disposições</h4>
                <div className="space-y-4">
                  {[
                    {
                      title: "Integralidade",
                      description: "Estes termos constituem o acordo completo entre as partes"
                    },
                    {
                      title: "Independência das Cláusulas",
                      description: "Se uma cláusula for inválida, as demais permanecem válidas"
                    },
                    {
                      title: "Renúncia",
                      description: "A não aplicação de algum direito não constitui renúncia"
                    },
                    {
                      title: "Cessão",
                      description: "Podemos ceder nossos direitos; você não pode ceder os seus sem autorização"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Gavel className="w-4 h-4 text-[var(--monday-purple)] mt-0.5 flex-shrink-0" />
                      <div>
                        <h5 className="font-medium text-foreground text-sm">{item.title}</h5>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )
    }
  ];

  const currentSection = termsSections.find(section => section.id === activeSection);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-[var(--gray-light)] to-background relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--monday-green)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[var(--monday-blue)]/5 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-[var(--monday-green)]/10 text-[var(--monday-green)] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Scale className="w-4 h-4" />
              <span>Termos de Uso</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Termos de
              <br />
              <span className="text-gradient-primary">Uso</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Regras claras e transparentes para uso da plataforma. 
              Seus direitos e responsabilidades como usuário do ProjectFlow.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Vigência: 1º de fevereiro de 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Versão 2.3</span>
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
                  {termsSections.map((section) => {
                    const SectionIcon = section.icon;
                    return (
                      <button
                        key={section.id}
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-[12px] text-left transition-all duration-200 ${
                          activeSection === section.id
                            ? 'bg-[var(--monday-green)]/10 text-[var(--monday-green)] border border-[var(--monday-green)]/20'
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

      {/* Updates History */}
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
              Mantemos você informado sobre todas as mudanças nos termos
            </p>
          </motion.div>

          <div className="space-y-6">
            {termsUpdates.map((update, index) => (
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
                            <div className="w-1.5 h-1.5 bg-[var(--monday-green)] rounded-full mt-2 flex-shrink-0" />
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

      {/* Contact Support */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-[var(--monday-green)]/5 via-[var(--monday-blue)]/5 to-[var(--monday-purple)]/5 border-border rounded-[32px] shadow-soft-lg overflow-hidden">
              <CardContent className="p-12 text-center relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="grid grid-cols-12 grid-rows-8 w-full h-full">
                    {[...Array(96)].map((_, i) => (
                      <div key={i} className="border border-[var(--monday-green)]" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-full flex items-center justify-center">
                    <HelpCircle className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Dúvidas sobre os
                    <br />
                    <span className="text-gradient-primary">termos?</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Nossa equipe está disponível para esclarecer qualquer dúvida sobre 
                    estes termos de uso e suas implicações.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      size="lg"
                      onClick={onContactSupport}
                      className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 px-8 py-4 text-lg rounded-[16px]"
                    >
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Falar com suporte
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>

                    <Button 
                      size="lg"
                      variant="outline"
                      className="border-2 px-8 py-4 text-lg rounded-[16px]"
                    >
                      <BookOpen className="w-5 h-5 mr-2" />
                      Central de ajuda
                      <ExternalLink className="w-5 h-5 ml-2" />
                    </Button>
                  </div>

                  <div className="mt-8 text-sm text-muted-foreground">
                    <p>
                      <strong>Atendimento:</strong> Segunda a sexta, 9h às 18h | 
                      <strong> E-mail:</strong> legal@projectflow.com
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