// ═══════════════════════════════════════════════════════════════
// HEALTHPREDICT — SUPABASE CONFIGURATION
// ═══════════════════════════════════════════════════════════════
// STEP 1: Go to https://supabase.com → Sign up free → Create project
// STEP 2: In your project → Settings → API
// STEP 3: Copy "Project URL" and paste below as SUPABASE_URL
// STEP 4: Copy "anon public" key and paste below as SUPABASE_KEY
// ═══════════════════════════════════════════════════════════════

const SUPABASE_URL = 'https://ltmjpnldsixnhookqegt.supabase.co';
const SUPABASE_KEY = 'sb_publishable_b62JZo4FIMjKq0z-m7QlmQ_SVx5MjAJ';

// ═══════════════════════════════════════════════════════════════
// DATABASE SETUP — Run this SQL in Supabase → SQL Editor → New Query
// ═══════════════════════════════════════════════════════════════
/*
CREATE TABLE assessments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  age INTEGER,
  gender TEXT,
  height_cm FLOAT,
  weight_kg FLOAT,
  bmi FLOAT,
  systolic INTEGER,
  diastolic INTEGER,
  blood_sugar INTEGER,
  cholesterol TEXT,
  family_history TEXT,
  smoking TEXT,
  alcohol TEXT,
  exercise TEXT,
  diet TEXT,
  sleep_hours INTEGER,
  stress_level INTEGER,
  diabetes_score INTEGER,
  bp_score INTEGER,
  obesity_score INTEGER,
  heart_score INTEGER,
  overall_score INTEGER,
  diabetes_risk TEXT,
  bp_risk TEXT,
  obesity_risk TEXT,
  heart_risk TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only see their own assessments"
ON assessments FOR ALL
USING (auth.uid() = user_id);
*/