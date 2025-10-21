
'use client';

import { useState } from 'react';

export default function CoachPage() {
  const [input, setInput] = useState('What is an ETF?');
  const [resp, setResp] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function ask() {
    setLoading(true);
    setResp(null);
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v1/coach/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: input })
    });
    const data = await res.json();
    setResp(data);
    setLoading(false);
  }

  return (
    <div>
      <h2>AI Coach (Stub)</h2>
      <p style={{ fontSize: 12, opacity: 0.7 }}>
        Educational only. This stub demonstrates the API flow—replace with real RAG + LLM.
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} style={{ flex: 1, padding: 8 }} />
        <button onClick={ask} disabled={loading}>{loading ? 'Asking…' : 'Ask'}</button>
      </div>
      {resp && (
        <div style={{ marginTop: 16 }}>
          <pre>{JSON.stringify(resp, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
