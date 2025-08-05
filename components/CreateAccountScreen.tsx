"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { motion } from "motion/react";
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, Globe } from "lucide-react";
import { useAuth } from "./AuthContext";
import { toast } from "sonner@2.0.3";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { AlertTriangle } from "lucide-react";

interface CreateAccountScreenProps {
  onBackToLogin: (email?: string) => void;
  onAccountCreated: (email: string) => void;
}

export function CreateAccountScreen({ onBackToLogin, onAccountCreated }: CreateAccountScreenProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showUserExistsPrompt, setShowUserExistsPrompt] = useState(false);
  const [existingEmail, setExistingEmail] = useState('');
  const { signUp, serverHealthy, checkEmailExists } = useAuth();

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Nome é obrigatório";
    }
    
    if (!formData.email) {
      newErrors.email = "E-mail é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "E-mail inválido";
    }
    
    if (!formData.password) {
      newErrors.password = "Senha é obrigatória";
    } else if (formData.password.length < 8) {
      newErrors.password = "Senha deve ter pelo menos 8 caracteres";
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirmação de senha é obrigatória";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Senhas não coincidem";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || isLoading) return;

    setIsLoading(true);
    try {
      await signUp(formData.email, formData.password, formData.name);
      toast.success("Conta criada com sucesso!");
      onAccountCreated(formData.email);
    } catch (error) {
      console.error('Error creating account:', error);
      
      // Check if it's a "user already exists" error
      if (error instanceof Error && error.name === 'UserAlreadyExistsError') {
        setExistingEmail(formData.email);
        setShowUserExistsPrompt(true);
        toast.info("Este e-mail já possui uma conta");
      } else {
        toast.error(error instanceof Error ? error.message : 'Erro ao criar conta');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoToLogin = () => {
    setShowUserExistsPrompt(false);
    onBackToLogin(existingEmail);
  };

  const handleCheckEmailExists = async (email: string) => {
    if (email && email.includes('@')) {
      try {
        const exists = await checkEmailExists(email);
        if (exists) {
          setErrors(prev => ({ 
            ...prev, 
            email: "Este e-mail já possui uma conta. Faça login para continuar." 
          }));
        }
      } catch (error) {
        // Ignore check errors, let the user proceed
      }
    }
  };

  const handleSocialSignup = async (provider: 'google' | 'microsoft') => {
    try {
      // TODO: Implement social signup
      toast.info(`Cadastro com ${provider === 'google' ? 'Google' : 'Microsoft'} em breve`);
    } catch (error) {
      console.error('Error with social signup:', error);
      toast.error('Erro no cadastro social');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute top-32 right-24 w-28 h-28 rounded-full bg-gradient-to-br from-[var(--monday-green)]/5 to-[var(--monday-yellow)]/5"
        ></motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-32 left-24 w-20 h-20 rounded-full bg-gradient-to-br from-[var(--monday-purple)]/5 to-[var(--monday-pink)]/5"
        ></motion.div>
      </div>

      {/* Create Account Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-card rounded-3xl shadow-soft-lg border border-border p-8">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-6"
          >
            <Button
              variant="ghost"
              onClick={onBackToLogin}
              className="text-muted-foreground hover:text-card-foreground p-2 h-auto"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao login
            </Button>
          </motion.div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex justify-center mb-8"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--monday-blue)] to-[var(--monday-purple)] flex items-center justify-center mr-3">
                <div className="w-6 h-6 bg-white rounded-sm"></div>
              </div>
              <span className="text-2xl font-bold text-card-foreground">WorkFlow</span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl font-bold text-card-foreground mb-2">
              Criar sua conta
            </h1>
            <p className="text-muted-foreground">
              Comece sua jornada de produtividade
            </p>
          </motion.div>

          {/* Server Status Alert */}
          {!serverHealthy && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Servidor Indisponível</AlertTitle>
                <AlertDescription>
                  O servidor está temporariamente indisponível. Tente novamente em alguns minutos.
                </AlertDescription>
              </Alert>
            </motion.div>
          )}

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="space-y-6"
          >
            {/* Name Field */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-card-foreground font-medium">
                Nome completo
              </Label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Seu nome completo"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={`h-14 pl-12 pr-4 text-lg bg-input-background border-2 transition-all duration-200 text-card-foreground placeholder:text-muted-foreground ${
                    errors.name 
                      ? 'border-destructive focus:border-destructive' 
                      : 'border-border/50 focus:border-[var(--monday-green)]'
                  }`}
                  style={{ borderRadius: '16px' }}
                />
              </div>
              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-destructive"
                >
                  {errors.name}
                </motion.p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-card-foreground font-medium">
                E-mail
              </Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => {
                    handleInputChange('email', e.target.value);
                    // Clear existing email error and check if email exists after a delay
                    if (errors.email) {
                      setErrors(prev => ({ ...prev, email: '' }));
                    }
                    
                    // Debounce email check
                    const timeoutId = setTimeout(() => {
                      handleCheckEmailExists(e.target.value);
                    }, 1000);
                    
                    return () => clearTimeout(timeoutId);
                  }}
                  className={`h-14 pl-12 pr-4 text-lg bg-input-background border-2 transition-all duration-200 text-card-foreground placeholder:text-muted-foreground ${
                    errors.email 
                      ? 'border-destructive focus:border-destructive' 
                      : 'border-border/50 focus:border-[var(--monday-green)]'
                  }`}
                  style={{ borderRadius: '16px' }}
                />
              </div>
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-destructive"
                >
                  {errors.email}
                </motion.p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-card-foreground font-medium">
                Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Mínimo 8 caracteres"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`h-14 pl-12 pr-12 text-lg bg-input-background border-2 transition-all duration-200 text-card-foreground placeholder:text-muted-foreground ${
                    errors.password 
                      ? 'border-destructive focus:border-destructive' 
                      : 'border-border/50 focus:border-[var(--monday-green)]'
                  }`}
                  style={{ borderRadius: '16px' }}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 w-10 h-10 hover:bg-accent text-muted-foreground hover:text-card-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </Button>
              </div>
              {errors.password && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-destructive"
                >
                  {errors.password}
                </motion.p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-card-foreground font-medium">
                Confirmar senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirme sua senha"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  className={`h-14 pl-12 pr-12 text-lg bg-input-background border-2 transition-all duration-200 text-card-foreground placeholder:text-muted-foreground ${
                    errors.confirmPassword 
                      ? 'border-destructive focus:border-destructive' 
                      : 'border-border/50 focus:border-[var(--monday-green)]'
                  }`}
                  style={{ borderRadius: '16px' }}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 w-10 h-10 hover:bg-accent text-muted-foreground hover:text-card-foreground"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </Button>
              </div>
              {errors.confirmPassword && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-destructive"
                >
                  {errors.confirmPassword}
                </motion.p>
              )}
            </div>

            {/* Create Account Button */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-14 bg-[var(--monday-green)] hover:bg-[var(--monday-green)]/90 text-white font-semibold text-lg border-0 shadow-lg hover:shadow-xl transition-all duration-200"
                style={{ borderRadius: '16px' }}
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  "Criar conta"
                )}
              </Button>
            </motion.div>
          </motion.form>

          {/* Separator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex items-center my-8"
          >
            <Separator className="flex-1" />
            <span className="px-4 text-sm text-muted-foreground font-medium">ou</span>
            <Separator className="flex-1" />
          </motion.div>

          {/* Social Signup */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="space-y-4"
          >
            <Button
              type="button"
              variant="outline"
              onClick={() => handleSocialSignup('google')}
              className="w-full h-12 border-2 border-border hover:border-[var(--monday-green)] hover:bg-accent/50 text-card-foreground font-medium transition-all duration-200"
              style={{ borderRadius: '12px' }}
            >
              <div className="w-5 h-5 rounded mr-3 bg-gradient-to-br from-[#4285F4] to-[#EA4335] flex items-center justify-center">
                <span className="text-white text-xs font-bold">G</span>
              </div>
              Continuar com Google
            </Button>
            
            <Button
              type="button"
              variant="outline"
              onClick={() => handleSocialSignup('microsoft')}
              className="w-full h-12 border-2 border-border hover:border-[var(--monday-green)] hover:bg-accent/50 text-card-foreground font-medium transition-all duration-200"
              style={{ borderRadius: '12px' }}
            >
              <div className="w-5 h-5 rounded mr-3 bg-[#00A4EF] flex items-center justify-center">
                <span className="text-white text-xs font-bold">M</span>
              </div>
              Continuar com Microsoft
            </Button>
          </motion.div>

          {/* User Already Exists Prompt */}
          {showUserExistsPrompt && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
            >
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Conta já existe</AlertTitle>
                <AlertDescription className="mt-2 space-y-3">
                  <p className="text-sm">
                    O e-mail <strong>{existingEmail}</strong> já possui uma conta registrada.
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      onClick={handleGoToLogin}
                      className="flex-1 bg-[var(--monday-green)] hover:bg-[var(--monday-green)]/90"
                    >
                      Fazer Login
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowUserExistsPrompt(false)}
                      className="flex-1"
                    >
                      Usar outro e-mail
                    </Button>
                  </div>
                </AlertDescription>
              </Alert>
            </motion.div>
          )}

          {/* Terms */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="text-center mt-8"
          >
            <p className="text-sm text-muted-foreground">
              Ao criar uma conta, você concorda com nossos{" "}
              <a href="#" className="text-[var(--monday-green)] hover:underline">
                Termos de Uso
              </a>{" "}
              e{" "}
              <a href="#" className="text-[var(--monday-green)] hover:underline">
                Política de Privacidade
              </a>
            </p>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="mt-8 text-center"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Globe className="w-4 h-4 text-muted-foreground" />
            <select className="bg-transparent text-sm text-muted-foreground border border-border rounded-lg px-3 py-1 hover:border-[var(--monday-green)] focus:border-[var(--monday-green)] focus:outline-none transition-colors duration-200">
              <option value="pt" className="bg-card text-card-foreground">Português</option>
              <option value="en" className="bg-card text-card-foreground">English</option>
              <option value="es" className="bg-card text-card-foreground">Español</option>
              <option value="fr" className="bg-card text-card-foreground">Français</option>
            </select>
          </div>
          
          <p className="text-xs text-muted-foreground">
            © 2024 WorkFlow. Todos os direitos reservados.
          </p>
        </motion.footer>
      </motion.div>
    </div>
  );
}