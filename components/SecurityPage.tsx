"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Shield,
  Lock,
  Database,
  Eye,
  Key,
  Server,
  FileCheck,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Users,
  Globe,
  Zap,
  HardDrive,
  Cloud,
  UserCheck,
  Settings,
  Monitor,
  Smartphone,
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Info,
  Award,
  Fingerprint,
  ShieldCheck,
  LockKeyhole,
  CloudDownload,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Bug,
  Mail,
  Phone,
  Clock
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

interface SecurityFeature {
  title: string;
  description: string;
  details: string[];
  icon: React.ElementType;
  color: string;
}

interface Certification {
  name: string;
  description: string;
  status: 'certified' | 'in-progress' | 'planned';
  icon: React.ElementType;
}

interface SecurityFAQ {
  question: string;
  answer: string;
  category: 'general' | 'data' | 'access' | 'compliance';
}

interface SecurityPageProps {
  onReportVulnerability: () => void;
  onContactSecurity: () => void;
}

export function SecurityPage({ onReportVulnerability, onContactSecurity }: SecurityPageProps) {
  const [activeFeature, setActiveFeature] = useState<string>("encryption");

  const securityFeatures: SecurityFeature[] = [
    {
      title: "Criptografia Avançada",
      description: "Proteção de dados com criptografia militar de ponta a ponta",
      details: [
        "AES-256 para dados em repouso",
        "TLS 1.3 para dados em trânsito",
        "Chaves de criptografia rotacionadas automaticamente",
        "Algoritmos aprovados pela NSA e FIPS 140-2",
        "Criptografia de banco de dados em nível de campo",
        "Zero-knowledge encryption para dados sensíveis"
      ],
      icon: Lock,
      color: "var(--monday-green)"
    },
    {
      title: "Backups Inteligentes",
      description: "Sistema automatizado de backup e recuperação de desastres",
      details: [
        "Backups automatizados a cada 15 minutos",
        "Replicação cross-region em 3 data centers",
        "Retenção de 90 dias com versionamento",
        "Teste de restauração mensal automatizado",
        "RTO de 4 horas e RPO de 15 minutos",
        "Backup criptografado com chaves separadas"
      ],
      icon: HardDrive,
      color: "var(--monday-blue)"
    },
    {
      title: "Certificações",
      description: "Conformidade com os mais altos padrões internacionais",
      details: [
        "SOC 2 Type II auditado anualmente",
        "ISO 27001:2013 certificado",
        "LGPD/GDPR compliant",
        "PCI DSS Level 1 para pagamentos",
        "HIPAA Business Associate Agreement",
        "Penetration testing trimestral"
      ],
      icon: Award,
      color: "var(--monday-purple)"
    },
    {
      title: "Controles de Acesso",
      description: "Autenticação multi-fator e controle granular de permissões",
      details: [
        "SSO com SAML 2.0 e OpenID Connect",
        "Autenticação de dois fatores obrigatória",
        "RBAC com princípio de menor privilégio",
        "Auditoria completa de acessos e ações",
        "Sessões com timeout automático",
        "Detecção de anomalias comportamentais"
      ],
      icon: UserCheck,
      color: "var(--monday-orange)"
    }
  ];

  const certifications: Certification[] = [
    {
      name: "SOC 2 Type II",
      description: "Controles de segurança, disponibilidade e confidencialidade auditados",
      status: 'certified',
      icon: ShieldCheck
    },
    {
      name: "ISO 27001",
      description: "Sistema de gestão de segurança da informação certificado",
      status: 'certified',
      icon: Award
    },
    {
      name: "LGPD Compliant",
      description: "Conformidade com Lei Geral de Proteção de Dados brasileira",
      status: 'certified',
      icon: FileCheck
    },
    {
      name: "PCI DSS",
      description: "Padrão de segurança para processamento de cartões",
      status: 'in-progress',
      icon: Shield
    },
    {
      name: "FedRAMP",
      description: "Autorização para governo americano",
      status: 'planned',
      icon: Globe
    },
    {
      name: "HIPAA",
      description: "Proteção de informações de saúde",
      status: 'planned',
      icon: FileCheck
    }
  ];

  const securityFAQs: SecurityFAQ[] = [
    {
      question: "Como vocês protegem meus dados pessoais?",
      answer: "Utilizamos criptografia AES-256 para todos os dados armazenados e TLS 1.3 para transmissão. Seus dados são segmentados e nunca armazenados em texto plano. Além disso, implementamos controles de acesso rigorosos e auditoria completa de todas as ações.",
      category: 'data'
    },
    {
      question: "Onde ficam armazenados os dados da minha empresa?",
      answer: "Todos os dados são armazenados em data centers certificados SOC 2 localizados no Brasil, garantindo conformidade com a LGPD. Mantemos réplicas em 3 zonas de disponibilidade diferentes para máxima redundância.",
      category: 'data'
    },
    {
      question: "Como funciona a autenticação de dois fatores?",
      answer: "Oferecemos múltiplas opções: SMS, aplicativos authenticator (Google, Authy), chaves de segurança FIDO2 e autenticação biométrica. Recomendamos fortemente o uso de aplicativos authenticator ou chaves físicas para máxima segurança.",
      category: 'access'
    },
    {
      question: "Vocês fazem testes de segurança regularmente?",
      answer: "Sim, realizamos penetration testing trimestral com empresas especializadas, vulnerability scanning contínuo, e bug bounty program. Todos os resultados são revisados e correções são implementadas em até 48 horas para vulnerabilidades críticas.",
      category: 'general'
    },
    {
      question: "Como posso configurar SSO para minha empresa?",
      answer: "Suportamos SAML 2.0, OpenID Connect e OAuth 2.0. Nosso time de suporte pode ajudar na configuração com provedores como Azure AD, Okta, Google Workspace e outros. O processo leva cerca de 30 minutos.",
      category: 'access'
    },
    {
      question: "Vocês são conformes com LGPD e GDPR?",
      answer: "Sim, somos 100% conformes com LGPD e GDPR. Temos um DPO dedicado, processos claros para exercício de direitos dos titulares, e auditoria regular de conformidade. Você pode exercer seus direitos a qualquer momento.",
      category: 'compliance'
    },
    {
      question: "Como é feito o backup dos meus dados?",
      answer: "Backups automatizados ocorrem a cada 15 minutos com replicação cross-region. Mantemos 90 dias de histórico com versionamento. Testamos a integridade dos backups mensalmente e garantimos RTO de 4 horas em caso de incidente.",
      category: 'data'
    },
    {
      question: "Quem tem acesso aos meus dados?",
      answer: "Seguimos o princípio de menor privilégio. Apenas funcionários autorizados têm acesso mínimo necessário para suas funções. Todo acesso é logado e auditado. Clientes mantêm controle total sobre permissões de usuários.",
      category: 'access'
    }
  ];

  const getFAQsByCategory = (category: string) => {
    return securityFAQs.filter(faq => faq.category === category);
  };

  const faqCategories = [
    { id: 'general', name: 'Geral', icon: HelpCircle },
    { id: 'data', name: 'Proteção de Dados', icon: Database },
    { id: 'access', name: 'Controle de Acesso', icon: Key },
    { id: 'compliance', name: 'Conformidade', icon: FileCheck }
  ];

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
              <Shield className="w-4 h-4" />
              <span>Segurança e Confiabilidade</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Segurança de
              <br />
              <span className="text-gradient-primary">Nível Militar</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Protegemos seus dados com os mais altos padrões de segurança da indústria. 
              Transparência total sobre como mantemos sua informação segura.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[var(--monday-green)]" />
                <span>SOC 2 Type II Certificado</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-[var(--monday-green)]" />
                <span>ISO 27001 Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileCheck className="w-4 h-4 text-[var(--monday-green)]" />
                <span>LGPD Conforme</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Como Protegemos <span className="text-gradient-primary">Seus Dados</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Múltiplas camadas de segurança trabalhando 24/7 para manter suas informações protegidas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {securityFeatures.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border-border h-full group hover:shadow-soft-lg transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-start space-x-4 mb-6">
                        <div 
                          className="w-12 h-12 rounded-[12px] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                          style={{ backgroundColor: `${feature.color}15` }}
                        >
                          <FeatureIcon className="w-6 h-6" style={{ color: feature.color }} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                          <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        {feature.details.map((detail, idx) => (
                          <div key={idx} className="flex items-start space-x-3">
                            <CheckCircle className="w-4 h-4 text-[var(--monday-green)] mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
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
              Certificações e <span className="text-gradient-primary">Conformidade</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Auditados e certificados pelos mais rigorosos padrões internacionais
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => {
              const CertIcon = cert.icon;
              return (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border-border h-full">
                    <CardContent className="p-6 text-center">
                      <div className="flex justify-center mb-4">
                        <div 
                          className="w-16 h-16 rounded-[16px] flex items-center justify-center"
                          style={{ 
                            backgroundColor: cert.status === 'certified' ? 'var(--monday-green)15' : 
                                             cert.status === 'in-progress' ? 'var(--monday-blue)15' : 
                                             'var(--monday-yellow)15'
                          }}
                        >
                          <CertIcon 
                            className="w-8 h-8" 
                            style={{ 
                              color: cert.status === 'certified' ? 'var(--monday-green)' : 
                                     cert.status === 'in-progress' ? 'var(--monday-blue)' : 
                                     'var(--monday-yellow)'
                            }} 
                          />
                        </div>
                      </div>
                      
                      <h3 className="font-bold text-foreground mb-2">{cert.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{cert.description}</p>
                      
                      <Badge 
                        className={`text-xs ${
                          cert.status === 'certified' ? 'bg-[var(--monday-green)]/10 text-[var(--monday-green)]' :
                          cert.status === 'in-progress' ? 'bg-[var(--monday-blue)]/10 text-[var(--monday-blue)]' :
                          'bg-[var(--monday-yellow)]/10 text-[var(--monday-yellow)]'
                        }`}
                      >
                        {cert.status === 'certified' && '✓ Certificado'}
                        {cert.status === 'in-progress' && '⏳ Em progresso'}
                        {cert.status === 'planned' && '📅 Planejado'}
                      </Badge>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security Stats */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  number: "99.99%",
                  label: "Uptime SLA",
                  description: "Disponibilidade garantida",
                  icon: Zap,
                  color: "var(--monday-green)"
                },
                {
                  number: "15min",
                  label: "Backup Interval",
                  description: "Frequência de backup",
                  icon: CloudDownload,
                  color: "var(--monday-blue)"
                },
                {
                  number: "4h",
                  label: "Recovery Time",
                  description: "Tempo de recuperação",
                  icon: Clock,
                  color: "var(--monday-purple)"
                },
                {
                  number: "24/7",
                  label: "Security Monitoring",
                  description: "Monitoramento contínuo",
                  icon: Eye,
                  color: "var(--monday-orange)"
                }
              ].map((stat, index) => {
                const StatIcon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="border-border text-center">
                      <CardContent className="p-6">
                        <div 
                          className="w-12 h-12 mx-auto mb-4 rounded-[12px] flex items-center justify-center"
                          style={{ backgroundColor: `${stat.color}15` }}
                        >
                          <StatIcon className="w-6 h-6" style={{ color: stat.color }} />
                        </div>
                        <div className="text-2xl font-bold text-foreground mb-1">{stat.number}</div>
                        <div className="font-medium text-foreground mb-1">{stat.label}</div>
                        <div className="text-sm text-muted-foreground">{stat.description}</div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Security FAQ */}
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
              Perguntas sobre <span className="text-gradient-primary">Segurança</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Respostas às dúvidas mais comuns sobre como protegemos seus dados
            </p>
          </motion.div>

          <div className="space-y-8">
            {faqCategories.map((category, categoryIndex) => {
              const CategoryIcon = category.icon;
              const categoryFAQs = getFAQsByCategory(category.id);
              
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                >
                  <Card className="border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-10 h-10 rounded-[12px] bg-[var(--monday-green)]/15 flex items-center justify-center">
                          <CategoryIcon className="w-5 h-5 text-[var(--monday-green)]" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{category.name}</h3>
                      </div>
                      
                      <Accordion type="single" collapsible className="w-full">
                        {categoryFAQs.map((faq, faqIndex) => (
                          <AccordionItem key={faqIndex} value={`${category.id}-${faqIndex}`}>
                            <AccordionTrigger className="text-left hover:no-underline">
                              <span className="font-medium text-foreground">{faq.question}</span>
                            </AccordionTrigger>
                            <AccordionContent>
                              <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Report Vulnerability CTA */}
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
                    <Bug className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    Encontrou uma
                    <br />
                    <span className="text-gradient-primary">vulnerabilidade?</span>
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Ajude-nos a manter o ProjectFlow seguro. Relatamos responsavelmente 
                    e recompensamos descobertas legítimas de segurança.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      size="lg"
                      onClick={onReportVulnerability}
                      className="bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 px-8 py-4 text-lg rounded-[16px]"
                    >
                      <Bug className="w-5 h-5 mr-2" />
                      Reportar vulnerabilidade
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>

                    <Button 
                      size="lg"
                      variant="outline"
                      onClick={onContactSecurity}
                      className="border-2 px-8 py-4 text-lg rounded-[16px]"
                    >
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Contatar segurança
                    </Button>
                  </div>

                  <div className="mt-8 p-6 bg-background/50 rounded-[16px] border border-border">
                    <h3 className="font-bold text-foreground mb-4">Responsible Disclosure</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-[var(--monday-green)]" />
                        <span>security@projectflow.com</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Shield className="w-4 h-4 text-[var(--monday-green)]" />
                        <span>Resposta em 24h</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Award className="w-4 h-4 text-[var(--monday-green)]" />
                        <span>Bug bounty program</span>
                      </div>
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