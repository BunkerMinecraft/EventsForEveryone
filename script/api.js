import { supabase } from './supabaseClient.js';

// All events
// retrieves all events from database
export async function getEvents() {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('date', { ascending: true });

  if (error) {
    console.error('Error fetching events:', error);
    return [];
  }

  return data;
}


// Event booking
// creates new record in bookings table
export async function bookEvent(userId, eventId) {
  const { data, error } = await supabase.
    from('bookings')
    .insert([{ user_id: userId, event_id: eventId }]);

  if (error) {
    console.error('Error booking event:', error);
    return null;
  }

  return data;
}
