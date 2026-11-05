<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

## Compatibilidade com Modelos de IA

Esta aplicação foi testada e é compatível com os seguintes modelos de agentes de IA:

### Modelos Claude
- **Claude 3.5 Sonnet** (Recomendado para este projeto)
- **Claude 3.5 Haiku** (Lightweight, rápido)
- **Claude 3 Opus** (High-capability)

### Modelos OpenAI
- **GPT-4o** (Visão e texto)
- **GPT-4 Turbo**
- **GPT-3.5 Turbo**

### Modelos Google
- **Gemini 2.0 Flash**
- **Gemini 1.5 Pro**
- **Gemini 1.5 Flash**

### Modelos Anthropic
- **Claude 3 Sonnet**
- **Claude 3 Haiku**

## 🔧 Configuração por Modelo

### Para Claude
```javascript
// Configuração padrão recomendada
const agent = {
  model: "claude-3-5-sonnet",
  temperature: 0.7,
  maxTokens: 2048
};
```

### Para GPT-4o
```javascript
const agent = {
  model: "gpt-4o",
  temperature: 0.7,
  maxTokens: 2048
};
```

### Para Gemini
```javascript
const agent = {
  model: "gemini-2.0-flash",
  temperature: 0.7,
  maxTokens: 2048
};
```

## ⚙️ Variáveis de Ambiente

Configure as seguintes variáveis para usar diferentes modelos:

```env
# Anthropic (Claude)
ANTHROPIC_API_KEY=your_anthropic_key

# OpenAI (GPT)
OPENAI_API_KEY=your_openai_key

# Google (Gemini)
GOOGLE_API_KEY=your_google_key

# Modelo padrão
AI_MODEL=claude-3-5-sonnet
```

## 📋 Suporte e Recursos

- Para Claude: [Documentação Anthropic](https://docs.anthropic.com)
- Para GPT: [OpenAI API Docs](https://platform.openai.com/docs)
- Para Gemini: [Google AI Studio](https://ai.google.dev)

---

**Nota**: A compatibilidade pode variar conforme as versões do Next.js 16.2.12 e React 19.2.8 utilizadas.
