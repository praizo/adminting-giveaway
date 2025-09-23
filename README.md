# Adminting — Anonymous Giveaway App

A small full-stack demo built for the coding challenge. The app allows an admin to create giveaways, users to enter anonymously, and a random winner to be picked by admin.

---

## How to run locally

1. Clone Repo
   git clone https://github.com/<your-username>/adminting-anonymous-giveaway.git
   cd adminting-anonymous-giveaway

2.  Install dependencies
    npm install

3.  Run database migrations
    npm run db:migrate

4.  Start development server
    npm run dev


Architectural decisions
Framework: Used Next.js (App Router) with API routes so that both frontend and backend logic live in the same project. This simplified deployment and review, and leveraged my existing knowledge of React.

Language: Adopted TypeScript for type safety and maintainability.

Database: Chose SQLite for persistence because it’s lightweight, file-based, and requires no additional setup. The decision also built on my familiarity with relational databases like MySQL.

Missing items (if more time were available)
- Better UI
- Authentication/authorization for admin routes.
- More robust validation and Error handling
- CI/CD setup and deployment notes ( Vercel) Already deployed to vercel but vercel doesn't support mysqlite.

Time spent (honesty helps)
9 hrs