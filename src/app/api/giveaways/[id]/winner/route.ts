// app/api/giveaways/[id]/winner/route.ts
import db from '@/libs/db';
import { Entry } from '@/libs/type';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const giveawayId = params.id;

        // Get all entries for this giveaway
        const entriesStmt = db.prepare('SELECT * FROM entries WHERE giveawayId = ?');
        const entries = entriesStmt.all(giveawayId) as Entry[];

        if (entries.length === 0) {
            return NextResponse.json({ error: 'No entries found' }, { status: 400 });
        }

        // Pick random winner
        const randomIndex = Math.floor(Math.random() * entries.length);
        const winnerEntry = entries[randomIndex];

        // Create winner record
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

        stmt.run(winner.id, winner.giveawayId, winner.entryId, winner.anonymousCode, winner.pickedAt.toISOString());

        return NextResponse.json({ winnerCode: winner.anonymousCode });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to pick winner' }, { status: 500 });
    }
}