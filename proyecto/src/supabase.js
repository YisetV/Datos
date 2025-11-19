// src/supabase.js
import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://mbbactyaugctrmxdsqwo.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1iYmFjdHlhdWdjdHJteGRzcXdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1NTM3OTUsImV4cCI6MjA3ODEyOTc5NX0.RM7GiJ8NuaKTC0wlfMVwvzponqdUscDwyf8-v2g9cUQ';
export const supabase = createClient(supabaseUrl, supabaseKey);