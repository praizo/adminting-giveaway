/* eslint-disable @typescript-eslint/no-unused-vars */
// app/api/giveaways/route.ts
import db from '@/libs/db';
import { Giveaway } from '@/libs/type';
import { NextRequest, NextResponse } from 'next/server';


export async function POST(request: NextRequest) {
  try {
    const { title, description, endsAt } = await request.json();

    const giveaway: Giveaway = {
      id: crypto.randomUUID(),
      title,
      description,
      createdAt: new Date(),
      endsAt: new Date(endsAt),
      isActive: true
    };

    const stmt = db.prepare(`
      INSERT INTO giveaways (id, title, description, endsAt, isActive)
      VALUES (?, ?, ?, ?, ?)
    `);

    stmt.run(giveaway.id, giveaway.title, giveaway.description, giveaway.endsAt.toISOString(), 1);

    return NextResponse.json(giveaway);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create giveaway' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const stmt = db.prepare(`
      SELECT g.*,
             (
               SELECT COUNT(*) 
               FROM entries e 
               WHERE e.giveawayId = g.id
             ) AS participantCount
      FROM giveaways g
      ORDER BY g.createdAt DESC
    `);

    const giveaways = stmt.all() || [];

    return NextResponse.json(giveaways);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch giveaways" },
      { status: 500 }
    );
  }
}
