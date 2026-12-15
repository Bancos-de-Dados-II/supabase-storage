import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config();

// Use publishable key for frontend applications
const supabase = createClient(process.env.PROJECT_URL, 
    process.env.KEY);

// Access storage
const storage = supabase.storage

// Access different bucket types
const regularBucket = storage.from('aula')

// Lista todos os arquivos... evitar
regularBucket.list().then(result=>{
    console.log(result);
});