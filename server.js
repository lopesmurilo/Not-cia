const express = require('express');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
const port = 3000;

// Conexão Supabase
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.use(express.json());

// Rota raiz
app.get('/', (req, res) => {
  res.send("API de Notícias funcionando!");
});

// ========================
//      ROTAS NOTÍCIAS
// ========================

// GET todas as notícias + filtro por categoria
app.get('/noticias', async (req, res) => {
  const { categoria } = req.query;

  let query = supabase.from('noticias').select('*');

  if (categoria) query = query.eq('categoria', categoria);

  const { data, error } = await query;

  if (error) return res.status(400).json(error);
  res.json(data);
});

// GET por ID
app.get('/noticias/:id', async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('noticias')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return res.status(400).json(error);
  res.json(data);
});

// POST criar notícia
app.post('/noticias', async (req, res) => {
  const { titulo, conteudo, categoria, data_publicacao } = req.body;

  const { data, error } = await supabase
    .from('noticias')
    .insert([{ titulo, conteudo, categoria, data_publicacao }])
    .single();

  if (error) return res.status(400).json(error);
  res.status(201).json(data);
});

// PUT atualizar notícia
app.put('/noticias/:id', async (req, res) => {
  const { id } = req.params;
  const { titulo, conteudo, categoria, data_publicacao } = req.body;

  const { data, error } = await supabase
    .from('noticias')
    .update({ titulo, conteudo, categoria, data_publicacao })
    .eq('id', id);

  if (error) return res.status(400).json(error);
  res.json(data);
});

// DELETE remover notícia
app.delete('/noticias/:id', async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('noticias')
    .delete()
    .eq('id', id);

  if (error) return res.status(400).json(error);
  res.json(data);
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
