import React from 'react';

export default function Sucesso() {
  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen flex flex-col font-sans">
      <header className="bg-slate-900 text-white py-6 px-4 text-center border-b-4 border-[#10B981]">
        <div className="max-w-4xl mx-auto flex items-center justify-center">
          <span className="text-2xl mr-3 text-blue-400">🛰️</span>
          <h1 className="text-2xl font-bold tracking-wide">KIT EXPEDIÇÃO SATELITAL</h1>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 max-w-2xl w-full p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#10B981]/10 rounded-full blur-3xl"></div>

          <div className="w-20 h-20 bg-green-100 text-[#10B981] rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm border-4 border-white relative z-10">
            ✓
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 relative z-10">
            Pagamento Aprovado!
          </h2>
          <p className="text-lg text-slate-600 mb-8 relative z-10">
            Obrigado por confiar no nosso trabalho. Seu Kit Expedição Starlink Mini está confirmado e nossa equipe de expedição já está preparando o envio com todo o cuidado.
          </p>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-left mb-10 relative z-10">
            <h3 className="font-bold text-[#1E3A8A] mb-3 flex items-center">
              <span className="text-[#F59E0B] mr-2">🔔</span> Próximo Passo: Fale com o Thiago
            </h3>
            <p className="text-slate-700 mb-4 text-sm leading-relaxed">
              Lembra do <strong>Thiago, seu Consultor Especialista?</strong> Ele já está te esperando no WhatsApp para iniciar o seu <strong>Atendimento VIP</strong> e garantir que a sua experiência seja impecável.
            </p>
            <ul className="space-y-2 text-sm text-slate-600 mb-6">
              <li className="flex items-start"><span className="text-[#10B981] mt-1 mr-2 text-xs">●</span> Confirmação do endereço de entrega.</li>
              <li className="flex items-start"><span className="text-[#10B981] mt-1 mr-2 text-xs">●</span> Envio do código de rastreio.</li>
              <li className="flex items-start"><span className="text-[#10B981] mt-1 mr-2 text-xs">●</span> Checklist inicial e criação da conta Starlink.</li>
            </ul>
          </div>

          <a href="https://wa.me/5511953194227?text=Olá! Acabei de adquirir o Kit Expedição Starlink Mini e aceitei os termos. Gostaria de iniciar meu suporte VIP."
             className="inline-flex items-center justify-center w-full sm:w-auto bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-lg md:text-xl py-5 px-8 rounded-xl transition shadow-lg shadow-green-500/30 transform hover:scale-105 duration-200 relative z-10">
            💬 INICIAR MEU ATENDIMENTO VIP
          </a>

          <p className="text-xs text-slate-400 mt-6 relative z-10">
            Clique no botão acima para falar diretamente com nosso Consultor Especialista.
          </p>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-500 py-6 px-4 text-xs text-center">
        <p>Empresa Conectividade Moto & Aventura (Revendedor Autorizado) | Suporte e Vendas: suporte@motoconectada.com.br | WhatsApp: (11) 95319-4227</p>
      </footer>
    </div>
  );
}
