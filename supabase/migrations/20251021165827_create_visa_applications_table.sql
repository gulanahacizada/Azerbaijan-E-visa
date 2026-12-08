-- Viza müraciətləri cədvəli

CREATE TABLE IF NOT EXISTS visa_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_code text UNIQUE NOT NULL,
  country text NOT NULL,
  travel_document text NOT NULL,
  purpose_of_visit text NOT NULL,
  processing_type text NOT NULL DEFAULT 'standard',
  starting_date date NOT NULL,
  last_name text NOT NULL,
  other_names text,
  date_of_birth date NOT NULL,
  country_of_birth text NOT NULL,
  place_of_birth text NOT NULL,
  sex text NOT NULL,
  occupation text NOT NULL,
  phone_number text NOT NULL,
  permanent_address text NOT NULL,
  email text NOT NULL,
  passport_number text NOT NULL,
  passport_issue_date date NOT NULL,
  passport_expiration_date date NOT NULL,
  residential_address_az text NOT NULL,
  passport_copy_url text,
  status text NOT NULL DEFAULT 'pending',
  payment_status text NOT NULL DEFAULT 'paid',
  payment_amount numeric DEFAULT 29.00,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE visa_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin can view all applications"
  ON visa_applications
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can insert applications"
  ON visa_applications
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Admin can update applications"
  ON visa_applications
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_visa_applications_code ON visa_applications(application_code);
CREATE INDEX IF NOT EXISTS idx_visa_applications_email ON visa_applications(email);
CREATE INDEX IF NOT EXISTS idx_visa_applications_status ON visa_applications(status);
CREATE INDEX IF NOT EXISTS idx_visa_applications_created_at ON visa_applications(created_at DESC);