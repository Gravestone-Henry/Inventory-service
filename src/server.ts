import express from 'express';
import { connectRedis, redisClient } from './infra/cache/redisClient';
import { purchaseItem } from './core/inventoryService';

const app = express();
app.use(express.json());


app.post('/admin/stock', async (req, res) => {
    const { productId, amount } = req.body;
    await redisClient.set(`product:${productId}:stock`, amount);
    res.send({ message: "Estoque atualizado" });
});

app.post('/purchase', async (req, res) => {
    const { productId, quantity } = req.body;
    
    try {
        const remainingStock = await purchaseItem(productId, quantity);
        
        if (remainingStock === -1) {
            return res.status(400).json({ error: "Estoque insuficiente ou produto inexistente" });
        }
        
        return res.json({ success: true, remainingStock });
    } catch (error) {
        return res.status(500).json({ error: "Erro interno no servidor" });
    }
});

const PORT = 3000;
app.listen(PORT, async () => {
    await connectRedis();
    console.log(`🚀 Microserviço rodando na porta ${PORT}`);
});