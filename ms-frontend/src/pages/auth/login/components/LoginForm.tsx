import { useState } from 'react';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../../../../contexts/AuthContext';

interface LoginFormProps {
  onNavigate?: (path: string) => void;
}

export function LoginForm({ onNavigate }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth(); // <-- Pegue a função de login

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Chama a função do contexto (agora ela é async)
      await login(email);

      if (onNavigate) {
        onNavigate('/'); // Redireciona para a Home em caso de sucesso
      }
    } catch (error) {
      console.error("Erro ao fazer login", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <h2
          className="text-3xl font-bold mb-2"
          style={{
            color: 'var(--rouppa-earthy-red)',
            fontFamily: "var(--rouppa-title-font)",
          }}
        >
          Bem-vindo de volta
        </h2>
        <p className="text-gray-600">Entre com seus dados para acessar a Rouppa.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            E-mail
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              // Correção aplicada aqui: usando Tailwind para a cor do ring e removendo o style
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--rouppa-primary)] focus:border-transparent transition-all outline-none"
              placeholder="seu@email.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Senha
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              // Correção aplicada aqui também para manter o padrão
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--rouppa-primary)] focus:border-transparent transition-all outline-none"
              placeholder="••••••••"
            />
          </div>
          <div className="flex justify-end mt-2">
            <button type="button" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Esqueceu a senha?
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-lg font-semibold text-lg transition flex items-center justify-center gap-2 shadow-lg ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
          style={{ backgroundColor: 'var(--rouppa-primary)', color: 'white' }}
        >
          {isLoading ? 'Entrando...' : 'Entrar'}
          {!isLoading && <ArrowRight className="h-5 w-5" />}
        </button>
      </form>

      <p className="mt-8 text-center text-gray-600">
        Não tem uma conta?{' '}
        <button
          onClick={() => onNavigate && onNavigate('/register')}
          className="font-semibold hover:underline"
          style={{ color: 'var(--rouppa-accent-caramel)' }}
        >
          Cadastre-se
        </button>
      </p>
    </div>
  );
}