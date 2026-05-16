import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');

    if (!date) {
      return NextResponse.json(
        { error: 'Date parameter is required' },
        { status: 400 }
      );
    }

    // Get all booked time slots for the date
    const { data: bookedSlots, error } = await supabase
      .from('appointments')
      .select('appointment_time')
      .eq('appointment_date', date)
      .neq('status', 'cancelled');

    if (error) {
      return NextResponse.json(
        { error: 'Failed to check availability' },
        { status: 500 }
      );
    }

    // Get blocked time slots from availability table
    const { data: blockedSlots, error: blockedError } = await supabase
      .from('availability')
      .select('time_slot')
      .eq('date', date)
      .eq('is_available', false);

    if (blockedError) {
      return NextResponse.json(
        { error: 'Failed to check availability' },
        { status: 500 }
      );
    }

    const unavailableTimes = new Set([
      ...bookedSlots.map((s) => s.appointment_time),
      ...blockedSlots.map((s) => s.time_slot),
    ]);

    return NextResponse.json({
      available: true,
      unavailableTimes: Array.from(unavailableTimes),
    });
  } catch (error) {
    console.error('Error checking availability:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
