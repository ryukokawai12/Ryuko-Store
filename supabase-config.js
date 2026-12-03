const SUPABASE_URL = "https://xwqqiqffvkxffwquisas.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_wQe0xNsg90uZLHRvcqKRIQ_HnxONDo2";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            storageKey: "ryuko-admin-auth"
        }
    }
);
