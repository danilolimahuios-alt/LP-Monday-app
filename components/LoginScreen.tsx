"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { motion, AnimatePresence } from "motion/react";
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  ArrowLeft, 
  Loader2, 
  AlertTriangle,
  Zap
} from "lucide-react";
import { useAuth } from "./AuthContext";
import { toast } from "sonner@2.0.3";
import { Card, CardContent, CardHeader } from "./ui/card";

interface LoginScreenProps {
  onForgotPassword: () => void;
  onCreateAccount: () => void;
  onBack?: () => void;
  initialEmail?: string;
}

export function LoginScreen({ onForgotPassword, onCreateAccount, onBack, initialEmail }: LoginScreenProps) {
  const [email, setEmail] = useState(initialEmail || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const { signIn, serverHealthy } = useAuth();

  // Update email when initialEmail prop changes
  useEffect(() => {
    if (initialEmail) {
      setEmail(initialEmail);
    }
  }, [initialEmail]);

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};
    
    if (!email) {
      newErrors.email = "E-mail é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "E-mail inválido";
    }
    
    if (!password) {
      newErrors.password = "Senha é obrigatória";
    } else if (password.length < 6) {
      newErrors.password = "Senha deve ter pelo menos 6 caracteres";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || isLoading) return;

    setIsLoading(true);
    setErrors({});
    
    try {
      await signIn(email, password);
      toast.success("Login realizado com sucesso!");
      
      // Save "remember me" preference if checked
      if (rememberMe) {
        localStorage.setItem('rememberEmail', email);
      } else {
        localStorage.removeItem('rememberEmail');
      }
    } catch (error) {
      console.error('Error signing in:', error);
      const errorMessage = error instanceof Error ? error.message : 'Erro no login';
      toast.error(errorMessage);
      setErrors({ general: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      // Default behavior - could navigate to home or previous page
      window.history.back();
    }
  };

  // Load remembered email on component mount
  useEffect(() => {
    const rememberedEmail = localStorage.getItem('rememberEmail');
    if (rememberedEmail && !initialEmail) {
      setEmail(rememberedEmail);
      setRememberMe(true);
    }
  }, [initialEmail]);

  return (
    <div className="min-h-screen bg-[var(--gray-light)] flex flex-col">
      {/* Simple Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Back Button + Logo */}
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBack}
                className="text-muted-foreground hover:text-foreground rounded-[12px] -ml-2"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              
              <div className="h-8 w-px bg-border" />
              
              {/* Logo */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[var(--monday-green)] to-[var(--monday-blue)] rounded-[12px] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-lg font-bold text-foreground">ProjectFlow</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Login Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-white shadow-soft-lg border border-border rounded-[24px] overflow-hidden">
              <CardHeader className="px-8 pt-8 pb-6 text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-2xl font-bold text-foreground"
                >
                  Acesse sua conta
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-muted-foreground mt-2"
                >
                  Entre para continuar no ProjectFlow
                </motion.p>
              </CardHeader>

              <CardContent className="px-8 pb-8">
                {/* Error Message */}
                <AnimatePresence>
                  {errors.general && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                      animate={{ opacity: 1, height: "auto", marginBottom: 24 }}
                      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-destructive/10 border border-destructive/20 rounded-[16px] p-4 flex items-center space-x-3"
                    >
                      <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0" />
                      <p className="text-destructive text-sm">{errors.general}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Login Form */}
                <motion.form
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Email Field */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-medium">
                      E-mail
                    </Label>
                    <div className="relative">
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors(prev => ({ ...prev, email: undefined }));
                        }}
                        className={`h-12 pl-12 pr-4 rounded-[16px] border-2 transition-all duration-200 ${
                          errors.email 
                            ? 'border-destructive focus:border-destructive' 
                            : 'border-border focus:border-[var(--monday-blue)]'
                        }`}
                        disabled={isLoading}
                        autoComplete="email"
                      />
                      <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                    </div>
                    <AnimatePresence>
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="text-destructive text-sm"
                        >
                          {errors.email}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password" className="font-medium">
                        Senha
                      </Label>
                      <button
                        type="button"
                        onClick={onForgotPassword}
                        className="text-sm text-[var(--monday-blue)] hover:text-[var(--monday-blue)]/80 transition-colors font-medium"
                        disabled={isLoading}
                      >
                        Esqueci minha senha
                      </button>
                    </div>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Digite sua senha"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errors.password) setErrors(prev => ({ ...prev, password: undefined }));
                        }}
                        className={`h-12 pl-12 pr-12 rounded-[16px] border-2 transition-all duration-200 ${
                          errors.password 
                            ? 'border-destructive focus:border-destructive' 
                            : 'border-border focus:border-[var(--monday-blue)]'
                        }`}
                        disabled={isLoading}
                        autoComplete="current-password"
                      />
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 hover:bg-accent/50 rounded-[8px]"
                        disabled={isLoading}
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                    <AnimatePresence>
                      {errors.password && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="text-destructive text-sm"
                        >
                          {errors.password}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Remember Me Checkbox */}
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                      disabled={isLoading}
                      className="rounded-[6px]"
                    />
                    <Label 
                      htmlFor="remember" 
                      className="text-sm text-muted-foreground cursor-pointer select-none"
                    >
                      Lembrar de mim
                    </Label>
                  </div>

                  {/* Login Button */}
                  <Button
                    type="submit"
                    disabled={isLoading || !serverHealthy}
                    className="w-full h-12 font-semibold rounded-[16px] bg-gradient-to-r from-[var(--monday-green)] to-[var(--monday-blue)] text-white hover:opacity-90 transition-opacity duration-200 shadow-soft"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Entrando...
                      </>
                    ) : (
                      'Entrar'
                    )}
                  </Button>
                </motion.form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Create Account Link */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-8 text-center"
          >
            <p className="text-muted-foreground">
              Ainda não tem uma conta?{' '}
              <button
                type="button"
                onClick={onCreateAccount}
                className="text-[var(--monday-blue)] hover:text-[var(--monday-blue)]/80 font-semibold transition-colors py-1 px-2 rounded-lg hover:bg-[var(--monday-blue)]/5"
                disabled={isLoading}
              >
                Comece grátis
              </button>
            </p>
          </motion.div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="bg-white border-t border-border py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <a 
                href="#" 
                className="hover:text-foreground transition-colors py-1 px-2 rounded hover:bg-accent/50"
              >
                Privacidade
              </a>
              <a 
                href="#" 
                className="hover:text-foreground transition-colors py-1 px-2 rounded hover:bg-accent/50"
              >
                Termos
              </a>
              <a 
                href="#" 
                className="hover:text-foreground transition-colors py-1 px-2 rounded hover:bg-accent/50"
              >
                Suporte
              </a>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2024 ProjectFlow. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}