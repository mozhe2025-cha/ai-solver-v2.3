const { OpenAI } = require('openai');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ detail: 'Method not allowed' });
  }

  try {
    const { latex_question } = req.body;
    if (!latex_question) {
      return res.status(400).json({ detail: '缺少 latex_question' });
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    const baseURL = process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1';
    if (!apiKey) throw new Error('DEEPSEEK_API_KEY 未配置');

    const client = new OpenAI({ apiKey, baseURL });
    const model = process.env.DEEPSEEK_MODEL || 'deepseek-v4-pro';

    const prompt = `你是一个专业的 AI 数学/理科导师。请解答以下 LaTeX 描述的题目：

${latex_question}

要求：
1. 【解析】：分析题目考查的知识点和解题思路
2. 【求解步骤】：一步一步清晰推导，数学公式用 LaTeX 格式（$...$ 或 $$...$$）
3. 【最终答案】：给出明确的最终结果

使用 Markdown 格式输出。`;

    const response = await client.chat.completions.create({
      model,
      temperature: 0.3,
      messages: [
        { role: 'system', content: '你是专业的数学/理科解题导师，解答要详细、准确、条理清晰。' },
        { role: 'user', content: prompt },
      ],
    });

    const solution = response.choices[0].message.content;
    return res.status(200).json({ solution });
  } catch (err) {
    console.error('解题失败:', err);
    res.status(500).json({ detail: `解题失败: ${err.message}` });
  }
};
