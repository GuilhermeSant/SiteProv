import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Play, ShieldCheck, LayoutDashboard, Clock, BarChart3, 
  Check, ChevronDown, ChevronUp, Lock 
} from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';

export default function Home() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/obrigado');
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "O que é o Provimento 213 e como o app me ajuda?",
      a: "O Provimento 213 exige padronização e conformidade em processos cartorários. Nosso app automatiza a coleta de dados, organiza as solicitações e gera relatórios visuais instantâneos, garantindo 100% de adequação sem esforço manual."
    },
    {
      q: "Preciso de conhecimento técnico para usar o sistema?",
      a: "Não. A plataforma foi desenhada para ser intuitiva. Com poucos cliques, qualquer colaborador do cartório consegue operar o painel de conformidade e gerenciar as solicitações de forma visual e simplificada."
    },
    {
      q: "Meus dados e de meus clientes estão seguros?",
      a: "Sim. Utilizamos criptografia de ponta a ponta e servidores com certificação de segurança máxima, garantindo total conformidade com a LGPD e normativas vigentes."
    },
    {
      q: "Como funciona a implantação no meu cartório?",
      a: "A implantação é imediata. Após a assinatura, nossa equipe agenda um onboarding rápido e seu cartório já começa a operar dentro das exigências do Provimento 213 no mesmo dia."
    }
  ];

  return (
    <div className="min-h-screen bg-brand-darker font-sans text-slate-200">
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden border-b border-white/5">
        {/* Abstract Background Element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-orange/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              Resolva o Provimento 213 de Forma <span className="text-brand-orange">Definitiva</span> no Seu Cartório
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
              A plataforma mais inteligente e segura para gestão de solicitações e adequação visual de Cartórios às normas exigidas.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start max-w-7xl mx-auto">
            {/* Left: Video Placeholder */}
            <div className="w-full lg:w-3/5 rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative aspect-video bg-brand-card flex items-center justify-center group cursor-pointer hover:border-brand-orange/50 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
              <div className="relative z-20 w-20 h-20 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.4)] group-hover:scale-110 group-hover:bg-brand-orangeHover transition-all">
                <Play className="w-8 h-8 ml-1" />
              </div>
              <p className="absolute bottom-6 left-6 z-20 font-medium text-white text-lg">Veja como funciona na prática</p>
            </div>

            {/* Right: Capture Form */}
            <div className="w-full lg:w-2/5 mt-8 lg:mt-0">
              <div className="bg-brand-card rounded-2xl p-8 border border-white/10 shadow-xl relative overflow-hidden">
                {/* Subtle top border accent */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-orange to-brand-green"></div>

                <h3 className="text-2xl font-bold text-white mb-2">Conheça o Sistema</h3>
                <p className="text-sm text-slate-400 mb-6">Cadastre-se para acessar agora a plataforma de demonstração e entender como adequar seu cartório hoje.</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="name">Nome Completo</label>
                    <input 
                      required
                      type="text" 
                      id="name"
                      placeholder="João da Silva"
                      className="w-full bg-brand-darker border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="email">E-mail Profissional</label>
                    <input 
                      required
                      type="email" 
                      id="email"
                      placeholder="joao@cartorio.com.br"
                      className="w-full bg-brand-darker border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="whatsapp">WhatsApp (com DDD)</label>
                    <input 
                      required
                      type="tel" 
                      id="whatsapp"
                      placeholder="(11) 99999-9999"
                      className="w-full bg-brand-darker border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full mt-2">
                    QUERO CONHECER O APP
                  </button>
                  <p className="text-xs text-center text-slate-500 mt-4 flex items-center justify-center gap-1">
                    <Lock className="w-3 h-3" /> Seus dados estão seguros.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="py-24 bg-brand-dark relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Tudo o que o seu Cartório precisa em um só lugar</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">Nossas ferramentas foram moldadas especificamente para resolver as exigências normativas com a máxima tranquilidade.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Feature 1 */}
            <div className="bg-brand-card p-8 rounded-2xl border border-white/5 hover:border-brand-orange/30 transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-brand-orange/20 rounded-xl flex items-center justify-center text-brand-orange mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Conformidade Visual</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Painel de indicadores que garante que todas as exigências visuais e formais do provimento estejam 100% aplicadas.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-brand-card p-8 rounded-2xl border border-white/5 hover:border-brand-orange/30 transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-brand-orange/20 rounded-xl flex items-center justify-center text-brand-orange mb-6">
                <LayoutDashboard className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Gestão de Solicitações</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Centralize todos os pedidos de certidões e averbações em um Kanban fácil de operar e sem perda de histórico.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-brand-card p-8 rounded-2xl border border-white/5 hover:border-brand-orange/30 transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-brand-orange/20 rounded-xl flex items-center justify-center text-brand-orange mb-6">
                <BarChart3 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Relatórios Automatizados</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Exporte planilhas e relatórios exigidos pela corregedoria com apenas um clique, economizando horas de trabalho.</p>
            </div>
            
            {/* Feature 4 */}
            <div className="bg-brand-card p-8 rounded-2xl border border-white/5 hover:border-brand-orange/30 transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-brand-orange/20 rounded-xl flex items-center justify-center text-brand-orange mb-6">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Histórico Imutável</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Tenha uma trilha de auditoria completa com carimbo de tempo para qualquer alteração realizada dentro da plataforma.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA TRANSITION ===== */}
      <section className="py-24 bg-gradient-to-b from-brand-dark to-brand-darker border-y border-white/5 relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute left-0 bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-orange/50 to-transparent"></div>
        
        <div className="container mx-auto px-6 text-center z-10 relative">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Pronto para revolucionar o seu cartório?
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Junte-se a centenas de cartórios que já simplificaram suas rotinas, evitaram multas e otimizaram a equipe de atendimento.
          </p>
          
          <ScrollLink 
            to="pricing" 
            smooth={true} 
            duration={800} 
            offset={-50}
            className="btn-primary text-xl px-12 py-5 cursor-pointer inline-flex"
          >
            VER PLANOS E ASSINAR
          </ScrollLink>
        </div>
      </section>

      {/* ===== PRICING SECTION ===== */}
      <section id="pricing" className="py-24 bg-brand-darker relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Escolha o plano ideal</h2>
            <p className="text-slate-400 text-lg">Sem surpresas. Preços justos para cartórios de todos os tamanhos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            {/* Plano Standard */}
            <div className="bg-brand-card rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all">
              <h3 className="text-2xl font-bold text-white mb-2">Standard</h3>
              <p className="text-slate-400 text-sm mb-6">Para pequenos cartórios</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-white">R$ 297</span>
                <span className="text-slate-400">/mês</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-brand-green" /> Até 3 usuários
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-brand-green" /> Painel Visual Básico
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-brand-green" /> Suporte por E-mail
                </li>
              </ul>
              <button onClick={() => navigate('/obrigado')} className="btn-success shine-effect animate-pulse w-full">
                ASSINAR AGORA
              </button>
            </div>

            {/* Plano Profissional (Destaque) */}
            <div className="bg-gradient-to-b from-brand-card to-brand-darker rounded-2xl p-8 border-2 border-brand-orange relative transform md:-translate-y-4 shadow-2xl shadow-brand-orange/10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-orange text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full">
                Mais Vendido
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Profissional</h3>
              <p className="text-brand-orange text-sm mb-6 font-medium">Recomendado para médias demandas</p>
              <div className="mb-6">
                <span className="text-5xl font-extrabold text-white">R$ 597</span>
                <span className="text-slate-400">/mês</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-brand-orange" /> Usuários Ilimitados
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-brand-orange" /> Todos os Módulos Inclusos
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-brand-orange" /> Relatórios Automatizados
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-brand-orange" /> Suporte Prioritário WhatsApp
                </li>
              </ul>
              <button onClick={() => navigate('/obrigado')} className="btn-success shine-effect animate-pulse w-full">
                ASSINAR AGORA
              </button>
            </div>

            {/* Plano Premium */}
            <div className="bg-brand-card rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all">
              <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
              <p className="text-slate-400 text-sm mb-6">Para cartórios de grande porte</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-white">R$ 997</span>
                <span className="text-slate-400">/mês</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-brand-green" /> Tudo do Plano Profissional
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-brand-green" /> Treinamento In Loco
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-brand-green" /> API Privada
                </li>
              </ul>
              <button onClick={() => navigate('/obrigado')} className="btn-success shine-effect animate-pulse w-full">
                ASSINAR AGORA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="py-24 bg-brand-dark relative z-10 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Perguntas Frequentes</h2>
            <p className="text-slate-400 text-lg">Tire todas as suas dúvidas sobre a implantação.</p>
          </div>

          <div className="space-y-4 mb-12">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-brand-card rounded-xl border border-white/5 overflow-hidden transition-all duration-300"
              >
                <button 
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                >
                  <span className="font-semibold text-white text-lg">{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-brand-orange flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaq === idx ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-slate-400 pt-2 border-t border-white/10">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <ScrollLink 
              to="pricing" 
              smooth={true} 
              duration={800} 
              offset={-50}
              className="btn-success shine-effect animate-pulse inline-flex cursor-pointer"
            >
              ESCOLHER MEU PLANO
            </ScrollLink>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-brand-darker py-12 border-t border-white/5 relative z-10">
        <div className="container mx-auto px-6 flex flex-col items-center">
          <div className="text-2xl font-black text-white tracking-widest mb-6 flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-brand-orange" />
            CARTÓRIO<span className="text-brand-orange">213</span>
          </div>
          <div className="flex gap-6 mb-8 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Políticas de Privacidade</a>
          </div>
          <p className="text-slate-500 text-sm mb-4 text-center">
            © {new Date().getFullYear()} Cartório213 - Todos os direitos reservados.
          </p>
          <div className="w-24 h-[1px] bg-white/10 my-4"></div>
          <p className="text-slate-400 font-medium">
            Produzido por <span className="text-white hover:text-brand-orange transition-colors cursor-pointer">Guilherme Vinicius Santana</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
