const { OpenAI } = require('openai');
const { IncomingForm } = require('formidable');
const fs = require('fs');

// 禁用 body 解析，formidable 自己处理
module.exports.config = { api: { bodyParser: false } };

const OCR_SYSTEM_PROMPT = [
  '你是高精度数学试卷识别专家。完整识别图片中的所有内容，',
  '包括题目文字、条件、公式、选项等。',
  '输出格式为 Markdown，数学公式用 LaTeX 行内公式 $...$ 包裹，',
  '独立显示的公式用 $$...$$ 包裹。普通文字直接输出。',
  '【重要】只输出图片中已有的内容，不要添加任何解释、注释、',
  '辅助说明或额外文字。不要省略、不要用代码块包裹。',
].join('\n');

const TEXT_SYSTEM_PROMPT = [
  '将用户输入的数学题目整理为 Markdown 格式。',
  '数学公式用 $...$（行内）或 $$...$$（独立）包裹，普通文字直接输出。',
  '【重要】保留所有内容，不要省略、不要用代码块包裹。',
].join('\n');

function extractLatex(raw) {
  const codeBlock = raw.match(/```(?:latex)?\s*\n?([\s\S]*?)```/);
  if (codeBlock) return codeBlock[1].trim();
  let cleaned = raw.replace(/^以下为.*?[：:]\s*/, '');
  cleaned = cleaned.replace(/若需.*$/, '');
  return cleaned.trim();
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ detail: 'Method not allowed' });
  }

  try {
    const apiKey = process.env.MIMO_API_KEY;
    const baseURL = process.env.MIMO_BASE_URL;
    if (!apiKey || !baseURL) throw new Error('MiMo API 未配置');
    const client = new OpenAI({ apiKey, baseURL });
    const model = process.env.MIMO_MODEL || 'mimo-v2.5';

    // 解析 multipart/form-data
    const form = new IncomingForm({ maxFileSize: 10 * 1024 * 1024, keepExtensions: true });
    const { fields, files } = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        else resolve({ fields, files });
      });
    });

    // 图片模式
    const file = files.file;
    if (file) {
      const filepath = file.filepath || file.path;
      const buffer = fs.readFileSync(filepath);
      const b64Image = buffer.toString('base64');
      const mimetype = file.mimetype || file.type || 'image/png';
      const ext = mimetype.split('/')[1] || 'png';

      const response = await client.chat.completions.create({
        model,
        temperature: 0.1,
        messages: [
          { role: 'system', content: OCR_SYSTEM_PROMPT },
          {
            role: 'user',
            content: [
              { type: 'image_url', image_url: { url: `data:image/${ext};base64,${b64Image}` } },
              { type: 'text', text: '完整识别这张图片中的所有内容，输出 Markdown 格式（文字+公式）。' },
            ],
          },
        ],
      });

      const raw = response.choices[0].message.content.trim();
      return res.status(200).json({ latex: extractLatex(raw) });
    }

    // 文本模式
    const text = fields.text;
    if (text) {
      const response = await client.chat.completions.create({
        model,
        temperature: 0.1,
        messages: [
          { role: 'system', content: TEXT_SYSTEM_PROMPT },
          { role: 'user', content: text },
        ],
      });

      const raw = response.choices[0].message.content.trim();
      return res.status(200).json({ latex: extractLatex(raw) });
    }

    return res.status(400).json({ detail: '必须提供 text 或 file' });
  } catch (err) {
    console.error('OCR 失败:', err);
    res.status(500).json({ detail: `OCR 失败: ${err.message}` });
  }
};
