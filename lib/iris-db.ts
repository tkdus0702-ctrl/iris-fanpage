import 'server-only';
import {createClient} from '@supabase/supabase-js';
export function db(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY;if(!url||!key)throw new Error('Supabase 환경 변수 누락');return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});}
