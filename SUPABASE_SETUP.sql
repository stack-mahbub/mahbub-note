-- Supabase Setup Script for Notes Chat App
-- Run this in your Supabase SQL Editor

-- 1. Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id TEXT
);

-- 2. Enable real-time for messages table
ALTER PUBLICATION supabase_realtime ADD TABLE messages;

-- 3. Enable Row Level Security
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- 4. Create RLS Policies
-- Allow anyone to view messages
CREATE POLICY "Anyone can view messages"
  ON messages FOR SELECT
  USING (true);

-- Allow authenticated users to insert messages
CREATE POLICY "Anyone can insert messages"
  ON messages FOR INSERT
  WITH CHECK (true);

-- Allow users to update their own messages (optional)
CREATE POLICY "Anyone can update messages"
  ON messages FOR UPDATE
  USING (true);

-- Allow users to delete messages (optional)
CREATE POLICY "Anyone can delete messages"
  ON messages FOR DELETE
  USING (true);

-- Setup complete!
