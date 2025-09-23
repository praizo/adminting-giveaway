// app/api/giveaways/[id]/winner/route.ts
import db from '@/libs/db';
import { Entry, Winner } from '@/libs/type';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // params is a Promise
) {
  try {
    // Await the params to get the actual values
    const { id: giveawayId } = await params;

    // 1. Check if winner already exists for this giveaway (only 1 winner allowed)
    const existingWinnerStmt = db.prepare('SELECT * FROM winners WHERE giveawayId = ?');
    const existingWinner = existingWinnerStmt.get(giveawayId) as Winner | undefined;

    if (existingWinner) {
      return NextResponse.json({
        error: 'Winner already picked for this giveaway',
        winnerCode: existingWinner.anonymousCode
      }, { status: 400 });
    }

    // 2. Get all entries (participants) for this giveaway
    const entriesStmt = db.prepare('SELECT * FROM entries WHERE giveawayId = ?');
    const entries = entriesStmt.all(giveawayId) as Entry[];

    if (entries.length === 0) {
      return NextResponse.json({ error: 'No entries found for this giveaway' }, { status: 400 });
    }

    // 3. Verify giveaway exists and is active
    const giveawayStmt = db.prepare('SELECT * FROM giveaways WHERE id = ? AND isActive = TRUE');
    const giveaway = giveawayStmt.get(giveawayId);

    if (!giveaway) {
      return NextResponse.json({ error: 'Giveaway not found or already completed' }, { status: 404 });
    }

    // 4. Pick a random winner
    const randomIndex = Math.floor(Math.random() * entries.length);
    const winnerEntry = entries[randomIndex];

    // 5. Create winner record
    const winner = {
      id: crypto.randomUUID(),
      giveawayId,
      entryId: winnerEntry.id,
      anonymousCode: winnerEntry.anonymousCode,
      pickedAt: new Date()
    };

    const stmt = db.prepare(`
      INSERT INTO winners (id, giveawayId, entryId, anonymousCode, pickedAt)
      VALUES (?, ?, ?, ?, ?)
    `);

    stmt.run(
      winner.id,
      winner.giveawayId,
      winner.entryId,
      winner.anonymousCode,
      winner.pickedAt.toISOString()
    );

    // 6. End the giveaway after winner is picked
    const deactivateStmt = db.prepare('UPDATE giveaways SET isActive = FALSE WHERE id = ?');
    deactivateStmt.run(giveawayId);

    // 7. Return winner info + participant count
    return NextResponse.json({
      winnerCode: winner.anonymousCode,
      participantCount: entries.length,
      message: 'Winner picked successfully and giveaway completed'
    });
  } catch (error) {
    console.error('Error picking winner:', error);
    return NextResponse.json({ error: 'Failed to pick winner' }, { status: 500 });
  }
}

