# 🏭 Sprint Chat Minerion

Webchat corporativo para consulta de dados de sprints, integrado com n8n, com a identidade visual da Minerion.

## 📸 Screenshots

![Sprint Chat Minerion](./docs/screenshot-placeholder.png)
> Adicione screenshots aqui após executar o projeto

---

## 🎯 Funcionalidades

- ✅ **Chat em tempo real** com integração n8n via webhook
- ✅ **Identidade visual Minerion** (verde limão + cinza escuro)
- ✅ **Quick Actions** - Botões com perguntas frequentes
- ✅ **Markdown support** - Tabelas, listas, código nas respostas
- ✅ **Session persistente** - Mantém contexto durante a sessão
- ✅ **Responsivo** - Mobile-first design
- ✅ **Animações suaves** - Framer Motion
- ✅ **Docker ready** - Deploy facilitado

---

## 🛠️ Stack Técnica

### Frontend
- **React 18** - UI library
- **Vite 6** - Build tool (10-100x mais rápido que CRA)
- **Tailwind CSS 3.4** - Styling
- **Framer Motion** - Animações
- **Lucide React** - Ícones
- **React Markdown** - Renderização de markdown

### Backend
- **Node.js 20** - Runtime
- **Express 4** - Web server
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers

### DevOps
- **Docker** - Containerização
- **Docker Compose** - Orquestração
- **Multi-stage build** - Build otimizado

---

## 📋 Pré-requisitos

