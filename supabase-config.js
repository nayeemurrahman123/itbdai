// Supabase Configuration
const SUPABASE_URL = 'https://mjnwtwisvnfxrmauugja.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1qbnd0d2lzdm5meHJtYXV1Z2phIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMjI3NjEsImV4cCI6MjA4ODc5ODc2MX0.zKgSJEeW9YV6Vop97lP3rIx9HRaKiYJm16sk-8RddRI';

// Initialize the Supabase client using the CDN global (window.supabase)
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Export to window for global access
window.supabaseClient = supabaseClient;
