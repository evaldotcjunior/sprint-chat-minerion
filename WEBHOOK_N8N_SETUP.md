# 🔌 Configuração do Webhook n8n

Este documento explica como adaptar seu workflow n8n existente para funcionar com o novo chat.

## 📋 Requisitos

Seu workflow n8n precisa:
1. Aceitar requisições POST
2. Receber `chatInput` e `sessionId` no body
3. Retornar um JSON com a chave `output`

---

## 🔄 Opção 1: Adaptar o Chat Trigger Existente

Se você já tem o workflow `Sprint_Chat.json` rodando, siga estes passos:

### 1️⃣ Adicionar um Webhook Node

1. No n8n, abra seu workflow `Sprint_Chat`
2. Adicione um novo node **Webhook** no início
3. Configure:
   - **Method**: POST
   - **Path**: `sprint-chat` (ou outro nome de sua preferência)
   - **Response Mode**: "When Last Node Finishes"

### 2️⃣ Conectar ao AI Agent

Conecte o Webhook diretamente ao node **AI Agent** existente.

O webhook já receberá:
```json
{
  "chatInput": "mensagem do usuário",
  "sessionId": "uuid-sessao"
}
```

### 3️⃣ Ajustar a Resposta

Certifique-se que o último node antes do **Respond to Webhook** retorna:

```json
{
  "output": "{{ $json.output }}"
}
```

Seu workflow já faz isso, então não precisa mudar nada!

### 4️⃣ Ativar e Copiar URL

1. Ative o workflow
2. Clique no node Webhook
3. Copie a **Production URL**
4. Cole no arquivo `.env` do projeto:

```env
WEBHOOK_URL=https://seu-n8n.com/webhook/sprint-chat
```

---

## 🔄 Opção 2: Criar Novo Webhook do Zero

Se preferir criar um webhook separado:

### 1️⃣ Criar Novo Workflow

1. No n8n, crie um novo workflow
2. Adicione um node **Webhook**:
   - Method: POST
   - Path: `sprint-chat-v2`
   - Response Mode: "When Last Node Finishes"

### 2️⃣ Adicionar Validação (Opcional)

Adicione um node **Function** para validar os dados:

```javascript
// Validar entrada
const { chatInput, sessionId } = $input.first().json;

if (!chatInput || !sessionId) {
  return [{
    json: {
      output: "Erro: chatInput e sessionId são obrigatórios"
    }
  }];
}

return [{
  json: {
    chatInput,
    sessionId
  }
}];
```

### 3️⃣ Conectar aos Nodes de Processamento

Conecte ao seu pipeline existente:
- AI Agent (para gerar SQL)
- Postgres (para executar query)
- AI Agent (para formatar resposta)

### 4️⃣ Responder ao Webhook

Adicione um node **Respond to Webhook** no final:

```json
{
  "output": "{{ $json.output }}",
  "timestamp": "{{ $now.format('yyyy-MM-dd HH:mm:ss') }}"
}
```

---

## 📊 Estrutura Recomendada do Workflow

```
┌─────────────┐
│   Webhook   │  (recebe chatInput + sessionId)
└──────┬──────┘
       │
┌──────▼──────┐
│ AI Agent #1 │  (gera SQL)
└──────┬──────┘
       │
┌──────▼──────┐
│  Postgres   │  (executa query)
└──────┬──────┘
       │
┌──────▼──────┐
│ AI Agent #2 │  (formata resposta)
└──────┬──────┘
       │
┌──────▼──────────────┐
│ Respond to Webhook  │  (retorna { output: "..." })
└─────────────────────┘
```

---

## 🧪 Testando o Webhook

### Com curl:

```bash
curl -X POST https://seu-n8n.com/webhook/sprint-chat \
  -H "Content-Type: application/json" \
  -d '{
    "chatInput": "Quantas tarefas temos?",
    "sessionId": "test-123"
  }'
```

### Resposta esperada:

```json
{
  "output": "Temos 962 tarefas distribuídas em 6 sprints.",
  "timestamp": "2025-11-25 18:30:00"
}
```

---

## 🔐 Segurança (Opcional)

### Adicionar Autenticação

1. Adicione um node **Function** após o Webhook:

```javascript
const apiKey = $input.first().json.headers['x-api-key'];

if (apiKey !== 'SEU_TOKEN_SECRETO') {
  throw new Error('Unauthorized');
}

return $input.all();
```

2. Configure o header no chat:

Edite `src/client/src/services/api.js`:

```javascript
headers: {
  'Content-Type': 'application/json',
  'X-API-Key': 'SEU_TOKEN_SECRETO'
}
```

---

## 💡 Dicas

1. **Use o mesmo workflow**: Adapte o `Sprint_Chat.json` existente em vez de criar novo
2. **Mantenha a estrutura de resposta**: Sempre retorne `{ output: "..." }`
3. **Teste isoladamente**: Teste o webhook antes de conectar ao chat
4. **Use sessionId**: Aproveite o sessionId para manter contexto entre mensagens
5. **Logs**: Adicione nodes de log para debug

---

## ❓ Troubleshooting

### "Webhook não responde"
- Verifique se o workflow está ativo
- Teste a URL diretamente com curl
- Veja os logs de execução no n8n

### "Invalid response format"
- Certifique-se que a resposta tem a chave `output`
- Verifique se não há erros no último node

### "CORS error"
- Configure CORS no n8n se estiver em domínio diferente
- Ou use o proxy do Express (já configurado)

---

## 📞 Suporte

Se tiver dúvidas sobre a configuração do n8n, consulte:
- [Documentação n8n - Webhook Node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)
- [n8n Community Forum](https://community.n8n.io/)

---

**Nota**: O arquivo `Sprint_Chat.json` já está configurado e funcionando. Recomendamos apenas adicionar o webhook node ao workflow existente.
