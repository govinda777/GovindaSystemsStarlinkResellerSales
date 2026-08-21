# Starlink Mini Moto Hotsite

Este é um projeto Next.js estruturado como uma Landing Page (SaaS/Subscription Starter) para a venda do **Kit Expedição Satelital para Motos (Starlink Mini)**. O hotsite é focado em alta conversão e inclui um fluxo de integração (onboarding) imediato via WhatsApp.

## 🚀 Tecnologias Utilizadas

*   **Framework:** [Next.js](https://nextjs.org/) (App Router)
*   **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
*   **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
*   **Ícones:** Emojis nativos do sistema (otimização de carregamento)

## 📁 Estrutura do Projeto

O projeto segue a estrutura padrão do Next.js App Router para um modelo de produto único:

*   `app/page.tsx`: A página principal (Landing Page). Apresenta a dor do cliente, a solução do kit (Power Bank 100W, Cabo DC Inteligente), itens inclusos, tabela de preços e o **termo de aceite obrigatório** (como revenda autorizada) antes da compra.
*   `app/sucesso/page.tsx`: A página de pós-venda. Após o pagamento (em sua plataforma de checkout externa), o cliente é redirecionado para cá, onde encontra as instruções e o botão de "Ativação Guiada" direto para o suporte no WhatsApp.

## 🛠️ Como Executar o Projeto Localmente

1.  **Instale as dependências:**
    ```bash
    npm install
    ```

2.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

3.  **Acesse no navegador:**
    Abra [http://localhost:3000](http://localhost:3000) para ver o resultado.

## 📞 Suporte e Contato Configurado

Todos os botões de ação do WhatsApp na página inicial e na página de sucesso estão configurados para direcionar para o número de suporte técnico e vendas oficial:
*   **Telefone/WhatsApp:** (11) 95319-4227
*   **Link Configurado:** `https://wa.me/5511953194227`

## ⚙️ Edição de Checkout

O botão "GARANTIR MEU KIT" na `app/page.tsx` está atualmente configurado para simular o redirecionamento para a página `/sucesso` após o aceite dos termos.
Na produção real, você deve substituir o link no componente `<a>` pelo link do seu checkout (Asaas, Mercado Pago, Stripe) e configurar a plataforma de pagamento para fazer o redirecionamento final (redirect URL pós-pagamento) para `https://seudominio.com.br/sucesso`.