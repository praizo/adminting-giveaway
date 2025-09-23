// app/admin/page.tsx
'use client';

import { useState, useEffect } from 'react';

export default function AdminPage() {
    const [giveaways, setGiveaways] = useState<any[]>([]);
    const [winners, setWinners] = useState<any[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        endsAt: ''
    });

    useEffect(() => {
        fetchGiveaways();
        fetchWinners(); // Now it's being used!
    }, []);

    const fetchGiveaways = async () => {
        const response = await fetch('/api/giveaways');
        const data = await response.json();
        setGiveaways(data);
    };

    const fetchWinners = async () => {
        try {
            const response = await fetch('/api/winners');
            if (response.ok) {
                const data = await response.json();
                setWinners(data);
            }
        } catch (error) {
            console.error('Error fetching winners:', error);
        }
    };

    const createGiveaway = async (e: React.FormEvent) => {
        e.preventDefault();
        const response = await fetch('/api/giveaways', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            setFormData({ title: '', description: '', endsAt: '' });
            setShowForm(false);
            fetchGiveaways();
        }
    };

    const pickWinner = async (giveawayId: string) => {
        const response = await fetch(`/api/giveaways/${giveawayId}/winner`, {
            method: 'POST'
        });

        if (response.ok) {
            const result = await response.json();
            alert(`Winner picked! Anonymous code: ${result.winnerCode}`);
            fetchGiveaways();
            fetchWinners(); // Refresh winners list after picking a new winner
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            <button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-500 text-white px-4 py-2 rounded mb-6"
            >
                {showForm ? 'Cancel' : 'Create New Giveaway'}
            </button>

            {showForm && (
                <form onSubmit={createGiveaway} className="bg-white p-6 rounded shadow mb-6">
                    <h2 className="text-xl font-semibold mb-4">Create Giveaway</h2>
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full p-2 border rounded"
                            required
                        />
                        <textarea
                            placeholder="Description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full p-2 border rounded"
                            rows={3}
                        />
                        <input
                            aria-label="giveaway time"

                            type="datetime-local"
                            value={formData.endsAt}
                            onChange={(e) => setFormData({ ...formData, endsAt: e.target.value })}
                            className="w-full p-2 border rounded"
                            required
                        />
                        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
                            Create
                        </button>
                    </div>
                </form>
            )}

            <div className="space-y-8">
                {/* Active Giveaways Section */}
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Active Giveaways</h2>
                    <div className="grid gap-4">
                        {giveaways.filter(g => g.isActive).map((giveaway) => (
                            <div key={giveaway.id} className="bg-white p-4 rounded shadow">
                                <h3 className="text-lg font-semibold">{giveaway.title}</h3>
                                <p className="text-gray-600">{giveaway.description}</p>
                                <p className="text-sm text-gray-500">
                                    Ends: {new Date(giveaway.endsAt).toLocaleString()}
                                </p>
                                <button
                                    onClick={() => pickWinner(giveaway.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded mt-2"
                                >
                                    Pick Winner
                                </button>
                            </div>
                        ))}
                        {giveaways.filter(g => g.isActive).length === 0 && (
                            <p className="text-gray-500">No active giveaways</p>
                        )}
                    </div>
                </div>

                {/* Past Giveaways Section */}
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Past Giveaways</h2>
                    <div className="grid gap-4">
                        {giveaways.filter(g => !g.isActive).map((giveaway) => (
                            <div key={giveaway.id} className="bg-gray-100 p-4 rounded shadow">
                                <h3 className="text-lg font-semibold">{giveaway.title}</h3>
                                <p className="text-gray-600">{giveaway.description}</p>
                                <p className="text-sm text-gray-500">
                                    Ended: {new Date(giveaway.endsAt).toLocaleString()}
                                </p>
                            </div>
                        ))}
                        {giveaways.filter(g => !g.isActive).length === 0 && (
                            <p className="text-gray-500">No past giveaways</p>
                        )}
                    </div>
                </div>

                {/* Winners Section */}
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Winners</h2>
                    <div className="grid gap-4">
                        {winners.map((winner) => (
                            <div key={winner.id} className="bg-yellow-50 p-4 rounded shadow">
                                <h3 className="text-lg font-semibold">🎉 Winner 🎉</h3>
                                <p><strong>Giveaway:</strong> {winner.giveawayTitle}</p>
                                <p><strong>Winner Code:</strong> {winner.anonymousCode}</p>
                                <p><strong>Won at:</strong> {new Date(winner.pickedAt).toLocaleString()}</p>
                            </div>
                        ))}
                        {winners.length === 0 && (
                            <p className="text-gray-500">No winners yet</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}