import { createClient } from '@supabase/supabase-js'

// Ambil URL dan Anon Key dari Dashboard Supabase Anda
// Project Settings > API
const supabaseUrl = 'https://hyekpkcwruafuhqptbtp.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh5ZWtwa2N3cnVhZnVocXB0YnRwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyNTU4NDYsImV4cCI6MjA5MTgzMTg0Nn0.Q91rGuZN07-7QlanIto-pJ2MOmWZVuPL0292yjquhr8'

export const supabase = createClient(supabaseUrl, supabaseKey, {
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
})