- **Node.js 20+** - [Download](https://nodejs.org/)
- **npm 10+** - Vem com o Node.js
- **Docker** (opcional) - [Download](https://www.docker.com/)
- **n8n webhook** ativo e configurado

---

## 🚀 Instalação

### 1️⃣ Clone o repositório

```bash
git clone <repo-url>
cd Sprint_chat_minerion
```

### 2️⃣ Instale as dependências

```bash
npm install
```

Isso instalará as dependências do root, client e server (usando workspaces).

### 3️⃣ Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Edite o arquivo `.env`:

```env
PORT=3000
NODE_ENV=production
WEBHOOK_URL=https://seu-n8n.com/webhook/sprint-chat
```

**⚠️ IMPORTANTE**: Configure o `WEBHOOK_URL` com a URL do seu webhook n8n!

---

## 💻 Desenvolvimento

### Modo desenvolvimento (com hot reload)

```bash
# Terminal 1: Frontend (Vite dev server na porta 5173)
npm run dev:client

# Terminal 2: Backend (Express na porta 3000)
npm run dev:server
```

Acesse: http://localhost:5173

### Ou rodar ambos simultaneamente:

```bash
npm run dev
```

---

## 🏗️ Build para Produção

### 1️⃣ Build do frontend

```bash
npm run build
```

Isso criará o build otimizado em `src/client/dist/`.

### 2️⃣ Iniciar servidor em modo produção

```bash
npm start
```

O servidor Express:
- Servirá o build do frontend em `/`
- Fará proxy das requisições `/api/chat` para o n8n
- Rodará na porta configurada no `.env` (padrão: 3000)

Acesse: http://localhost:3000

---

## 🐳 Docker

### Build e execução com Docker Compose (recomendado)

```bash
# Build e start
npm run docker:up

# Ou manualmente:
docker-compose up -d --build
```

Acesse: http://localhost:3000

### Parar o container

```bash
npm run docker:down

# Ou:
docker-compose down
```

### Build manual do Docker

```bash
docker build -t sprint-chat-minerion .
docker run -p 3000:3000 --env-file .env sprint-chat-minerion
```

---

## 📁 Estrutura do Projeto

```
sprint-chat-minerion/
├── src/
│   ├── client/                    # Frontend React
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Chat/          # Componentes do chat
│   │   │   │   │   ├── ChatContainer.jsx
│   │   │   │   │   ├── ChatHeader.jsx
│   │   │   │   │   ├── ChatMessages.jsx
│   │   │   │   │   ├── ChatInput.jsx
│   │   │   │   │   ├── Message.jsx
│   │   │   │   │   └── QuickActions.jsx
│   │   │   │   └── ui/            # Componentes reutilizáveis
│   │   │   │       ├── Button.jsx
│   │   │   │       ├── LoadingDots.jsx
│   │   │   │       └── TypingIndicator.jsx
│   │   │   ├── hooks/             # Custom hooks
│   │   │   │   ├── useChat.js
│   │   │   │   └── useScrollToBottom.js
│   │   │   ├── services/          # API calls
│   │   │   │   └── api.js
│   │   │   ├── utils/             # Utilitários
│   │   │   │   ├── sessionId.js
│   │   │   │   └── constants.js
│   │   │   ├── App.jsx
│   │   │   ├── main.jsx
│   │   │   └── index.css
│   │   ├── public/
│   │   │   └── iconMinerion.png   # Logo Minerion
│   │   ├── index.html
│   │   ├── vite.config.js
│   │   ├── tailwind.config.js
│   │   └── package.json
│   │
│   └── server/                    # Backend Express
│       ├── index.js               # Server + proxy
│       └── package.json
│
├── Dockerfile                     # Multi-stage build
├── docker-compose.yml
├── .env.example
├── .gitignore
├── package.json                   # Root (workspaces)
└── README.md
```

---

## 🎨 Customização

### Cores (Tailwind)

Edite `src/client/tailwind.config.js`:

```javascript
colors: {
  minerion: {
    lime: '#D4FF00',          // Cor principal
    'lime-hover': '#BFFF00',
    teal: '#0FA197',
    dark: '#3D3D3D',          // Background
    'dark-secondary': '#2D2D2D',
    'dark-tertiary': '#1A1A1A',
    coral: '#FF6B35',
  }
}
```

### Quick Actions

Edite `src/client/src/utils/constants.js`:

```javascript
export const QUICK_ACTIONS = [
  {
    id: 'custom',
    label: 'Seu texto',
    question: 'Pergunta que será enviada'
  },
  // ...
];
```

### Mensagem de Boas-vindas

Edite `WELCOME_MESSAGE` em `src/client/src/utils/constants.js`.

### Logo

Substitua `src/client/public/iconMinerion.png` pelo seu logo.

---

## 🔌 Integração com n8n

### Formato de Requisição (POST)

```json
{
  "chatInput": "mensagem do usuário",
  "sessionId": "uuid-unico-por-sessao"
}
```

### Formato de Resposta Esperado

```json
{
  "output": "resposta do bot em texto/markdown"
}
```

### Configurando o Webhook no n8n

1. No n8n, crie um workflow com um node **Webhook**
2. Configure como **POST**
3. Pegue a URL gerada (ex: `https://seu-n8n.com/webhook/sprint-chat`)
4. Adicione essa URL no arquivo `.env` como `WEBHOOK_URL`

**⚠️ Importante**: O n8n deve retornar um JSON com a chave `output`.

---

## 🧪 Testando a API

### Health Check

```bash
curl http://localhost:3000/api/health
```

Resposta:
```json
{
  "status": "ok",
  "timestamp": "2025-11-25T18:00:00.000Z",
  "uptime": 123.456,
  "environment": "production"
}
```

### Enviar Mensagem

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "chatInput": "Quantas tarefas temos?",
    "sessionId": "test-session-123"
  }'
```

---

## 🐛 Troubleshooting

### Erro: "WEBHOOK_URL não configurada"

Configure a variável `WEBHOOK_URL` no arquivo `.env`.

### Erro: "Cannot connect to n8n"

1. Verifique se a URL do webhook está correta
2. Teste a URL diretamente com `curl`
3. Certifique-se que o n8n está rodando e o workflow ativo

### Frontend não carrega no Docker

1. Verifique se o build foi criado: `ls src/client/dist/`
2. Rebuild o container: `docker-compose up --build`

### Port 3000 já está em uso

Altere a porta no `.env`:
```env
PORT=8080
```

E no `docker-compose.yml`:
```yaml
ports:
  - "8080:8080"
```

---

## 📊 Performance

- **Build otimizado** com Vite tree-shaking
- **Lazy loading** de componentes pesados
- **Multi-stage Docker build** - imagem final ~150MB
- **Health checks** configurados
- **Non-root user** no container para segurança

---

## 🔒 Segurança

- ✅ **Helmet.js** - Headers de segurança HTTP
- ✅ **CORS** configurado
- ✅ **Non-root user** no Docker
- ✅ **Sanitização de markdown** (react-markdown)
- ✅ **Timeout** em requisições (30s)
- ✅ **Variáveis sensíveis** via `.env` (não commitadas)

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/nova-feature`
3. Commit: `git commit -m 'Adiciona nova feature'`
4. Push: `git push origin feature/nova-feature`
5. Abra um Pull Request

---

## 📝 To-Do / Melhorias Futuras

- [ ] Adicionar testes unitários (Vitest)
- [ ] Adicionar testes E2E (Playwright)
- [ ] Implementar rate limiting
- [ ] Adicionar persistência de histórico (localStorage/IndexedDB)
- [ ] Export de conversas para PDF
- [ ] Suporte a múltiplos idiomas (i18n)
- [ ] Dark/Light mode toggle
- [ ] Notificações push
- [ ] Analytics de uso

---

## 📄 Licença

MIT License - Minerion © 2025

---

## 👥 Suporte

Para dúvidas ou problemas:
- Abra uma issue no repositório
- Entre em contato com a equipe de TI da Minerion

---

**Desenvolvido com ❤️ pela equipe Minerion**
