// Works with any OpenAI-compatible API (Groq by default).
export async function llm(system, user) {
  const { LLM_API_KEY: key, LLM_MODEL: model, LLM_URL: url = 'https://api.groq.com/openai/v1/chat/completions' } = process.env;
  if (!key || !model) return null;
  try {
    const r = await fetch(url, {
      method: 'POST', signal: AbortSignal.timeout(4000),
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ model, temperature: 0.4, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] })
    });
    if (!r.ok) return null;
    return (await r.json()).choices[0].message.content.trim();
  } catch { return null; }
}
