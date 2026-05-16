-- Fix RLS policies for appointments table
-- Run this in Supabase SQL Editor

-- First, let's drop existing policies and recreate them properly
DROP POLICY IF EXISTS "Anyone can create appointments" ON appointments;
DROP POLICY IF EXISTS "Users can view their own appointments" ON appointments;
DROP POLICY IF EXISTS "Admins can view all appointments" ON appointments;
DROP POLICY IF EXISTS "Admins can update appointments" ON appointments;

-- Allow anyone to INSERT appointments (no auth required)
CREATE POLICY "Anyone can create appointments"
  ON appointments FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow anyone to SELECT appointments (for viewing confirmation)
CREATE POLICY "Anyone can read appointments"
  ON appointments FOR SELECT
  TO anon
  USING (true);

-- Allow anyone to UPDATE appointments
CREATE POLICY "Anyone can update appointments"
  ON appointments FOR UPDATE
  TO anon
  USING (true);

-- Now check if the table structure is correct
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'appointments'
ORDER BY ordinal_position;

-- Check if services table has data (needed for foreign key)
SELECT * FROM services LIMIT 5;

-- Try inserting a test record directly (this should work with anon key)
-- If this fails, the issue is with RLS or table structure
DO $$
BEGIN
  INSERT INTO appointments (name, email, phone, service_id, appointment_date, appointment_time, status)
  SELECT 
    'Test Booking',
    'test@example.com',
    '+61 2 1234 5678',
    id,
    CURRENT_DATE + 1,
    '10:00',
    'pending'
  FROM services 
  LIMIT 1;
  RAISE NOTICE 'Test insert successful!';
EXCEPTION WHEN OTHERS THEN
  RAISE NOTICE 'Test insert failed: %', SQLERRM;
END $$;