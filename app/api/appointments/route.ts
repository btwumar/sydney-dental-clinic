import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, serviceId, appointmentDate, appointmentTime, notes } = body;

    console.log('=== BOOKING REQUEST ===');
    console.log('Payload:', JSON.stringify(body, null, 2));

    if (!name || !email || !phone || !appointmentDate || !appointmentTime) {
      console.log('Validation failed: missing required fields');
      return NextResponse.json(
        { error: 'Missing required fields', received: { name, email, phone, serviceId, appointmentDate, appointmentTime } },
        { status: 400 }
      );
    }

    console.log('Fetching services to find matching service_id...');
    const { data: services, error: servicesError } = await supabase
      .from('services')
      .select('id, name')
      .limit(5);

    console.log('Services from DB:', services);
    console.log('Services error:', servicesError);

    let serviceIdToUse = serviceId;

    if (serviceId && serviceId.includes('-')) {
      const matchedService = services?.find(s => 
        s.name.toLowerCase().replace(/\s+/g, '-') === serviceId ||
        s.name.toLowerCase().includes(serviceId.replace(/-/g, ' '))
      );
      
      if (matchedService) {
        serviceIdToUse = matchedService.id;
        console.log('Matched service ID:', serviceIdToUse);
      } else if (services && services.length > 0) {
        serviceIdToUse = services[0].id;
        console.log('Using first available service ID:', serviceIdToUse);
      }
    }

    console.log('Final service_id to use:', serviceIdToUse);

    console.log('Checking for existing appointment at:', appointmentDate, appointmentTime);
    const { data: existingAppointment, error: checkError } = await supabase
      .from('appointments')
      .select('id')
      .eq('appointment_date', appointmentDate)
      .eq('appointment_time', appointmentTime)
      .neq('status', 'cancelled')
      .limit(1);

    console.log('Existing appointment check:', existingAppointment, checkError);

    if (existingAppointment && existingAppointment.length > 0) {
      console.log('Time slot already booked');
      return NextResponse.json(
        { error: 'Time slot already booked' },
        { status: 409 }
      );
    }

    console.log('Creating appointment with:', {
      name,
      email,
      phone,
      service_id: serviceIdToUse,
      appointment_date: appointmentDate,
      appointment_time: appointmentTime,
      notes: notes || null,
      status: 'pending',
    });

    const { data, error } = await supabase
      .from('appointments')
      .insert({
        name,
        email,
        phone,
        service_id: serviceIdToUse,
        appointment_date: appointmentDate,
        appointment_time: appointmentTime,
        notes: notes || null,
        status: 'pending',
      })
      .select()
      .single();

    console.log('Insert result - data:', data, 'error:', error);

    if (error) {
      console.error('Supabase error:', JSON.stringify(error, null, 2));
      return NextResponse.json(
        { error: 'Failed to create appointment', details: error.message, code: error.code },
        { status: 500 }
      );
    }

    console.log('SUCCESS - Appointment created:', data);

    return NextResponse.json(
      { success: true, appointment: data },
      { status: 201 }
    );
  } catch (error) {
    console.error('Exception in appointment API:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');

    let query = supabase.from('appointments').select('*');

    if (date) {
      query = query.eq('appointment_date', date);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching appointments:', error);
      return NextResponse.json(
        { error: 'Failed to fetch appointments' },
        { status: 500 }
      );
    }

    return NextResponse.json({ appointments: data });
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}