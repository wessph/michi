// LLM providers for the tutor. Each returns the raw JSON text of a TutorResponse; the service validates it.
// Keys are read from the environment and sent only in headers; they are never logged.

export type ProviderFailure = 'RATE_LIMIT' | 'NOT_FOUND' | 'SERVER' | 'TIMEOUT' | 'BAD_OUTPUT' | 'CONFIG' | 'NETWORK';

export class ProviderError extends Error {
  constructor(public kind: ProviderFailure, message: string) {
    super(message);
  }
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface TutorLlmProvider {
  readonly name: string;
  readonly model: string;
  complete(messages: ChatMessage[], signal: AbortSignal): Promise<string>;
}

function failure(status: number): ProviderFailure {
  if (status === 429) return 'RATE_LIMIT';
  if (status === 404) return 'NOT_FOUND';
  if (status === 401 || status === 403) return 'CONFIG';
  return status >= 500 ? 'SERVER' : 'BAD_OUTPUT';
}

async function post(url: string, headers: Record<string, string>, body: unknown, signal: AbortSignal) {
  let res: Response;
  try {
    res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body), signal });
  } catch (e) {
    if ((e as Error).name === 'AbortError' || (e as Error).name === 'TimeoutError') throw new ProviderError('TIMEOUT', 'tempo esgotado');
    throw new ProviderError('NETWORK', 'falha de rede');
  }
  // Only the status goes into the error: provider bodies may echo the request.
  if (!res.ok) throw new ProviderError(failure(res.status), `HTTP ${res.status}`);
  return res.json() as Promise<any>;
}

/** Groq: OpenAI-compatible chat completions with JSON mode. */
export class GroqProvider implements TutorLlmProvider {
  readonly name = 'groq';
  constructor(private readonly key: string, readonly model: string) {}
  async complete(messages: ChatMessage[], signal: AbortSignal) {
    const r = await post('https://api.groq.com/openai/v1/chat/completions', { Authorization: `Bearer ${this.key}` },
      { model: this.model, messages, temperature: 0.2, response_format: { type: 'json_object' } }, signal);
    const text = r?.choices?.[0]?.message?.content;
    if (typeof text !== 'string') throw new ProviderError('BAD_OUTPUT', 'resposta sem texto');
    return text;
  }
}

/** Gemini generateContent with a JSON response; key in the header, not in the URL. */
export class GeminiProvider implements TutorLlmProvider {
  readonly name = 'gemini';
  constructor(private readonly key: string, readonly model: string) {}
  async complete(messages: ChatMessage[], signal: AbortSignal) {
    const system = messages.filter((m) => m.role === 'system').map((m) => m.content).join('\n\n');
    const contents = messages.filter((m) => m.role !== 'system').map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
    const r = await post(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(this.model)}:generateContent`, { 'x-goog-api-key': this.key },
      { systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: { temperature: 0.2, responseMimeType: 'application/json' } }, signal);
    const text = r?.candidates?.[0]?.content?.parts?.map((p: any) => p.text ?? '').join('');
    if (typeof text !== 'string' || !text) throw new ProviderError('BAD_OUTPUT', 'resposta sem texto');
    return text;
  }
}

/** Optional local model through Ollama (no key, nothing leaves the machine). */
export class OllamaProvider implements TutorLlmProvider {
  readonly name = 'ollama';
  constructor(private readonly url: string, readonly model: string) {}
  async complete(messages: ChatMessage[], signal: AbortSignal) {
    const r = await post(`${this.url.replace(/\/$/, '')}/api/chat`, {}, { model: this.model, messages, stream: false, format: 'json', options: { temperature: 0.2 } }, signal);
    const text = r?.message?.content;
    if (typeof text !== 'string') throw new ProviderError('BAD_OUTPUT', 'resposta sem texto');
    return text;
  }
}

/** Builds the providers listed in TUTOR_PROVIDERS, in order, skipping those without configuration. */
export function providersFromEnv(env = process.env): TutorLlmProvider[] {
  const out: TutorLlmProvider[] = [];
  for (const name of (env.TUTOR_PROVIDERS ?? '').split(',').map((s) => s.trim()).filter(Boolean)) {
    if (name === 'groq' && env.GROQ_API_KEY) out.push(new GroqProvider(env.GROQ_API_KEY, env.TUTOR_MODEL_GROQ ?? 'openai/gpt-oss-120b'));
    if (name === 'gemini' && env.GEMINI_API_KEY) out.push(new GeminiProvider(env.GEMINI_API_KEY, env.TUTOR_MODEL_GEMINI ?? 'gemini-flash-latest'));
    if (name === 'ollama') out.push(new OllamaProvider(env.OLLAMA_URL ?? 'http://localhost:11434', env.TUTOR_MODEL_OLLAMA ?? 'qwen2.5:7b'));
  }
  return out;
}
