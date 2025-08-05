"use client";

import { motion } from "motion/react";
import { Github, Twitter, Linkedin, Instagram, Globe } from "lucide-react";

interface FooterProps {
  onNavigateToFeatures?: () => void;
  onNavigateToIntegrations?: () => void;
  onNavigateToAPI?: () => void;
  onNavigateToAutomations?: () => void;
  onNavigateToAbout?: () => void;
  onNavigateToCareers?: () => void;
  onNavigateToPress?: () => void;
  onNavigateToPartners?: () => void;
  onNavigateToHelp?: () => void;
  onNavigateToCommunity?: () => void;
  onNavigateToContact?: () => void;
  onNavigateToStatus?: () => void;
  onNavigateToPrivacy?: () => void;
  onNavigateToTerms?: () => void;
  onNavigateToCookies?: () => void;
  onNavigateToSecurity?: () => void;
}

export function Footer({ onNavigateToFeatures, onNavigateToIntegrations, onNavigateToAPI, onNavigateToAutomations, onNavigateToAbout, onNavigateToCareers, onNavigateToPress, onNavigateToPartners, onNavigateToHelp, onNavigateToCommunity, onNavigateToContact, onNavigateToStatus, onNavigateToPrivacy, onNavigateToTerms, onNavigateToCookies, onNavigateToSecurity }: FooterProps) {
  const footerSections = [
    {
      title: "Produto",
      links: [
        { name: "Recursos", href: "#", onClick: onNavigateToFeatures },
        { name: "Integrações", href: "#", onClick: onNavigateToIntegrations },
        { name: "API", href: "#", onClick: onNavigateToAPI },
        { name: "Automações", href: "#", onClick: onNavigateToAutomations },
      ]
    },
    {
      title: "Empresa",
      links: [
        { name: "Sobre nós", href: "#", onClick: onNavigateToAbout },
        { name: "Carreiras", href: "#", onClick: onNavigateToCareers },
        { name: "Imprensa", href: "#", onClick: onNavigateToPress },
        { name: "Parceiros", href: "#", onClick: onNavigateToPartners },
      ]
    },
    {
      title: "Suporte",
      links: [
        { name: "Central de ajuda", href: "#", onClick: onNavigateToHelp },
        { name: "Comunidade", href: "#", onClick: onNavigateToCommunity },
        { name: "Contato", href: "#", onClick: onNavigateToContact },
        { name: "Status", href: "#", onClick: onNavigateToStatus },
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacidade", href: "#", onClick: onNavigateToPrivacy },
        { name: "Termos", href: "#", onClick: onNavigateToTerms },
        { name: "Cookies", href: "#", onClick: onNavigateToCookies },
        { name: "Segurança", href: "#", onClick: onNavigateToSecurity },
      ]
    }
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  const languages = ["Português", "English", "Español", "Français"];

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] flex items-center justify-center mr-4">
                <div className="w-5 h-5 bg-white rounded-sm"></div>
              </div>
              <span className="text-2xl font-bold text-foreground">ProjectFlow</span>
            </div>
            <p className="text-muted-foreground mb-8 leading-relaxed max-w-md">
              A plataforma de trabalho visual que transforma a maneira como equipes colaboram e entregam projetos de forma eficiente.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-accent hover:bg-[var(--monday-blue)] border border-border hover:border-[var(--monday-blue)] flex items-center justify-center transition-all duration-200 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-muted-foreground group-hover:text-white transition-colors duration-200" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * sectionIndex }}
              className="lg:col-span-1"
            >
              <h3 className="text-foreground font-semibold mb-6">{section.title}</h3>
              <ul className="space-y-4">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.05 * linkIndex }}
                  >
                    {link.onClick ? (
                      <button
                        onClick={link.onClick}
                        className="text-muted-foreground hover:text-[var(--monday-blue)] transition-colors duration-200 relative group text-left"
                      >
                        {link.name}
                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--monday-blue)] transition-all duration-200 group-hover:w-full"></div>
                      </button>
                    ) : (
                      <a
                        href={link.href}
                        className="text-muted-foreground hover:text-[var(--monday-blue)] transition-colors duration-200 relative group"
                      >
                        {link.name}
                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--monday-blue)] transition-all duration-200 group-hover:w-full"></div>
                      </a>
                    )}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-between pt-8 mt-16 border-t border-border"
        >
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <p className="text-sm text-muted-foreground">
              © 2024 ProjectFlow. Todos os direitos reservados.
            </p>
            
            {/* Language Selector */}
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <select className="bg-transparent text-sm text-muted-foreground border border-border rounded-lg px-3 py-1 hover:border-[var(--monday-blue)] focus:border-[var(--monday-blue)] focus:outline-none transition-colors duration-200">
                {languages.map((language) => (
                  <option key={language} value={language} className="bg-background text-foreground">
                    {language}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <span className="text-sm text-muted-foreground">Status:</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-[var(--monday-green)] rounded-full animate-pulse"></div>
              <span className="text-sm text-[var(--monday-green)] font-medium">Todos os sistemas operacionais</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}