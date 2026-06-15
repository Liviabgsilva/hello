import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
// Passo 1: Alterando a porta padrão de 3000 para 8080
const PORT = process.env.PORT || 8080;

app.use(express.json());

// Passo 2, 3 e 4: Ajustando o mock de dados (Removido order-102, trocado driver por agent, adicionado IDs e alterado status/mensagens)
let chats = [
  {
    id: "order-101",
    orderStatus: "Em andamento",
    agent: { id: "user_agent_1", name: "Carlos Silva", phone: "(11) 99999-8888" },
    customer: { id: "user_client_1", name: "Ana Souza" },
    messages: [
      { id: 1, sender: "system", text: "Suporte iniciado pelo atendente.", timestamp: "20:15" },
      { id: 2, sender: "agent", text: "Olá Ana, boa noite! Como posso te ajudar com o seu pedido?", timestamp: "20:16" },
      { id: 3, sender: "customer", text: "Oi Carlos! Meu pedido está demorando um pouco, você consegue verificar?", timestamp: "20:18" }
    ]
  }
];

// --- ROTAS DA API ---

// Passo 5: A rota antiga 'GET /api/chats' que listava tudo foi deletada daqui.

// Buscar os detalhes de um chat específico pelo ID do pedido
app.get('/api/chats/:orderId', (req, res) => {
  const chat = chats.find(c => c.id === req.params.orderId);
  if (!chat) {
    return res.status(404).json({ error: "Chat/Pedido não encontrado." });
  }
  res.json(chat);
});

// Enviar uma nova mensagem em um chat
app.post('/api/chats/:orderId/messages', (req, res) => {
  const { orderId } = req.params;
  const { sender, text } = req.body;

  if (!sender || !text) {
    return res.status(400).json({ error: "Os campos 'sender' e 'text' são obrigatórios." });
  }

  const chat = chats.find(c => c.id === orderId);
  if (!chat) {
    return res.status(404).json({ error: "Chat não encontrado." });
  }

  const now = new Date();
  const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const newMessage = {
    id: chat.messages.length + 1,
    sender,
    text,
    timestamp
  };

  chat.messages.push(newMessage);
  res.status(201).json(newMessage);
});

// Servir arquivos estáticos
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
});


