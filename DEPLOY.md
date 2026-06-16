# v2.3 部署说明

## 项目结构

```
ai-solver-v2.3/
├── api/
│   ├── ocr-latex.js    # OCR 识别接口（Serverless Function）
│   └── solve.js        # 解题接口（Serverless Function）
├── public/
│   └── index.html      # 前端页面
├── package.json        # 依赖配置
├── vercel.json         # Vercel 部署配置
├── .gitignore          # Git 忽略文件
├── .env.example        # 环境变量模板
└── README.md           # 项目说明
```

## 部署步骤

### 1. 安装 Vercel CLI
```bash
npm i -g vercel
```

### 2. 登录 Vercel
```bash
vercel login
```

### 3. 安装依赖
```bash
cd D:\work\ai解题\ai-solver-v2.3
npm install
```

### 4. 本地开发测试
```bash
vercel dev
```
访问 http://localhost:3000

### 5. 部署到生产环境
```bash
vercel --prod
```

## 环境变量配置

在 Vercel 项目设置 → Environment Variables 中添加：

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| `MIMO_API_KEY` | MiMo API 密钥 | your_api_key |
| `MIMO_BASE_URL` | MiMo API 地址 | https://api.mimo.ai/v1 |
| `MIMO_MODEL` | MiMo 模型名 | mimo-v2.5 |
| `DEEPSEEK_API_KEY` | DeepSeek API 密钥 | your_api_key |
| `DEEPSEEK_BASE_URL` | DeepSeek API 地址 | https://api.deepseek.com/v1 |
| `DEEPSEEK_MODEL` | DeepSeek 模型名 | deepseek-v4-pro |

## 版本说明

- **v2.3** — Vercel 部署版（Serverless Functions）
  - 使用 Vercel Serverless Functions 替代 Express
  - 支持自动 HTTPS、全球 CDN
  - 无需服务器运维

- **v2** — Express 本地版
  - 需要本地运行 Node.js 服务器
  - 适合本地开发测试

## 注意事项

1. **冷启动**：Vercel Serverless Functions 有冷启动延迟（首次访问约 1-2 秒）
2. **文件大小**：图片上传限制 4.5MB（Vercel Serverless 限制）
3. **超时**：Serverless Functions 默认 10 秒超时，可在 Vercel 配置中调整
4. **费用**：Vercel 免费额度足够个人使用（100GB 流量/月，100h 函数执行/月）

## 本地开发

如果想在本地测试 Vercel 环境：

```bash
# 安装依赖
npm install

# 启动本地开发服务器
vercel dev

# 访问 http://localhost:3000
```

## 故障排查

### 1. API 报错 "MiMo API 未配置"
检查 Vercel 环境变量是否正确配置了 `MIMO_API_KEY` 和 `MIMO_BASE_URL`

### 2. 图片上传失败
确保图片大小不超过 4.5MB，格式为 JPG 或 PNG

### 3. 解题超时
检查 DeepSeek API 是否正常，或在 Vercel 配置中增加函数超时时间

## 更新日志

### v2.3 (2026-06-16)
- 迁移到 Vercel Serverless Functions
- 支持自动 HTTPS 和全球 CDN
- 优化前端标题和页脚
