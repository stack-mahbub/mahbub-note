# Notes Chat App

A simple, real-time notes messaging application built with React, Supabase, and TailwindCSS.

## Features

- 🔐 **Password Protection** - Simple password-based login
- 💬 **Real-time Chat** - Messages appear instantly for all users
- 📋 **Copy Messages** - One-click copy to clipboard
- 📱 **Responsive** - Works on desktop and mobile
- 🚀 **Easy Deploy** - Ready for Vercel deployment

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Run the SQL script in `SUPABASE_SETUP.sql` in Supabase SQL Editor
3. Get your API keys from Project Settings → API

### 3. Configure Environment
Create `.env` file:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_CHAT_PASSWORD=Mahbub24
```

### 4. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:5173`

## Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions.

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Backend**: Supabase (Database + Real-time)
- **Styling**: TailwindCSS
- **Deployment**: Vercel

## License

MIT
