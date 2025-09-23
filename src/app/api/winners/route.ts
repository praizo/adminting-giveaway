// app/api/winners/route.ts
import db from '@/libs/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const stmt = db.prepare(`
      SELECT w.*, g.title as giveawayTitle 
      FROM winners w 
      JOIN giveaways g ON w.giveawayId = g.id 
      ORDER BY w.pickedAt DESC
    `);
    
    const winners = stmt.all();
    return NextResponse.json(winners);
  } catch (error) {
    console.error('Error fetching winners:', error);
    return NextResponse.json({ error: 'Failed to fetch winners' }, { status: 500 });
  }
}