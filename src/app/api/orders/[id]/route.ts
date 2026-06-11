import { NextResponse } from 'next/server';

const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/orders';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = request.headers.get('authorization');
    const { id } = await params;
    
    const res = await fetch(`${API_URL}/${id}`, {
      headers: {
        ...(token ? { 'Authorization': token } : {})
      }
    });
    
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to proxy order' }, { status: 500 });
  }
}
