# Notes Chat App - Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd notes-chat
npm install
```

### 2. Set Up Supabase

#### Create a Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login
3. Click "New Project"
4. Fill in project details:
   - Project name: `notes-chat`
   - Database password: (create a strong password)
   - Region: Choose closest to you
5. Wait for project to be created (~2 minutes)

#### Set Up Database
1. In your Supabase dashboard, click on "SQL Editor" in the left sidebar
2. Click "New Query"
3. Copy and paste the contents of `SUPABASE_SETUP.sql` file
4. Click "Run" to execute the SQL
5. You should see "Success. No rows returned"

#### Get Your API Keys
1. Go to "Project Settings" (gear icon in sidebar)
2. Click "API" in the settings menu
3. Copy these two values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: A long string starting with `eyJ...`

### 3. Configure Environment Variables

1. Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` file and replace the placeholder values:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_CHAT_PASSWORD=Mahbub24
```

**Important**: 
- Replace `VITE_SUPABASE_URL` with your actual Supabase URL
- Replace `VITE_SUPABASE_ANON_KEY` with your actual anon key
- You can change `VITE_CHAT_PASSWORD` to any password you want

### 4. Run Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 5. Test the App

1. Open your browser to `http://localhost:5173`
2. Enter the password: `Mahbub24` (or your custom password)
3. Start sending messages!
4. Try the copy button on hover over any message

---

## Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/notes-chat.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your `notes-chat` repository
   - Configure environment variables:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
     - `VITE_CHAT_PASSWORD`
   - Click "Deploy"

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Set Environment Variables**
   ```bash
   vercel env add VITE_SUPABASE_URL
   vercel env add VITE_SUPABASE_ANON_KEY
   vercel env add VITE_CHAT_PASSWORD
   ```

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

---

## File Structure

```
notes-chat/
├── src/
│   ├── components/
│   │   ├── Login.tsx          # Password login page
│   │   ├── Chat.tsx           # Main chat container
│   │   ├── MessageList.tsx    # Messages display
│   │   ├── MessageInput.tsx   # Message input form
│   │   └── MessageItem.tsx    # Individual message with copy
│   ├── hooks/
│   │   └── useMessages.ts     # Supabase messages hook
│   ├── lib/
│   │   └── supabase.ts        # Supabase client
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # Entry point
│   ├── index.css              # TailwindCSS styles
│   └── vite-env.d.ts          # Vite type declarations
├── SUPABASE_SETUP.sql         # Database setup script
├── .env.example               # Environment template
├── vercel.json                # Vercel config
└── package.json               # Dependencies
```

---

## Features

- **Password Protection**: Simple password-based authentication
- **Real-time Messages**: Messages appear instantly for all users
- **Copy Messages**: Hover over any message to copy it
- **Auto-scroll**: Automatically scrolls to latest messages
- **Responsive Design**: Works on desktop and mobile
- **Clean UI**: Modern, notes-style interface

---

## Troubleshooting

### "Missing Supabase environment variables"
- Make sure your `.env` file exists and has the correct values
- Restart the dev server after changing `.env`

### Messages not appearing
- Check that you ran the SQL script in Supabase
- Verify RLS policies are set correctly
- Check browser console for errors

### Can't login
- Verify `VITE_CHAT_PASSWORD` in `.env` matches what you're entering
- Clear localStorage: Open browser console and run `localStorage.clear()`

### Deployment issues
- Make sure environment variables are set in Vercel dashboard
- Check Vercel build logs for errors

---

## Security Notes

- The password is stored in environment variables (not hardcoded)
- Supabase anon key is safe for client-side use
- Row Level Security (RLS) protects your database
- For production, consider adding more robust authentication

---

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify all environment variables are set correctly
3. Ensure the Supabase SQL script ran successfully
4. Check that RLS policies are enabled

Enjoy your Notes Chat app! 🎉
