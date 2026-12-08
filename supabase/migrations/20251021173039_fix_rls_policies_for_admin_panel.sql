/*
  # Admin Panel üçün RLS siyasətlərinin düzəldilməsi

  1. Dəyişikliklər
    - Köhnə siyasətlər silinir
    - Yeni siyasətlər əlavə edilir ki, anonim istifadəçilər də oxuya və yeniləyə bilsin
    - Bu admin panelinin işləməsi üçün lazımdır

  2. Təhlükəsizlik Qeydi
    - Real istifadədə admin paneli üçün autentifikasiya əlavə edilməlidir
    - Bu sadə demo versiya üçün düzəlişdir
*/

-- Köhnə siyasətləri sil
DROP POLICY IF EXISTS "Admin can view all applications" ON visa_applications;
DROP POLICY IF EXISTS "Anyone can insert applications" ON visa_applications;
DROP POLICY IF EXISTS "Admin can update applications" ON visa_applications;

-- Yeni siyasətlər əlavə et
CREATE POLICY "Anyone can view applications"
  ON visa_applications
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert applications"
  ON visa_applications
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update applications"
  ON visa_applications
  FOR UPDATE
  USING (true)
  WITH CHECK (true);