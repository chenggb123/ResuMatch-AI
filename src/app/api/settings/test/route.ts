import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { eq } from 'drizzle-orm';

export async function POST(request: Request) {
  const body = await request.json();
  let { apiUrl, model, apiKey, temperature } = body;

  // If no apiKey was sent (hidden by GET), try to use the saved key
  if (!apiKey) {
    const rows = await db.select().from(schema.llmConfigs).where(eq(schema.llmConfigs.isActive, true));
    if (rows.length && rows[0].apiKey && rows[0].apiKey !== '••••••••') {
      apiKey = rows[0].apiKey;
    }
  }

  if (!apiUrl || !apiKey || !model) {
    return NextResponse.json({ ok: false, message: '请填写 API 地址、模型和 API Key' });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);

  try {
    const baseUrl = apiUrl.replace(/\/+$/, '');
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: '回复"连接成功"四个字' }],
        temperature: temperature ?? 0.3,
        max_tokens: 32,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      return NextResponse.json({
        ok: false,
        message: `API 返回错误 (${res.status}): ${errBody.slice(0, 200)}`,
      });
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content ?? '';

    return NextResponse.json({
      ok: true,
      message: '连接成功！模型返回: ' + reply.slice(0, 100),
    });
  } catch (err: any) {
    clearTimeout(timeoutId);
    const msg = err.name === 'AbortError'
      ? '连接超时（30秒），请检查 API 地址和网络'
      : `连接失败: ${err.message}`;
    return NextResponse.json({ ok: false, message: msg });
  }
}
