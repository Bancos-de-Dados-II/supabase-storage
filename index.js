import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config();
import fs from 'node:fs'

// Use publishable key for frontend applications
const supabase = createClient(process.env.PROJECT_URL, 
    process.env.KEY);

// Access storage
const storage = supabase.storage

// Access different bucket types
const regularBucket = storage.from('aula')

// Lista todos os arquivos... evitar
// regularBucket.list().then(result=>{
//     console.log(result);
// });

//Salvando arquivo no bucket
// const file = fs.readFileSync('/home/paulo/Área de trabalho/cadeira.png')

// regularBucket.upload('cadeira_salva.png', file,{
//     contentType: 'image/png'
// }).then(result=>{
//     console.log(result);
// }).catch(error=>{
//     console.log(error);
// })

//Obtendo URL pública do arquivo
const {data} = regularBucket.getPublicUrl('cadeira_salva.png');
console.log(data.publicUrl);