# SmartSolve AI v2.3

智能解题工具 — Vercel 部署版

## 功能

- **文本输入**：手动输入数学题目
- **图片识别**：上传题目图片，AI 自动识别为 LaTeX
- **智能解题**：AI 逐步解析并给出详细解答
- **公式渲染**：支持 LaTeX 数学公式实时预览

## 技术栈

- 前端：React 18 + Tailwind CSS + KaTeX
- 后端：Vercel Serverless Functions（Node.js）
- AI：MiMo（OCR 识别）+ DeepSeek（解题）

## 部署到 Vercel

### 1. 安装 Vercel CLI
```bash
npm i -g vercel
```

### 2. 登录
```bash
vercel login
```

### 3. 部署
```bash
# 安装依赖
npm install

# 本地开发
vercel dev

# 部署到生产环境
vercel --prod
```

### 4. 配置环境变量

在 Vercel 项目设置 → Environment Variables 中添加：

| 变量名 | 说明 |
|--------|------|
| `MIMO_API_KEY` | MiMo API 密钥 |
| `MIMO_BASE_URL` | MiMo API 地址 |
| `MIMO_MODEL` | MiMo 模型名（默认 mimo-v2.5） |
| `DEEPSEEK_API_KEY` | DeepSeek API 密钥 |
| `DEEPSEEK_BASE_URL` | DeepSeek API 地址（默认 https://api.deepseek.com/v1） |
| `DEEPSEEK_MODEL` | DeepSeek 模型名（默认 deepseek-v4-pro） |

## 本地开发

```bash
npm install
vercel dev
```

访问 http://localhost:3000

## 版本

- v2.3 — Vercel 部署版（Serverless Functions）
- v2 — Express 本地版
