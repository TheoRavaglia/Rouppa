import { useState } from 'react';
import { User, Mail, Lock, ArrowRight, Store, CreditCard } from 'lucide-react';
import { useAuth } from '../../../../contexts/AuthContext';

interface RegisterFormProps {
  onNavigate?: (path: string) => void;
}

export function RegisterForm({ onNavigate }: RegisterFormProps) {
  // Novos estados para controlar o tipo de conta e o documento
  const [accountType, setAccountType] = useState<'user' | 'shop'>('user');
  const [document, setDocument] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulando o tempo de requisição
      await new Promise(resolve => setTimeout(resolve, 800));

      // FUTURO: Aqui você enviaria o accountType e o document para o backend
      // await api.post('/auth/register', { name, email, password, role: accountType, document });

      // Fazendo o login automático
      await login(email, name);

      if (onNavigate) {
        onNavigate('/');
      }
    } catch (error) {
      console.error("Erro ao criar conta", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Função para limpar o documento ao trocar de tipo (evita enviar CPF no lugar de CNPJ)
  const handleToggleType = (type: 'user' | 'shop') => {
    setAccountType(type);
    setDocument('');
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <h2
          className="text-3xl font-bold mb-2"
          style={{
            color: 'var(--rouppa-accent-caramel)',
            fontFamily: "var(--rouppa-title-font)",
          }}
        >
          Crie sua Conta
        </h2>
        <p className="text-gray-600">Junte-se à nossa comunidade sustentável.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Toggle de Tipo de Conta */}
        <div className="flex p-1 mb-6 bg-gray-100 rounded-lg">
          <button
            type="button"
            onClick={() => handleToggleType('user')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-md transition-all ${accountType === 'user'
                ? 'bg-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
              }`}
            style={accountType === 'user' ? { color: 'var(--rouppa-accent-caramel)' } : {}}
          >
            <User className="h-4 w-4" />
            Para Você
          </button>
          <button
            type="button"
            onClick={() => handleToggleType('shop')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-md transition-all ${accountType === 'shop'
                ? 'bg-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
              }`}
            style={accountType === 'shop' ? { color: 'var(--rouppa-accent-caramel)' } : {}}
          >
            <Store className="h-4 w-4" />
            Para Lojas
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {accountType === 'shop' ? 'Nome da Loja' : 'Nome Completo'}
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {accountType === 'shop' ? <Store className="h-5 w-5 text-gray-400" /> : <User className="h-5 w-5 text-gray-400" />}
            </div>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--rouppa-accent-caramel)] focus:border-transparent transition-all outline-none"
              placeholder={accountType === 'shop' ? "Rouppa Vintage Store" : "João Silva"}
            />
          </div>
        </div>

        {/* Campo Dinâmico: CPF ou CNPJ */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {accountType === 'shop' ? 'CNPJ' : 'CPF'}
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <CreditCard className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              required
              value={document}
              onChange={(e) => setDocument(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--rouppa-accent-caramel)] focus:border-transparent transition-all outline-none"
              placeholder={accountType === 'shop' ? "00.000.000/0001-00" : "000.000.000-00"}
              maxLength={accountType === 'shop' ? 18 : 14}
            />
          </div>
        </div>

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
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--rouppa-accent-caramel)] focus:border-transparent transition-all outline-none"
              placeholder={accountType === 'shop' ? "contato@suamepresa.com" : "seu@email.com"}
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
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--rouppa-accent-caramel)] focus:border-transparent transition-all outline-none"
              placeholder="Mínimo 8 caracteres"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 mt-2 rounded-lg font-semibold text-lg transition flex items-center justify-center gap-2 shadow-lg ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
          style={{ backgroundColor: 'var(--rouppa-accent-caramel)', color: 'white' }}
        >
          {isLoading ? 'Criando conta...' : 'Cadastrar'}
          {!isLoading && <ArrowRight className="h-5 w-5" />}
        </button>
      </form>

      <p className="mt-8 text-center text-gray-600">
        Já possui uma conta?{' '}
        <button
          type="button"
          onClick={() => onNavigate && onNavigate('/login')}
          className="font-semibold hover:underline"
          style={{ color: 'var(--rouppa-primary)' }}
        >
          Faça Login
        </button>
      </p>
    </div>
  );
}