"use client";
import React, { useState } from 'react';

export default function Home() {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!acceptedTerms) {
        alert('Por favor, aceite os termos e condições para prosseguir.');
        return;
    }

    setIsLoading(true);
    try {
        const response = await fetch('/api/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ acceptedTerms }),
        });

        if (!response.ok) {
            throw new Error('Falha ao iniciar checkout');
        }

        const data = await response.json();
        if (data.url) {
            window.location.href = data.url;
        }
    } catch (error) {
        console.error('Error during checkout:', error);
        alert('Ocorreu um erro ao processar seu pedido. Tente novamente.');
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 text-slate-800 font-sans">
      {/* HEADER / BARRA DE AVISO SUPERIOR */}
      <div className="bg-[#1E3A8A] text-white text-sm font-medium py-2 px-4 text-center">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-6">
          <span>🚚 Frete Grátis para todo o Brasil</span>
          <span className="hidden sm:inline">|</span>
          <span>⚡ Pronto para envio</span>
          <span className="hidden sm:inline">|</span>
          <span>🛡️ Garantia de 12 Meses + Suporte Técnico Vitalício</span>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <header className="bg-slate-900 text-white pt-16 pb-20 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 z-10">
            <div className="inline-block bg-[#1E3A8A]/30 text-blue-300 font-semibold px-3 py-1 rounded-full text-sm mb-4 border border-blue-500/30">
              🛰️ NOVIDADE EXCLUSIVA
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              KIT EXPEDIÇÃO SATELITAL PARA MOTOS
            </h1>
            <h2 className="text-xl md:text-2xl font-light text-slate-300 mb-6">
              Internet Via Satélite Onde Sua Moto Chegar.
            </h2>
            <div className="bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] px-4 py-4 rounded-lg mb-6 text-base shadow-lg shadow-[#10B981]/5">
              <strong className="block mb-1 text-lg">🎖️ Revenda Autorizada Especializada</strong>
              Esqueça a dor de cabeça de comprar equipamentos avulsos sem saber configurar. Nós montamos o kit definitivo para a sua moto, entregamos pronto para uso e garantimos <strong>pré-venda consultivo e pós-venda VIP</strong>. A contratação do plano de internet é feita por você no app da Starlink, mas nossa equipe pega na sua mão do início ao fim.
            </div>
            <p className="text-slate-300 mb-8 text-lg font-medium">
              Conquiste a liberdade absoluta. Tenha Wi-Fi de alta velocidade em qualquer parada, mirante ou acampamento off-road. Sistema 100% autônomo e empoderado: sem risco para a bateria da sua moto e sem gambiarras elétricas.
            </p>
            <ul className="space-y-3 mb-10 text-slate-200">
              <li className="flex items-start">
                <span className="text-[#10B981] mt-1 mr-3">✓</span>
                <span><strong>Plug & Play:</strong> Desembale, ligue o cabo no Power Bank e conecte em 2 minutos.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#10B981] mt-1 mr-3">✓</span>
                <span><strong>Autonomia Real:</strong> 3 a 5 horas de Wi-Fi contínuo longe de tomadas.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#10B981] mt-1 mr-3">✓</span>
                <span><strong>Recarga em Trânsito:</strong> O Power Bank carrega na moto enquanto você roda.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#10B981] mt-1 mr-3">✓</span>
                <span><strong>Segurança Total:</strong> Suporte técnico especializado na ativação, configuração e pós-venda.</span>
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#oferta" className="bg-[#F59E0B] hover:bg-yellow-500 text-slate-900 font-bold py-4 px-6 rounded-lg text-center transition shadow-lg shadow-yellow-500/30">
                🛒 COMPRAR KIT COMPLETO
              </a>
              <a href="https://wa.me/5511953194227" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold py-4 px-6 rounded-lg text-center transition">
                💬 FALAR COM CONSULTOR
              </a>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-slate-400">
              <div className="flex items-center">💧 IP67 À Prova D'água</div>
              <div className="flex items-center">🏍️ Compatível 12V</div>
            </div>
          </div>
          <div className="lg:w-1/2 relative z-10 flex justify-center">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-md aspect-square flex items-center justify-center shadow-2xl relative overflow-hidden">
                <img
                    src="https://placehold.co/800x800/1e293b/cbd5e1?text=Imagem+do+Kit+Instalado+na+Moto"
                    alt="Kit Expedição Instalado"
                    className="w-full h-full object-cover"
                />
            </div>
          </div>
        </div>
      </header>

      {/* 1.5. VÍDEO DO KIT EM AÇÃO */}
      <section className="py-16 bg-slate-100 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-slate-800">Veja a Liberdade em Ação</h2>
          <p className="text-lg text-slate-600 mb-8">Não acredite apenas em palavras. Assista ao nosso Kit Expedição em funcionamento real no meio do nada.</p>
          <div className="bg-slate-900 border-4 border-slate-200 rounded-2xl w-full aspect-video flex items-center justify-center shadow-2xl relative overflow-hidden group">
            <img
                src="https://placehold.co/1280x720/1e293b/cbd5e1?text=Thumbnail+do+Vídeo:+Moto+no+Mirante"
                alt="Vídeo do Kit Starlink Mini em ação na moto"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-500"
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-20 h-20 bg-[#F59E0B] rounded-full flex items-center justify-center text-white text-3xl shadow-xl shadow-yellow-500/50 pl-2">
                    ▶
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POR QUE ESTE KIT É DIFERENTE? */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">POR QUE ESTE KIT É DIFERENTE?</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
              <h3 className="text-xl font-bold text-red-600 mb-6 flex items-center border-b pb-4">
                ❌ O Problema dos Métodos Comuns
              </h3>
              <ul className="space-y-6">
                <li className="flex text-slate-600">
                  <span className="mr-3">🔋</span> Ligar direto na bateria da moto gera risco de descarregar o veículo em paradas longas.
                </li>
                <li className="flex text-slate-600">
                  <span className="mr-3">🔌</span> Cabos genéricos causam queda de tensão e reinicializações em loop na Starlink.
                </li>
                <li className="flex text-slate-600">
                  <span className="mr-3">🌡️</span> Inversores 12V ➔ 220V são trambolhos que desperdiçam até 25% de energia como calor.
                </li>
                <li className="flex text-slate-600">
                  <span className="mr-3">❓</span> Comprar equipamentos avulsos sem saber configurar os planos corretos de dados.
                </li>
              </ul>
            </div>

            <div className="bg-[#1E3A8A] text-white rounded-2xl shadow-xl shadow-[#1E3A8A]/20 p-8 relative overflow-hidden">
              <h3 className="text-xl font-bold text-[#10B981] mb-6 flex items-center border-b border-blue-800 pb-4 relative z-10">
                ✅ A Nossa Solução Integrada
              </h3>
              <ul className="space-y-6 relative z-10">
                <li className="flex text-blue-100">
                  <span className="mr-3">⚡</span> <span><strong>Alimentação por Power Bank PD 100W:</strong> Autonomia 100% independente do motor.</span>
                </li>
                <li className="flex text-blue-100">
                  <span className="mr-3">🧠</span> <span><strong>Cabo Especial com Chip PD Integrado (18 AWG):</strong> Entrega 20V/5A estáveis sem travar.</span>
                </li>
                <li className="flex text-blue-100">
                  <span className="mr-3">🚀</span> <span><strong>Linha 100% DC direta:</strong> Máximo rendimento energético e peso mínimo no bauleto.</span>
                </li>
                <li className="flex text-blue-100">
                  <span className="mr-3">🛠️</span> <span><strong>Consultoria e Pós-Venda:</strong> Acompanhamos a instalação física e a ativação do plano no app.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5. O SEU CONSULTOR PESSOAL */}
      <section className="py-20 bg-slate-900 text-white px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3 flex justify-center relative">
                <div className="absolute inset-0 bg-[#10B981]/20 rounded-full blur-3xl transform scale-150"></div>
                <img
                    src="https://placehold.co/400x400/0f172a/cbd5e1?text=Foto+do+Consultor+Thiago"
                    alt="Consultor Especialista Starlink"
                    className="w-64 h-64 rounded-full border-4 border-[#10B981] shadow-2xl relative z-10 object-cover"
                />
            </div>
            <div className="md:w-2/3 text-center md:text-left relative z-10">
                <span className="text-[#F59E0B] font-bold tracking-wider text-sm uppercase">Pessoas reais cuidando de você</span>
                <h2 className="text-3xl font-bold mt-2 mb-4">Conheça seu Consultor Especialista</h2>
                <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                    "Aqui você não fala com robôs. Sou o Thiago, motociclista apaixonado e seu consultor Starlink dedicado. Minha missão não é só te vender uma caixa, é garantir o seu <strong>empoderamento digital na estrada</strong>.
                </p>
                <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                    Desde tirar aquela dúvida boba sobre a voltagem da moto antes da compra, até te ajudar a alinhar a antena no meio da Amazônia num domingo de chuva. Você ganha o meu WhatsApp pessoal. <strong>Estamos juntos nessa expedição.</strong>"
                </p>
                <a href="https://wa.me/5511953194227" className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 px-6 rounded-lg transition shadow-lg shadow-green-500/20">
                    <span className="text-xl mr-2">💬</span> Chamar o Thiago no WhatsApp agora
                </a>
            </div>
        </div>
      </section>

      {/* 3. COMPOSIÇÃO DO KIT COMPLETO */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#1E3A8A] font-bold tracking-wider text-sm uppercase">O que você recebe na caixa</span>
            <h2 className="text-3xl font-bold mt-2">COMPOSIÇÃO DO KIT COMPLETO</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="border border-slate-100 p-6 rounded-2xl hover:shadow-lg transition bg-slate-50">
              <h3 className="text-lg font-bold mb-3">📡 Antena Starlink Mini Oficial</h3>
              <ul className="text-slate-600 space-y-2 text-sm list-disc pl-5">
                <li>Placa de matriz em fase eletrônica ultra-compacta (apenas 1,1 kg).</li>
                <li>Roteador Wi-Fi 5 de banda dupla integrado.</li>
                <li>Proteção IP67.</li>
              </ul>
            </div>
            <div className="border border-slate-100 p-6 rounded-2xl hover:shadow-lg transition bg-slate-50">
              <h3 className="text-lg font-bold mb-3">🔋 Power Bank Inteligente 20.000+ mAh</h3>
              <ul className="text-slate-600 space-y-2 text-sm list-disc pl-5">
                <li>Saída nativa USB-C Power Delivery (100W PD).</li>
                <li>Fornece o pico de 60W+ e consumo constante.</li>
              </ul>
            </div>
            <div className="border border-slate-100 p-6 rounded-2xl hover:shadow-lg transition bg-slate-50">
              <h3 className="text-lg font-bold mb-3">🔌 Cabo Blindado USB-C</h3>
              <ul className="text-slate-600 space-y-2 text-sm list-disc pl-5">
                <li>Cabo de 2m / 18 AWG para Barrel DC.</li>
                <li>Chip sink inteligente (20V cravados).</li>
              </ul>
            </div>
            <div className="border border-slate-100 p-6 rounded-2xl hover:shadow-lg transition bg-slate-50">
              <h3 className="text-lg font-bold mb-3">⚡ Kit de Recarga Veicular Turbo 100W</h3>
              <ul className="text-slate-600 space-y-2 text-sm list-disc pl-5">
                <li>Repõe a carga enquanto você pilota.</li>
                <li>Chicote e tomada estanque com fusível.</li>
              </ul>
            </div>
            <div className="border border-slate-100 p-6 rounded-2xl hover:shadow-lg transition bg-slate-50 md:col-span-2 lg:col-span-1">
              <h3 className="text-lg font-bold mb-3">🧳 Estojo / Case de Transporte</h3>
              <ul className="text-slate-600 space-y-2 text-sm list-disc pl-5">
                <li>Proteção reforçada e acolchoada.</li>
                <li>Evita danos por vibrações.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6.5 GALERIA DE AVENTURAS */}
      <section className="py-16 bg-slate-50 px-4 border-b border-slate-200">
          <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-slate-800">Liberdade Registrada</h2>
                  <p className="text-slate-600 mt-2">Nossos clientes desbravando o Brasil com o Kit Expedição.</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <img src="https://placehold.co/600x600/1e293b/cbd5e1?text=Moto+na+Trilha" alt="Cliente 1" className="rounded-xl shadow-md hover:scale-105 transition duration-300 w-full object-cover aspect-square"/>
                  <img src="https://placehold.co/600x600/1e293b/cbd5e1?text=Acampamento+com+Antena" alt="Cliente 2" className="rounded-xl shadow-md hover:scale-105 transition duration-300 w-full object-cover aspect-square"/>
                  <img src="https://placehold.co/600x600/1e293b/cbd5e1?text=Trabalhando+Remoto" alt="Cliente 3" className="rounded-xl shadow-md hover:scale-105 transition duration-300 w-full object-cover aspect-square"/>
                  <img src="https://placehold.co/600x600/1e293b/cbd5e1?text=Grupo+de+Motos" alt="Cliente 4" className="rounded-xl shadow-md hover:scale-105 transition duration-300 w-full object-cover aspect-square"/>
              </div>
          </div>
      </section>

      {/* 7. OFERTA & PREÇOS (With Checkbox) */}
      <section id="oferta" className="py-24 bg-white px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-[#1E3A8A] text-white text-center py-6">
              <h2 className="text-2xl font-bold">KIT COMPLETO EXPEDIÇÃO STARLINK MOTO</h2>
              <p className="text-blue-200 mt-1">(Hardware + Energia + Proteção + Consultoria VIP)</p>
            </div>

            <div className="p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2 w-full">
                <ul className="space-y-4">
                  <li className="flex items-center"><span className="text-[#10B981] mr-3">✓</span> Antena Starlink Mini</li>
                  <li className="flex items-center"><span className="text-[#10B981] mr-3">✓</span> Power Bank PD 100W</li>
                  <li className="flex items-center"><span className="text-[#10B981] mr-3">✓</span> Cabo 20V PD Inteligente</li>
                  <li className="flex items-center"><span className="text-[#10B981] mr-3">✓</span> Kit Recarga Veicular Estanque</li>
                  <li className="flex items-center"><span className="text-[#10B981] mr-3">✓</span> Case Rígida/Acolchoada</li>
                  <li className="flex items-start mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                    <span className="text-[#F59E0B] mt-1 mr-3">🎁</span>
                    <div>
                      <strong className="text-slate-800 block">BÔNUS:</strong>
                      <span className="text-sm text-slate-600">Acompanhamento técnico individual de ativação e pós-venda.</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="md:w-1/2 w-full text-center border-t md:border-t-0 md:border-l border-slate-200 pt-8 md:pt-0 md:pl-8">
                <p className="text-slate-500 line-through text-lg mb-1">De R$ 3.890,00 por:</p>
                <div className="text-5xl font-bold text-slate-900 mb-2">12x <span className="text-3xl">de</span> R$ 269,90</div>
                <p className="text-slate-500 mb-6">sem juros</p>

                <div className="bg-green-50 text-green-700 py-3 rounded-lg mb-8 border border-green-100">
                  <strong>ou R$ 2.890,00 à vista no Pix</strong>
                  <div className="text-sm font-medium">(Economia de R$ 1.000)</div>
                </div>

                <div className="mb-6 text-left border p-4 rounded-lg bg-slate-50">
                    <label className="flex items-start cursor-pointer">
                        <input
                            type="checkbox"
                            className="mt-1 mr-3 w-5 h-5 text-[#1E3A8A] rounded border-gray-300 focus:ring-[#1E3A8A]"
                            checked={acceptedTerms}
                            onChange={(e) => setAcceptedTerms(e.target.checked)}
                        />
                        <span className="text-sm text-slate-700">
                            Estou ciente que estou comprando de um <strong>revendedor autorizado</strong> e aceito os <a href="#" className="text-[#1E3A8A] underline">termos e condições</a> de compra e suporte técnico.
                        </span>
                    </label>
                </div>

                <a
                    href="#"
                    onClick={handleCheckout}
                    className={`w-full font-bold text-lg py-5 px-8 rounded-xl transition flex items-center justify-center transform ${acceptedTerms ? 'bg-[#10B981] hover:bg-green-600 text-white shadow-lg shadow-green-500/30 hover:scale-105' : 'bg-slate-300 text-slate-500 cursor-not-allowed'} ${isLoading ? 'opacity-75 cursor-wait' : ''}`}
                >
                  {isLoading ? '⏳ PROCESSANDO...' : '🚀 GARANTIR MEU KIT'}
                </a>

                <div className="mt-4 flex items-center justify-center text-xs text-slate-500">
                  🔒 Checkout Seguro | Criptografia de Ponta
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 text-sm text-center border-t border-slate-800">
        <p className="font-bold text-white mb-2">Empresa Conectividade Moto & Aventura (Revendedor Autorizado)</p>
        <p>CNPJ: 00.000.000/0001-00</p>
        <p className="mt-4">Suporte e Vendas: suporte@motoconectada.com.br | WhatsApp: (11) 95319-4227</p>
      </footer>
    </div>
  );
}
