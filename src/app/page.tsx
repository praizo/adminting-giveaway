// app/enter/page.tsx
'use client';

import { Giveaway } from '@/libs/type';
import { useState, useEffect } from 'react';

export default function EnterPage() {
  const [giveaways, setGiveaways] = useState<Giveaway[]>([]);
  const [selectedGiveaway, setSelectedGiveaway] = useState<string>('');
  const [anonymousCode, setAnonymousCode] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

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

      setLoading(true); 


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
    <div className='grid grid-cols-1  md:grid-cols-3'>
      <div className='col-span-1'>
        <div className='hero md:min-h-screen ' >

        </div>
      </div>
      <div className='col-span-2'>
        <div className="w-full bg-gray-50 md:min-h-screen flex flex-col justify-center items-center text-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Anonymous Giveaway
          </h1>
          <p className="text-lg text-gray-600 mb-12">
            Enter giveaways anonymously and win prizes without revealing your identity
          </p>

          <form onSubmit={enterGiveaway} >
            <div className="space-y-4">
              <select
                aria-label="Select giveaway category"
                value={selectedGiveaway}
                onChange={(e) => setSelectedGiveaway(e.target.value)}
                className="border w-full px-3 py-4 rounded outline-gray-400 border-gray-400 bg-gray-100"
                required
              >
                <option value="">Select a giveaway</option>
                {giveaways.map((giveaway) => (
                  <option key={giveaway.id} value={giveaway.id}>
                    {giveaway.title} (Ends: {new Date(giveaway.endsAt).toLocaleDateString()})
                  </option>
                ))}
              </select>

              <button type="submit" disabled={loading}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 shadow-sm text-primary-foreground hover:bg-primary/90 shadow-primary/20 h-10 px-4 py-2 w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white">
                {loading ? 'Entering...' : 'Enter Anonymously'}
              </button>
            </div>
          </form>

          {message && (
            <div className="bg-green-100 border shadow-sm border-green-200 text-green-700 px-4 py-3 rounded mt-8 w-full max-w-sm">
              <p>{message}</p>
              {anonymousCode && (
                <p className="font-mono text-lg mt-2">
                  Your anonymous code: <strong>{anonymousCode}</strong>
                </p>
              )}
            </div>
          )}
          {selectedGiveaway && (
            <div className="mt-8 w-full max-w-sm" >
              {giveaways
                .filter((g) => g.id === selectedGiveaway)
                .map((giveaway) => (
                  <div key={giveaway.id} className="bg-gray-50 shadow-sm p-4 rounded border border-gray-200 text-left">
                    <h2 className="text-lg font-semibold mb-4">Giveaway Details</h2>
                    <hr className='text-gray-300 my-4' />
                    <h3 className="text-base font-semibold">{giveaway.title}</h3>
                    <p className="text-gray-600">{giveaway.description}</p>
                    <p className="text-sm text-gray-500">
                      Ends: {new Date(giveaway.endsAt).toLocaleString()}
                    </p>
                  </div>
                ))}
            </div>
          )}

        </div>
      </div>
    </div >
  );
}