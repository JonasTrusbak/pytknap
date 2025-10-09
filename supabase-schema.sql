-- Create quotes table
CREATE TABLE quotes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  created_by UUID REFERENCES auth.users(id)
);

-- Create users table for additional user info
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'user')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable Row Level Security
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Policies for quotes table
-- Anyone can read quotes
CREATE POLICY "Quotes are viewable by everyone"
  ON quotes FOR SELECT
  USING (true);

-- Only authenticated users can insert quotes
CREATE POLICY "Authenticated users can insert quotes"
  ON quotes FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Only admins can delete quotes
CREATE POLICY "Only admins can delete quotes"
  ON quotes FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

-- Policies for user_profiles
CREATE POLICY "Users can view their own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = id);

-- Insert default admin and user accounts
-- Note: You'll need to create these users in Supabase Auth first, then update this with their IDs
-- For now, we'll use email-based authentication with the existing demo accounts

-- Insert some default quotes
INSERT INTO quotes (text) VALUES
  ('Fik du en parkeringsbøde? Pyt med det! Pengene kommer igen.'),
  ('Glemte du at købe mælk? Pyt! Der er sikkert en butik på vejen hjem.'),
  ('Regnede det på din picnic? Pyt med det! Indendørs hygge kan også være fantastisk.'),
  ('Tabte du dit spil? Pyt! Det er bare et spil, og du bliver bedre næste gang.'),
  ('Brændte maden på? Pyt med det! Takeaway smager alligevel bedre i aften.');
