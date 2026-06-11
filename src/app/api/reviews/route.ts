import { NextResponse } from 'next/server';

const API_URL = 'http://localhost:5000/api/reviews';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const token = request.headers.get('authorization');
    
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': token } : {})
      },
      body: JSON.stringify(body)
    });
    
    const data = await res.json();
    if (!res.ok) {
        return NextResponse.json({ error: data.error || 'Failed to submit review' }, { status: res.status });
    }
    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to proxy review creation' }, { status: 500 });
  }
}
