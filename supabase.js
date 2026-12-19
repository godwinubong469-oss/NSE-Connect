import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://phciluuyhokgvkefgyes.supabase.co/rest/v1/';
const SUPABASE_KEY = 'sb_publishable_k4KZhIWh6aYuPXSTKsebtw_aybzbfFn';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
