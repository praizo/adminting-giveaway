import db from '@/libs/db';
import { Entry, Winner } from '@/libs/type';
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(
  request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const giveawayId = context.params.id;

    // Check if winner already exists
    const existingWinner = db
      .prepare('SELECT * FROM winners WHERE giveawayId = ?')
      .get(giveawayId) as Winner | undefined;

    if (existingWinner) {
      return NextResponse.json(
        {
          error: 'Winner already picked for this giveaway',
          winnerCode: existingWinner.anonymousCode,
        },
        { status: 400 }
      );
    }

    // Verify giveaway exists & is active
    const giveaway = db
      .prepare('SELECT * FROM giveaways WHERE id = ? AND isActive = 1')
      .get(giveawayId);

    if (!giveaway) {
      return NextResponse.json(
        { error: 'Giveaway not found or already completed' },
        { status: 404 }
      );
    }

    // Get entries
    const entries = db
      .prepare('SELECT * FROM entries WHERE giveawayId = ?')
      .all(giveawayId) as Entry[];

    if (entries.length === 0) {
      return NextResponse.json(
        { error: 'No entries found for this giveaway' },
        { status: 400 }
      );
    }

    // Pick winner
    const winnerEntry = entries[Math.floor(Math.random() * entries.length)];
    const winner = {
      id: crypto.randomUUID(),
      giveawayId,
      entryId: winnerEntry.id,
      anonymousCode: winnerEntry.anonymousCode,
      pickedAt: new Date(),
    };

    db.prepare(
      `INSERT INTO winners (id, giveawayId, entryId, anonymousCode, pickedAt)
       VALUES (?, ?, ?, ?, ?)`
    ).run(
      winner.id,
      winner.giveawayId,
      winner.entryId,
      winner.anonymousCode,
      winner.pickedAt.toISOString()
    );

    // Mark giveaway inactive
    db.prepare('UPDATE giveaways SET isActive = 0 WHERE id = ?').run(giveawayId);

    return NextResponse.json({
      winnerCode: winner.anonymousCode,
      message: 'Winner picked successfully and giveaway completed',
    });
  } catch (error) {
    console.error('Error picking winner:', error);
    return NextResponse.json({ error: 'Failed to pick winner' }, { status: 500 });
  }
}
