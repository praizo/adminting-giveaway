'use client';

import { Giveaway, Winner } from '@/libs/type';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function AdminPage() {
  const [giveaways, setGiveaways] = useState<Giveaway[]>([]);
  const [winners, setWinners] = useState<Winner[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    endsAt: ''
  });

  useEffect(() => {
    fetchGiveaways();
    fetchWinners();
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
      fetchWinners(); 
    }
  };

  return (
    <div className='flex flex-col lg:flex-row flex-1 lg:overflow-hidden'>
      <div className='pt-16  h-min-screen transition-colors bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-custom text-white lg:flex lg:w-[18rem] flex-col px-4 '>
        <p className='text-lg text-white font-bold font-serif'>
          Admin
        </p>

        <nav className='flex-1 mt-6'>
          <Link
            href="/admin"
            className="flex items-center gap-3 py-3 px-2.5 transition-colors cursor-pointer text-white rounded-lg my-1 font-medium text-base bg-violet-400"
          >
            <span>Home</span>
          </Link>
        </nav>
      </div>

      <div className='flex flex-col bg-[#F9F9FA]  w-full lg:h-screen overflow-auto py-10'>
        <div className="px-8 space-y-6">
          <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-lg text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 shadow-sm  hover:bg-primary/90 shadow-primary/20  px-4 py-3  bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white cursor-pointer"          >
            {showForm ? 'Cancel' : 'Create New Giveaway'}
          </button>

          {showForm && (
            <div className='grid grid-cols-1 md:grid-cols-3'>
              <form onSubmit={createGiveaway} className="bg-white p-6 rounded shadow mb-6 col-span-2">
                <h2 className="text-xl font-semibold mb-4">Create Giveaway</h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="border w-full px-3 py-4 rounded outline-gray-400 border-[#F9F9FA] bg-gray-100"
                    required
                  />
                  <textarea
                    placeholder="Description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="border w-full px-3 py-4 rounded outline-gray-400 border-[#F9F9FA] bg-gray-100"
                    rows={3}
                  />
                  <input
                    aria-label="giveaway time"

                    type="datetime-local"
                    value={formData.endsAt}
                    onChange={(e) => setFormData({ ...formData, endsAt: e.target.value })}
                    className="border w-full px-3 py-4 rounded outline-gray-400 border-[#F9F9FA] bg-gray-100"
                    required
                  />
                  <button type="submit" className="rounded-lg text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 shadow-sm  hover:bg-primary/90 shadow-primary/20  px-4 py-3  bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white cursor-pointer">

                    Create
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Active Giveaways Table */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">Active Giveaways</h2>
              <div className='overflow-x-auto table-auto md:table-fixed bg-white rounded-lg border border-[#EFF1F4] relative'>
                <table className="text-sm  text-[#464E5F] text-left min-w-full bg-white rounded shadow">
                  <thead className=" font-medium bg-violet-200">
                    <tr>
                      <th className="px-4 py-2 text-left">Title</th>
                      <th className="px-4 py-2 text-left">Description</th>
                      <th className="px-4 py-2 text-left">Ends At</th>
                      <th className="px-4 py-2 text-left word-wrap">Participant Count</th>
                      <th className="px-4 py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-gray-200'>
                    {giveaways?.filter(g => g.isActive).map(giveaway => (
                      <tr key={giveaway.id} className="cursor-pointer hover:bg-gray-50">
                        <td className="px-4 py-2">{giveaway.title}</td>
                        <td className="px-4 py-2">{giveaway.description}</td>
                        <td className="px-4 py-2">{new Date(giveaway.endsAt).toLocaleString()}</td>
                        <td>{giveaway.participantCount}</td>

                        <td className="px-4 py-2">
                          <button
                            onClick={() => pickWinner(giveaway.id)}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                          >
                            Pick Winner
                          </button>
                        </td>
                      </tr>
                    ))}
                    {giveaways.filter(g => g.isActive).length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-4 py-2 text-gray-500 text-center">
                          No active giveaways
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Past Giveaways Table */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">Past Giveaways</h2>
              <div className='overflow-x-auto table-auto md:table-fixed bg-white rounded-lg border border-[#EFF1F4] relative'>
                <table className="text-sm  text-[#464E5F] text-left min-w-full bg-white rounded shadow">
                  <thead className=" font-medium bg-violet-200">
                    <tr>
                      <th className="px-4 py-2 text-left">Title</th>
                      <th className="px-4 py-2 text-left">Description</th>
                      <th className="px-4 py-2 text-left">Ended At</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-gray-200'>
                    {giveaways?.filter(g => !g.isActive).map(giveaway => (
                      <tr key={giveaway.id} className="cursor-pointer hover:bg-gray-50">
                        <td className="px-4 py-2">{giveaway.title}</td>
                        <td className="px-4 py-2">{giveaway.description}</td>
                        <td className="px-4 py-2">{new Date(giveaway.endsAt).toLocaleString()}</td>
                      </tr>
                    ))}
                    {giveaways?.filter(g => !g.isActive).length === 0 && (
                      <tr>
                        <td colSpan={3} className="px-4 py-2 text-gray-500 text-center">
                          No past giveaways
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Winners Table - spans both columns */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">Winners</h2>
              <div className='overflow-x-auto table-auto md:table-fixed bg-white rounded-lg border border-[#EFF1F4] relative'>
                <table className="text-sm  text-[#464E5F] text-left min-w-full bg-white rounded shadow">
                  <thead className=" font-medium bg-violet-200">
                    <tr>
                      <th className="px-4 py-2 text-left">Giveaway</th>
                      <th className="px-4 py-2 text-left">Winner Code</th>
                      <th className="px-4 py-2 text-left">Won At</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-gray-200'>
                    {winners?.map(winner => (
                      <tr key={winner.id} className="cursor-pointer hover:bg-gray-50">
                        <td className="px-4 py-2">{winner.giveawayTitle}</td>
                        <td className="px-4 py-2">{winner.anonymousCode}</td>
                        <td className="px-4 py-2">{new Date(winner.pickedAt).toLocaleString()}</td>
                      </tr>
                    ))}
                    {winners?.length === 0 && (
                      <tr>
                        <td colSpan={3} className="px-4 py-2 text-gray-500 text-center">
                          No winners yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}