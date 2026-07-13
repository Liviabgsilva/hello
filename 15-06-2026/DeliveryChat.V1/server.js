import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
// Passo 1: Alterando a porta padrão de 3000 para 8080
const PORT = process.env.PORT || 5500;

app.use(express.json());

// Servir arquivos estáticos
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

// Chat em memória (exemplo mínimo)
let chats = {
  'order-101': {
    Cliente: { name: 'Ana' },
    Atendente: { name: 'Carlos' },
    messages: [
      { sender: 'system', text: 'Atendimento iniciado', timestamp: new Date().toLocaleTimeString() }
    ]
  }
};

// --- ROTAS DA API ---

// Buscar os detalhes de um chat específico pelo ID do pedido
app.get('/api/chats/:orderId', (req, res) => {
  const chat = chats[req.params.orderId];
  if (!chat) return res.status(404).json({ error: 'Chat não encontrado' });
  res.json(chat);
});

// Enviar uma nova mensagem em um chat
app.post('/api/chats/:orderId/messages', (req, res) => {
  const { sender, text } = req.body;
  if (!sender || !text) return res.status(400).json({ error: 'Dados inválidos' });

  const orderId = req.params.orderId;
  if (!chats[orderId]) {
    chats[orderId] = { customer: { name: 'Ana' }, agent: { name: 'Carlos' }, messages: [] };
  }

  const msg = { sender, text, timestamp: new Date().toLocaleTimeString() };
  chats[orderId].messages.push(msg);
  res.status(201).json(msg);
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
});


