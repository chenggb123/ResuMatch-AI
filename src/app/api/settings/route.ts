import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { eq } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
  const rows = await db.select().from(schema.llmConfigs).where(eq(schema.llmConfigs.isActive, true));
  if (!rows.length) {
    return NextResponse.json({
      apiUrl: 'https://api.deepseek.com/v1',
      model: 'deepseek-v4-pro',
      apiKey: '',
      hasApiKey: false,
      temperature: 0.3,
      maxConcurrency: 5,
      timeout: 60,
    });
  }
  const cfg = rows[0];
  const hasKey = !!cfg.apiKey && cfg.apiKey !== '••••••••';
  return NextResponse.json({
    apiUrl: cfg.apiUrl,
    model: cfg.model,
    apiKey: hasKey ? '' : '',
    hasApiKey: hasKey,
    temperature: cfg.temperature,
    maxConcurrency: cfg.maxConcurrency,
    timeout: cfg.timeout,
  });
}

export async function PUT(request: Request) {
  const body = await request.json();
  const rows = await db.select().from(schema.llmConfigs).where(eq(schema.llmConfigs.isActive, true));
  if (rows.length) {
    const existing = rows[0];
    const existingKey = existing.apiKey ?? '';
    // Only update the key if the client sent a non-empty, non-placeholder value.
    // An empty string means "keep the existing key" (the GET endpoint never reveals
    // the actual key to the client, so the client can't echo it back).
    const newKey = (body.apiKey && body.apiKey !== '••••••••') ? body.apiKey : existingKey;
    await db.update(schema.llmConfigs).set({
      apiUrl: body.apiUrl,
      model: body.model,
      apiKey: newKey,
      temperature: body.temperature ?? 0.3,
      maxConcurrency: body.maxConcurrency ?? 5,
      timeout: body.timeout ?? 60,
    }).where(eq(schema.llmConfigs.id, rows[0].id));
  } else {
    await db.insert(schema.llmConfigs).values({
      id: uuidv4().replace(/-/g, '').slice(0, 32),
      apiUrl: body.apiUrl,
      model: body.model,
      apiKey: body.apiKey,
      temperature: body.temperature ?? 0.3,
      maxConcurrency: body.maxConcurrency ?? 5,
      timeout: body.timeout ?? 60,
      isActive: true,
    });
  }
  return NextResponse.json({ ok: true });
}
