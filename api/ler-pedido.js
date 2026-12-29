module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY não configurada na Vercel." });
  }

  try {
    const { text, imageBase64, mimeType } = req.body || {};
    if (!text && !imageBase64) {
      return res.status(400).json({ error: "Envie um texto ou uma imagem do pedido." });
    }

    const prompt = `
Você é um assistente de gestão de estoque para uma loja de moda masculina.
Analise a mensagem e/ou imagem (print de pedido de fornecedor, lista no WhatsApp, nota ou foto) e extraia todos os itens de roupa.

Regras:
1. "nome": nome limpo da peça com a cor, se houver (ex: "Camiseta Pima Preta", "Polo Piquet Azul Marinho").
2. "categoria": classifique estritamente em uma destas opções: "Tradicional", "Oversized", "Polo" ou "Calça". Se não ficar claro, use "Tradicional".
3. "condicional": marque true se houver dúvida ou condição no pedido (ex: "se tiver", "caso tenha", "se sobrar", "opcional", "?"). Caso contrário, false.
4. "estoque": objeto com quantidades inteiras para os tamanhos "P", "M", "G" e "GG". Use 0 para tamanhos não pedidos.
5. Ignore saudações, endereços, totais, chaves Pix e cabeçalhos.
`.trim();

    const parts = [{ text: prompt }];
    if (text) parts.push({ text: `Texto do pedido:\n${text}` });
    if (imageBase64 && mimeType) {
      parts.push({
        inline_data: {
          mime_type: mimeType,
          data: imageBase64
        }
      });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: "application/json",
            responseSchema: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  nome: { type: "STRING" },
                  categoria: {
                    type: "STRING",
                    enum: ["Tradicional", "Oversized", "Polo", "Calça"]
                  },
                  condicional: { type: "BOOLEAN" },
                  estoque: {
                    type: "OBJECT",
                    properties: {
                      P: { type: "INTEGER" },
                      M: { type: "INTEGER" },
                      G: { type: "INTEGER" },
                      GG: { type: "INTEGER" }
                    },
                    required: ["P", "M", "G", "GG"]
                  }
                },
                required: ["nome", "categoria", "condicional", "estoque"]
              }
            }
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "Erro ao consultar a API do Gemini."
      });
    }

    const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
    const items = JSON.parse(rawJson);

    return res.status(200).json({ items });
  } catch (err) {
    return res.status(500).json({ error: "Falha ao processar o pedido: " + err.message });
  }
};
