-- Add photos column to clients table
ALTER TABLE clients 
ADD COLUMN IF NOT EXISTS photos JSONB DEFAULT '[]'::jsonb;

-- Create storage bucket for client photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('client-photos', 'client-photos', false)
ON CONFLICT (id) DO NOTHING;

-- RLS Policy - coaches can upload photos for their own clients
CREATE POLICY "Coaches can upload client photos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'client-photos' 
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- RLS Policy - coaches can view photos for their own clients
CREATE POLICY "Coaches can view their client photos"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'client-photos'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- RLS Policy - coaches can delete photos for their own clients
CREATE POLICY "Coaches can delete client photos"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'client-photos'
  AND (storage.foldername(name))[1] = auth.uid()::text
);
