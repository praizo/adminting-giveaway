// app/enter/page.tsx
'use client';

import { Giveaway } from '@/libs/type';
import { useState, useEffect } from 'react';

export default function EnterPage() {
    const [giveaways, setGiveaways] = useState<Giveaway[]>([]);
    const [selectedGiveaway, setSelectedGiveaway] = useState<string>('');
    const [anonymousCode, setAnonymousCode] = useState<string>('');
    const [message, setMessage] = useState<string>('');

    useEffect(() => {
        fetchGiveaways();
    }, []);

    const fetchGiveaways = async () => {
        const response = await fetch('/api/giveaways');
        const data = await response.json();
        setGiveaways(data.filter((g: Giveaway) => g.isActive));
    };

    const enterGiveaway = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedGiveaway) return;

        const response = await fetch('/api/entries', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ giveawayId: selectedGiveaway })
        });

        if (response.ok) {
            const result = await response.json();
            setAnonymousCode(result.anonymousCode);
            setMessage('Successfully entered the giveaway!');
        } else {
            setMessage('Failed to enter giveaway. Please try again.');
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">Enter Giveaway</h1>

            <form onSubmit={enterGiveaway} className="bg-white p-6 rounded shadow mb-6">
                <div className="space-y-4">
                    <select
                        aria-label="Select giveaway category"
                        value={selectedGiveaway}
                        onChange={(e) => setSelectedGiveaway(e.target.value)}
                        className="w-full p-2 border rounded"
                        required
                    >
                        <option value="">Select a giveaway</option>
                        {giveaways.map((giveaway) => (
                            <option key={giveaway.id} value={giveaway.id}>
                                {giveaway.title} (Ends: {new Date(giveaway.endsAt).toLocaleDateString()})
                            </option>
                        ))}
                    </select>

                    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded w-full">
                        Enter Anonymously
                    </button>
                </div>
            </form>

            {message && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                    <p>{message}</p>
                    {anonymousCode && (
                        <p className="font-mono text-lg mt-2">
                            Your anonymous code: <strong>{anonymousCode}</strong>
                        </p>
                    )}
                </div>
            )}

            <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4">Available Giveaways</h2>
                <div className="space-y-4">
                    {giveaways.map((giveaway) => (
                        <div key={giveaway.id} className="bg-gray-50 p-4 rounded border">
                            <h3 className="text-lg font-semibold">{giveaway.title}</h3>
                            <p className="text-gray-600">{giveaway.description}</p>
                            <p className="text-sm text-gray-500">
                                Ends: {new Date(giveaway.endsAt).toLocaleString()}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}