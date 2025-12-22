import { NextResponse } from 'next/server';

export async function GET() {
  // Check which environment variables are configured (without exposing values)
  const envStatus = {
    EXA_API_KEY: !!process.env.EXA_API_KEY,
    EXA_API_KEY_LENGTH: process.env.EXA_API_KEY?.length || 0,
    EXA_API_KEY_PREFIX: process.env.EXA_API_KEY?.substring(0, 4) || 'not set',
    SUPABASE_URL: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    SUPABASE_ANON_KEY: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NODE_ENV: process.env.NODE_ENV,
    VERCEL_ENV: process.env.VERCEL_ENV || 'not on vercel',
  };

  return NextResponse.json(envStatus);
}
