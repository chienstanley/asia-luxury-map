# Asia Luxury Map — Local Qwen Data Audit Guide

## Quick Start (Ollama / LM Studio / llama.cpp)

All data files (`public/data.js`, `public/seasonal/guides/*.json`, `public/seasonal/guides-zh/*.json`) are already in your local `japan-luxury-map` repo. The script reads them directly, never edits them, and writes a single structured flag file to `audit-output/audit-report.json`.

### Step 1: Fast deterministic scan (no LLM needed — URLs, coordinates, Simplified Chinese leaks, expired events, EN/ZH parity)
```bash
node scripts/qwen-audit.mjs --mode deterministic
```

### Step 2: Test Qwen on 3 hotels first (takes ~1 minute)
For **Ollama** (default `http://localhost:11434/v1`):
```bash
node scripts/qwen-audit.mjs --mode all --limit 3 --skip-urls --endpoint http://localhost:11434/v1 --model YOUR_QWEN_MODEL_NAME
```

For **LM Studio** (default `http://localhost:1234/v1`):
```bash
node scripts/qwen-audit.mjs --mode all --limit 3 --skip-urls --endpoint http://localhost:1234/v1 --model YOUR_QWEN_MODEL_NAME
```

### Step 3: Run full audit (resumable — safe to stop with Ctrl+C and continue later)
```bash
node scripts/qwen-audit.mjs --mode properties --endpoint http://localhost:11434/v1 --model YOUR_QWEN_MODEL_NAME
node scripts/qwen-audit.mjs --mode guides --endpoint http://localhost:11434/v1 --model YOUR_QWEN_MODEL_NAME
```

### Step 4: Bring flags back to AI Studio
Upload `audit-output/audit-report.json` (or paste subsets by severity/category) back into our chat, and I will verify every `needsWebVerification` item and batch-apply all confirmed fixes cleanly.
