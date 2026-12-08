/*
  # Viza müraciətləri cədvəli və nümunə məlumatlar

  1. Yeni Cədvəllər
    - `visa_applications`
      - `id` (uuid, primary key)
      - `application_code` (text, unique) - Müraciət kodu
      - `country` (text) - Ölkə
      - `travel_document` (text) - Səyahət sənədi
      - `purpose_of_visit` (text) - Səfərin məqsədi
      - `processing_type` (text) - Baxılma növü (standart/təcili)
      - `starting_date` (date) - Başlanğıc tarixi
      - `last_name` (text) - Soyad
      - `other_names` (text) - Digər adlar
      - `date_of_birth` (date) - Doğum tarixi
      - `country_of_birth` (text) - Doğum ölkəsi
      - `place_of_birth` (text) - Doğum yeri
      - `sex` (text) - Cins
      - `occupation` (text) - Peşə
      - `phone_number` (text) - Telefon nömrəsi
      - `permanent_address` (text) - Daimi ünvan
      - `email` (text) - E-poçt
      - `passport_number` (text) - Pasport nömrəsi
      - `passport_issue_date` (date) - Pasportun verilmə tarixi
      - `passport_expiration_date` (date) - Pasportun bitmə tarixi
      - `residential_address_az` (text) - Azərbaycanda yaşayış ünvanı
      - `passport_copy_url` (text) - Pasport surəti URL
      - `status` (text) - Status (pending/approved/rejected)
      - `payment_status` (text) - Ödəniş statusu
      - `payment_amount` (numeric) - Ödəniş məbləği
      - `created_at` (timestamptz) - Yaradılma tarixi
      - `updated_at` (timestamptz) - Yenilənmə tarixi

  2. Təhlükəsizlik
    - RLS aktiv edilib `visa_applications` cədvəlində
    - Autentifikasiya edilmiş istifadəçilər (adminlər) bütün müraciətləri görə bilər
    - Anonim istifadəçilər müraciət əlavə edə bilər
    - Autentifikasiya edilmiş istifadəçilər müraciətləri yeniləyə bilər

  3. Nümunə Məlumatlar
    - 8 nümunə müraciət əlavə edilir (müxtəlif statuslar və tiplər)
*/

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

