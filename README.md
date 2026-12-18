# MarketPulse Dashboard

Painel de mercado com acesso direto a ações, moedas, carteira e desempenho.

## Como explorar

A página inicial já abre o painel. Compare `/markets` e `/global`, depois passe de `/portfolio` para `/analysis` pela navegação lateral.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/components/layout/Sidebar.tsx`](src/components/layout/Sidebar.tsx)
- [Dependências e comandos](package.json)

Ao adicionar uma seção, mantenha a rota e o menu sincronizados. Os indicadores demonstrativos não representam cotações verificadas.

## Validação e publicação

Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
