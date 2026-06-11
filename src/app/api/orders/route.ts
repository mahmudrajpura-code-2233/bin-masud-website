import { NextResponse } from 'next/server';

const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/orders`;

export async function GET(request: Request) {
  try {
    const token = request.headers.get('authorization');
    const { searchParams } = new URL(request.url);
    
    // Default to /my-orders to fetch logged-in user's orders
    const endpoint = searchParams.has('admin') ? `${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/admin/orders` : `${API_URL}/my-orders`;
    
    const res = await fetch(`${endpoint}?${searchParams.toString()}`, {
      headers: {
        ...(token ? { 'Authorization': token } : {})
      }
    });
    
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to proxy orders' }, { status: 500 });
  }
}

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
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to proxy order creation' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const token = request.headers.get('authorization');
    const { id, status } = body;
    
    // Proxy to the admin orders update endpoint
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/admin/orders/${id}/status`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': token } : {})
      },
      body: JSON.stringify({ status })
    });
    
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to proxy order update' }, { status: 500 });
  }
}
