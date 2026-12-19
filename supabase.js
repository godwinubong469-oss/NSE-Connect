
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://phciluuyhokgvkefgyes.supabase.co';

const SUPABASE_KEY = 'PASTE_YOUR_ACTUAL_SB_PUBLISHABLE_KEY_HERE';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
