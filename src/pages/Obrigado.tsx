
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export default function Obrigado() {
  const navigate = useNavigate();

  const handleAct = () => {
    // Simulating redirection back to home as requested
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] font-sans text-slate-200 flex flex-col items-center justify-between">
      
      {/* Background radial gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-green/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center w-full px-6 relative z-10 text-center max-w-3xl mx-auto">
        <div className="w-20 h-20 bg-brand-orange/10 border border-brand-orange/30 rounded-full flex items-center justify-center mb-8">
          <ShieldCheck className="w-10 h-10 text-brand-orange" />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-black text-brand-orange mb-6 tracking-tight uppercase">
          ESTÁ QUASE PRONTO...
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl leading-relaxed">
          Clique no botão abaixo para finalizar a configuração da sua conta e acessar o ambiente seguro de pagamento.
        </p>

        <button 
          onClick={handleAct}
          className="relative overflow-hidden inline-flex items-center justify-center gap-3 rounded-xl bg-brand-green px-12 py-6 text-2xl font-black text-white shadow-2xl shadow-brand-green/20 transition-all hover:bg-brand-greenHover hover:shadow-brand-green/40 hover:scale-[1.02] active:scale-95 animate-pulse shine-effect w-full sm:w-auto"
        >
          FINALIZAR MINHA CONTA AGORA <ArrowRight className="w-8 h-8" />
        </button>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-white/5 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Cartório213 - Todos os direitos reservados. Ambiente 100% seguro.
          </p>
        </div>
      </footer>
    </div>
  );
}
