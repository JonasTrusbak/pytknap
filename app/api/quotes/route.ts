import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

// Default quotes for in-memory fallback
const defaultQuotes = [
  "Du blev fyret uden grund? Pyt med det! Der findes bedre jobs derude.",
  "En kunde råbte af dig? Pyt med det! Deres dårlige dag er ikke dit problem.",
  "Missede bussen? Pyt med det! Den næste kommer snart.",
  "Spildte kaffe på skjorten? Pyt med det! Det giver karakter.",
  "Fik du en parkeringsbøde? Pyt med det! Pengene kommer igen.",
  "Regnede på din ferie? Pyt med det! Hygge indendørs er også godt.",
  "Telefonen døde? Pyt med det! Nyd stilheden.",
  "Glemte nøglerne? Pyt med det! Tag en pause og slap af."
];

// In-memory storage for quotes (used when Supabase is not configured)
const quotes = [...defaultQuotes];

// GET - Fetch all quotes
export async function GET() {
  try {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('quotes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching quotes:', error);
        // Fall back to in-memory on error
        return NextResponse.json(quotes);
      }

      const supabaseQuotes = data?.map(q => q.text) || [];
      return NextResponse.json(supabaseQuotes);
    } else {
      // Use in-memory storage
      return NextResponse.json(quotes);
    }
  } catch (error) {
    console.error('Error fetching quotes:', error);
    return NextResponse.json(quotes);
  }
}

// POST - Add a new quote
export async function POST(request: Request) {
  try {
    const { quote } = await request.json();

    if (!quote || typeof quote !== 'string') {
      return NextResponse.json({ error: 'Invalid quote' }, { status: 400 });
    }

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('quotes')
        .insert([{ text: quote.trim() }]);

      if (error) {
        console.error('Error adding quote:', error);
        // Fall back to in-memory on error
        quotes.push(quote.trim());
        return NextResponse.json({ success: true });
      }

      return NextResponse.json({ success: true });
    } else {
      // Use in-memory storage
      quotes.push(quote.trim());
      return NextResponse.json({ success: true });
    }
  } catch (error) {
    console.error('Error adding quote:', error);
    return NextResponse.json({ error: 'Failed to add quote' }, { status: 500 });
  }
}

// DELETE - Delete a quote by index
export async function DELETE(request: Request) {
  try {
    const { index } = await request.json();

    if (isSupabaseConfigured && supabase) {
      // Get all quotes to find the one at the given index
      const { data: supabaseQuotes, error: fetchError } = await supabase
        .from('quotes')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError || !supabaseQuotes) {
        // Fall back to in-memory on error
        if (index < 0 || index >= quotes.length) {
          return NextResponse.json({ error: 'Invalid index' }, { status: 400 });
        }
        quotes.splice(index, 1);
        return NextResponse.json({ success: true });
      }

      if (index < 0 || index >= supabaseQuotes.length) {
        return NextResponse.json({ error: 'Invalid index' }, { status: 400 });
      }

      const quoteToDelete = supabaseQuotes[index];

      const { error: deleteError } = await supabase
        .from('quotes')
        .delete()
        .eq('id', quoteToDelete.id);

      if (deleteError) {
        console.error('Error deleting quote:', deleteError);
        return NextResponse.json({ error: 'Failed to delete quote' }, { status: 500 });
      }

      return NextResponse.json({ success: true });
    } else {
      // Use in-memory storage
      if (index < 0 || index >= quotes.length) {
        return NextResponse.json({ error: 'Invalid index' }, { status: 400 });
      }

      quotes.splice(index, 1);
      return NextResponse.json({ success: true });
    }
  } catch (error) {
    console.error('Error deleting quote:', error);
    return NextResponse.json({ error: 'Failed to delete quote' }, { status: 500 });
  }
}
