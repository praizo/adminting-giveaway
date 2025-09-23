/* eslint-disable @typescript-eslint/no-unused-vars */
// app/api/entries/route.ts
import { NextRequest, NextResponse } from 'next/server';
import db from '@/libs/db';

export async function POST(request: NextRequest) {
  try {
    const { giveawayId } = await request.json();
    
    // Generate anonymous code (6-digit number)
    const anonymousCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    const entry = {
      id: crypto.randomUUID(),
      giveawayId,
      anonymousCode,
      createdAt: new Date()
    };

    const stmt = db.prepare(`
      INSERT INTO entries (id, giveawayId, anonymousCode, createdAt)
      VALUES (?, ?, ?, ?)
    `);
    
    stmt.run(entry.id, entry.giveawayId, entry.anonymousCode, entry.createdAt.toISOString());
    
    return NextResponse.json({ anonymousCode });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to enter giveaway' }, { status: 500 });
  }
}