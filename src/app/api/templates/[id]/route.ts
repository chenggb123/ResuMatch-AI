import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { eq } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = await request.json();
  await db.update(schema.evaluationTemplates).set({
    name: body.name,
    icon: body.icon,
  }).where(eq(schema.evaluationTemplates.id, id));

  if (body.dimensions) {
    await db.delete(schema.templateDimensions).where(eq(schema.templateDimensions.templateId, id));
    for (let i = 0; i < body.dimensions.length; i++) {
      const dim = body.dimensions[i];
      await db.insert(schema.templateDimensions).values({
        id: uuidv4().replace(/-/g, '').slice(0, 32),
        templateId: id,
        dimensionName: dim.name,
        weight: dim.weight,
        displayOrder: i,
      });
    }
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  await db.delete(schema.evaluationTemplates).where(eq(schema.evaluationTemplates.id, id));
  return NextResponse.json({ ok: true });
}
