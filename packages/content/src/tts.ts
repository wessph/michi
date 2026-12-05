// pnpm --filter @michi/content tts — generates the MVP audio with Gemini TTS (provisional voice, private prototype only).
// Only the Japanese sentence is sent; no personal data. The key is read from the root .env and never printed.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AUDIO_SPECS } from './lessons.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const MANIFEST = join(ROOT, 'packages', 'content', 'data', 'audio.json');
const MODEL = process.env.TTS_MODEL ?? 'gemini-2.5-flash-preview-tts';
const VOICE = 'Kore';
const RATE = 24000;

if (existsSync(join(ROOT, '.env'))) process.loadEnvFile(join(ROOT, '.env'));

function wav(pcm: Buffer): Buffer {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8); h.write('fmt ', 12);
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(RATE, 24);
  h.writeUInt32LE(RATE * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

async function synth(text: string, slow: boolean): Promise<Buffer> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY ausente no .env');
  const body = {
    contents: [{ parts: [{ text: slow ? `Read slowly and clearly, in Japanese: ${text}` : text }] }],
    generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } } },
  };
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`TTS HTTP ${r.status}`);
  const j = (await r.json()) as any;
  const data = j?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!data) throw new Error('TTS sem áudio na resposta');
  return Buffer.from(data, 'base64');
}

const manifest: Record<string, { file: string; duration_ms: number }> = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const force = process.argv.includes('--force');
mkdirSync(join(ROOT, 'content', 'audio'), { recursive: true });
for (const a of AUDIO_SPECS) {
  const file = `audio/${a.key}.wav`;
  if (manifest[a.key] && existsSync(join(ROOT, 'content', file)) && !force) continue;
  try {
    const pcm = await synth(a.ja.replace(/^[^：\n]+：/gm, ''), !!a.slow);
    writeFileSync(join(ROOT, 'content', file), wav(pcm));
    manifest[a.key] = { file, duration_ms: Math.round((pcm.length / 2 / RATE) * 1000) };
    console.log(`${a.key}: ${manifest[a.key]!.duration_ms} ms`);
  } catch (e) {
    console.error(`${a.key}: falhou (${(e as Error).message})`);
    process.exitCode = 1;
  }
}
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
