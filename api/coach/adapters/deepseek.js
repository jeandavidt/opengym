/* DeepSeek API adapter (OpenAI-compatible Chat Completions).
 *
 * Uses Node's built-in fetch — zero extra dependencies — and targets DeepSeek-V4.1-Flash
 * (`deepseek-flash`) by default. The API key lives encrypted in ./data/coach.json and reaches
 * this adapter only through `env.DEEPSEEK_API_KEY` built by config.jobEnv().
 */

export const DEFAULT_MODEL = 'deepseek-flash';
const DEFAULT_BASE_URL = 'https://api.deepseek.com';

const SYSTEM_PROMPT = [
  'You are the openGym Coach.',
  'Answer only the supplied task and return exactly one valid JSON object matching the requested schema.',
  'Do not include markdown code fences, prose before the JSON, or sign-off text after it.'
].join(' ');

function baseUrl() {
  return (process.env.DEEPSEEK_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, '');
}

export default {
  id: 'deepseek',
  runtime: 'DeepSeek API',

  async check(cfg) {
    const model = cfg?.model || DEFAULT_MODEL;
    return { ok: true, version: `${model} (DeepSeek API)` };
  },

  async invoke({ prompt, env, model, timeoutMs }) {
    const apiKey = env?.DEEPSEEK_API_KEY;
    if (!apiKey) {
      return { code: 1, text: '', stderr: '401 missing DeepSeek API key', timedOut: false, spawnError: false };
    }

    const chosenModel = model || DEFAULT_MODEL;
    const url = `${baseUrl()}/chat/completions`;
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs || 120000);

    try {
      const res = await fetch(url, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: chosenModel,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: prompt }
          ],
          response_format: { type: 'json_object' },
          max_tokens: 4096,
          temperature: 0.3
        })
      });

      const raw = await res.text();
      let data = null;
      try { data = JSON.parse(raw); } catch { /* handled below */ }

      if (!res.ok) {
        const msg = data?.error?.message || data?.message || raw.slice(0, 300) || `HTTP ${res.status}`;
        return {
          code: 1,
          text: '',
          stderr: `DeepSeek API error (${res.status}): ${msg}`,
          timedOut: false,
          spawnError: false
        };
      }

      const content = data?.choices?.[0]?.message?.content;
      if (typeof content !== 'string' || !content.trim()) {
        return {
          code: 1,
          text: '',
          stderr: 'DeepSeek API returned an empty response',
          timedOut: false,
          spawnError: false
        };
      }

      return { code: 0, text: content.trim(), stderr: '', timedOut: false, spawnError: false };
    } catch (e) {
      if (timedOut || e?.name === 'AbortError') {
        return { code: -1, text: '', stderr: 'DeepSeek API timed out', timedOut: true, spawnError: false };
      }
      return {
        code: 1,
        text: '',
        stderr: `DeepSeek API request failed: ${e instanceof Error ? e.message : String(e)}`,
        timedOut: false,
        spawnError: false
      };
    } finally {
      clearTimeout(timer);
    }
  }
};
