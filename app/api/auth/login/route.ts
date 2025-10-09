import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

// Demo users (used when Supabase is not configured)
const demoUsers = [
  { email: 'admin@pytknap.dk', password: 'pytmeddet', name: 'Admin', role: 'admin' },
  { email: 'user@pytknap.dk', password: 'pytmeddet', name: 'User', role: 'user' },
];

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (isSupabaseConfigured && supabase) {
      // Use Supabase Auth
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error || !data.user) {
        return NextResponse.json(
          { error: 'Forkert email eller adgangskode' },
          { status: 401 }
        );
      }

      // Get user profile to check role
      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();

      if (profileError) {
        console.error('Error fetching user profile:', profileError);
        return NextResponse.json(
          { error: 'Der opstod en fejl' },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        token: data.session?.access_token,
        user: {
          email: data.user.email,
          name: data.user.email?.split('@')[0],
          role: profile?.role || 'user'
        }
      });
    } else {
      // Use demo users
      const user = demoUsers.find(u => u.email === email && u.password === password);

      if (!user) {
        return NextResponse.json(
          { error: 'Forkert email eller adgangskode' },
          { status: 401 }
        );
      }

      // Generate a simple token
      const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');

      return NextResponse.json({
        success: true,
        token,
        user: {
          email: user.email,
          name: user.name,
          role: user.role
        }
      });
    }
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Der opstod en fejl' },
      { status: 500 }
    );
  }
}
