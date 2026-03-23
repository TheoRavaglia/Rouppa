import { Header } from '../../../components/common/Header';
import { Footer } from '../../../components/common/Footer';
import { LoginForm } from './components/LoginForm';

interface LoginProps {
  onNavigate?: (path: string) => void;
  currentPage?: string;
}

export default function LoginPage({ onNavigate, currentPage = '/login' }: LoginProps) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--rouppa-background-beige)' }}>
      <Header onNavigate={onNavigate} currentPage={currentPage} />

      <main className="flex-grow container mx-auto px-4 py-12 flex items-center justify-center">
        <div className="bg-white w-full max-w-5xl rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">

          {/* Lado da Imagem (Escondido em telas pequenas) */}
          <div className="hidden md:block md:w-1/2 relative">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80"
              alt="Fashion Style"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute bottom-10 left-10 right-10">
              <h1
                className="text-4xl font-bold text-white mb-2"
                style={{ fontFamily: "var(--rouppa-title-font)" }}
              >
                Rouppa
              </h1>
              <p className="text-white/90 text-lg">
                Descubra a combinação perfeita entre moda premium e estilo sustentável.
              </p>
            </div>
          </div>

          {/* Lado do Formulário */}
          <div className="w-full md:w-1/2 p-8 lg:p-16 flex items-center justify-center">
            <LoginForm onNavigate={onNavigate} />
          </div>

        </div>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}