import { Header } from '../../../components/common/Header';
import { Footer } from '../../../components/common/Footer';
import { RegisterForm } from './components/RegisterForm';

interface RegisterProps {
  onNavigate?: (path: string) => void;
  currentPage?: string;
}

export default function RegisterPage({ onNavigate, currentPage = '/register' }: RegisterProps) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--rouppa-background-beige)' }}>
      <Header onNavigate={onNavigate} currentPage={currentPage} />

      <main className="flex-grow container mx-auto px-4 py-12 flex items-center justify-center">
        <div className="bg-white w-full max-w-5xl rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row-reverse min-h-[600px]">

          {/* Lado da Imagem (Invertido em relação ao Login) */}
          <div className="hidden md:block md:w-1/2 relative">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&q=80"
              alt="Vintage Fashion"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute bottom-10 left-10 right-10">
              <h1
                className="text-4xl font-bold text-white mb-2"
                style={{ fontFamily: "var(--rouppa-title-font)" }}
              >
                Comunidade
              </h1>
              <p className="text-white/90 text-lg">
                Compre e venda peças únicas. Faça parte do movimento sustentável.
              </p>
            </div>
          </div>

          {/* Lado do Formulário */}
          <div className="w-full md:w-1/2 p-8 lg:p-16 flex items-center justify-center">
            <RegisterForm onNavigate={onNavigate} />
          </div>

        </div>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}