# Testes automatizados com Playwright + Cucumber

Projeto de automação com foco em **cenários de front-end e API**, usando uma estrutura simples para facilitar execução local e leitura dos relatórios.

### 1) Pré-requisitos
- Node.js 18+ (recomendado 20+)
- npm

### 2) Instalar dependências
```bash
npm install
npx playwright install
```

## ▶️ Como rodar os cenários

### Rodar tudo (front + API)
```bash
npm run cucumber
```

### Rodar front-end em modo headless
```bash
npm run cucumber:headless
```

### Rodar front-end com navegador visível
```bash
npm run cucumber:headed
```

### Rodar somente cenários de API
```bash
npm run api
```

### Rodar apenas o conjunto de usuários (API)
```bash
npm run api:usuarios
```

## Sobre os testes

- **Testes de front-end**: validam fluxo de interface com Playwright (navegação, interação com página e comportamento visual).
- **Testes de API**: validam endpoints, autenticação e regras de negócio com chamadas HTTP.
- O relatório é gerado automaticamente ao final das execuções do Cucumber.

## Variáveis de ambiente e execução

Hoje o projeto já vem pronto para rodar com a base da API configurada internamente.

- `HEADLESS=true` → executa sem abrir navegador.
- `HEADLESS=false` → executa com navegador visível.

Exemplo direto no terminal:

```bash
HEADLESS=false npm run cucumber
```

## Resumo

1. Instale dependências.
2. Rode `npm run cucumber` para validar tudo.
3. Use `npm run api` quando quiser foco apenas em API.
4. Use `npm run cucumber:headed` para depurar cenários de front com navegador aberto.