-- Nümunə məlumatlar əlavə edilir
INSERT INTO visa_applications (
  application_code, country, travel_document, purpose_of_visit, processing_type, 
  starting_date, last_name, other_names, date_of_birth, country_of_birth, 
  place_of_birth, sex, occupation, phone_number, permanent_address, 
  email, passport_number, passport_issue_date, passport_expiration_date, 
  residential_address_az, passport_copy_url, status, payment_status, payment_amount,
  created_at
) VALUES
  (
    'AZ1-234', 'Türkiyə', 'Adi pasport', 'Turizm', 'standard',
    '2025-11-01', 'Yılmaz', 'Mehmet Ali', '1985-03-15', 'Türkiyə',
    'İstanbul', 'male', 'Mühəndis', '+90 555 123 4567', 'Beşiktaş, İstanbul, Türkiyə',
    'mehmet.yilmaz@email.com', 'TR1234567', '2020-05-10', '2030-05-10',
    '28 May metrosu, Bakı, Azərbaycan', 'https://example.com/passport1.jpg',
    'approved', 'paid', 29.00, NOW() - INTERVAL '5 days'
  ),
  (
    'RU2-567', 'Rusiya', 'Adi pasport', 'İş', 'urgent',
    '2025-10-28', 'Petrov', 'Ivan Sergeyevich', '1990-07-22', 'Rusiya',
    'Moskva', 'male', 'İşadamı', '+7 915 555 1234', 'Tverskaya küç. 10, Moskva, Rusiya',
    'ivan.petrov@email.ru', 'RU9876543', '2021-03-20', '2031-03-20',
    'Nəsimi rayonu, Bakı, Azərbaycan', 'https://example.com/passport2.jpg',
    'pending', 'paid', 29.00, NOW() - INTERVAL '2 days'
  ),
  (
    'FR3-890', 'Fransa', 'Adi pasport', 'Turizm', 'standard',
    '2025-11-10', 'Dubois', 'Marie Claire', '1988-11-30', 'Fransa',
    'Paris', 'female', 'Müəllim', '+33 6 12 34 56 78', 'Rue de Rivoli, Paris, France',
    'marie.dubois@email.fr', 'FR5678901', '2019-08-15', '2029-08-15',
    'Yasamal rayonu, Bakı, Azərbaycan', 'https://example.com/passport3.jpg',
    'approved', 'paid', 29.00, NOW() - INTERVAL '7 days'
  ),
  (
    'DE4-123', 'Almaniya', 'Adi pasport', 'Tibbi müalicə', 'urgent',
    '2025-10-25', 'Schmidt', 'Hans Wolfgang', '1975-04-12', 'Almaniya',
    'Berlin', 'male', 'Həkim', '+49 171 234 5678', 'Unter den Linden 5, Berlin, Germany',
    'hans.schmidt@email.de', 'DE2345678', '2022-01-10', '2032-01-10',
    'Səbail rayonu, Bakı, Azərbaycan', 'https://example.com/passport4.jpg',
    'rejected', 'paid', 29.00, NOW() - INTERVAL '3 days'
  ),
  (
    'GB5-456', 'İngiltərə', 'Adi pasport', 'Təhsil', 'standard',
    '2025-11-15', 'Johnson', 'Emma Rose', '1999-09-05', 'İngiltərə',
    'London', 'female', 'Tələbə', '+44 7700 900123', '10 Downing Street, London, UK',
    'emma.johnson@email.co.uk', 'GB3456789', '2023-06-01', '2033-06-01',
    'Nəriman Nərimanov prospekti, Bakı', 'https://example.com/passport5.jpg',
    'pending', 'paid', 29.00, NOW() - INTERVAL '1 day'
  ),
  (
    'US6-789', 'ABŞ', 'Adi pasport', 'İş', 'standard',
    '2025-11-05', 'Williams', 'Robert James', '1982-12-18', 'ABŞ',
    'New York', 'male', 'İşadamı', '+1 555 123 4567', '5th Avenue, New York, USA',
    'robert.williams@email.com', 'US4567890', '2021-09-15', '2031-09-15',
    'Nizami küçəsi, Bakı, Azərbaycan', 'https://example.com/passport6.jpg',
    'approved', 'paid', 29.00, NOW() - INTERVAL '6 days'
  ),
  (
    'IR7-012', 'İran', 'Adi pasport', 'Ailə ziyarəti', 'urgent',
    '2025-10-26', 'Ahmadi', 'Fatima', '1992-06-25', 'İran',
    'Tehran', 'female', 'Mühəndis', '+98 912 345 6789', 'Valiasr Street, Tehran, Iran',
    'fatima.ahmadi@email.ir', 'IR5678901', '2020-11-20', '2030-11-20',
    'Xətai rayonu, Bakı, Azərbaycan', 'https://example.com/passport7.jpg',
    'pending', 'paid', 29.00, NOW() - INTERVAL '1 hour'
  ),
  (
    'IT8-345', 'İtaliya', 'Adi pasport', 'Turizm', 'standard',
    '2025-12-01', 'Rossi', 'Giuseppe Antonio', '1987-02-14', 'İtaliya',
    'Roma', 'male', 'Pensiyaçı', '+39 333 123 4567', 'Via del Corso, Roma, Italy',
    'giuseppe.rossi@email.it', 'IT6789012', '2019-04-05', '2029-04-05',
    'Binəqədi rayonu, Bakı, Azərbaycan', 'https://example.com/passport8.jpg',
    'approved', 'paid', 29.00, NOW() - INTERVAL '10 days'
  );