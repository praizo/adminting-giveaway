// app/page.tsx

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Anonymous Giveaway
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Enter giveaways anonymously and win prizes without revealing your identity
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <Link
              href="/enter"
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Enter Giveaway
              </h2>
              <p className="text-gray-600">
                Join anonymously and get a unique code to check if you win
              </p>
            </Link>
            
            <Link
              href="/admin"
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Admin Panel
              </h2>
              <p className="text-gray-600">
                Create giveaways and pick winners anonymously
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}