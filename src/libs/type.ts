// lib/types.ts
export interface Giveaway {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  endsAt: Date;
  isActive: boolean;
    participantCount?: number;

}

export interface Entry {
  id: string;
  giveawayId: string;
  anonymousCode: string;
  createdAt: Date;
}

export interface Winner {
  id: string;
  giveawayId: string;
  giveawayTitle: string;
  entryId: string;
  anonymousCode: string;
  pickedAt: Date;

}