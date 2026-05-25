import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { eq, asc } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
  const templates = await db
    .select()
    .from(schema.evaluationTemplates)
    .orderBy(asc(schema.evaluationTemplates.createdAt));

  const data = await Promise.all(
    templates.map(async (t) => {
      const dims = await db
        .select()
        .from(schema.templateDimensions)
        .where(eq(schema.templateDimensions.templateId, t.id))
        .orderBy(asc(schema.templateDimensions.displayOrder));
      return {
        id: t.id,
        name: t.name,
        icon: t.icon,
        isPreset: t.isPreset,
        dimensions: dims.map((d) => ({
          name: d.dimensionName,
          weight: d.weight,
        })),
      };
    }),
  );

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  const id = uuidv4().replace(/-/g, '').slice(0, 32);
  await db.insert(schema.evaluationTemplates).values({
    id,
    name: body.name,
    icon: body.icon ?? '📋',
    isPreset: false,
  });
  if (body.dimensions?.length) {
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
  return NextResponse.json({ id }, { status: 201 });
}
