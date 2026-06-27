import { NextResponse } from 'next/server';
import { getPortfolioData, savePortfolioData, ContactMessage } from '@/lib/data-service';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const data = await getPortfolioData();
    
    // Create new message object
    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}`,
      name,
      email,
      subject,
      message,
      date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    };

    // Initialize messages array if it doesn't exist
    if (!data.messages) {
      data.messages = [];
    }

    // Prepend new messages so the newest shows up first in the admin inbox
    data.messages.unshift(newMessage);

    const success = await savePortfolioData(data);

    if (success) {
      return NextResponse.json({ success: true, message: 'Message sent successfully' });
    } else {
      return NextResponse.json({ error: 'Failed to record message' }, { status: 500 });
    }
  } catch (error) {
    console.error('API contact submit error:', error);
    return NextResponse.json({ error: 'Failed to process message' }, { status: 500 });
  }
}
