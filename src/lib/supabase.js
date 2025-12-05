import { createClient } from '@supabase/supabase-js';

export const getSupabaseClient = () => {
    const supabaseUrl = localStorage.getItem('SUPABASE_URL');
    const supabaseKey = localStorage.getItem('SUPABASE_ANON_KEY');

    if (supabaseUrl && supabaseKey) {
        return createClient(supabaseUrl, supabaseKey);
    }

    return null;
};
