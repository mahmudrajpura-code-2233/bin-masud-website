import { NextResponse } from 'next/server';

const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/products`;

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const res = await fetch(`${API_URL}?${searchParams.toString()}`, { cache: 'no-store' });
    const data = await res.json();
    
    // Express backend returns { products, pagination }. The frontend expects an array!
    if (data.products) {
      return NextResponse.json(data.products);
    }
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to proxy products' }, { status: 500 });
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
    return NextResponse.json({ error: 'Failed to proxy product creation' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const token = request.headers.get('authorization');
    const id = body.id;
    
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': token } : {})
      },
      body: JSON.stringify(body)
    });
    
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to proxy product update' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const token = request.headers.get('authorization');
    
    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });

    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: { 
        ...(token ? { 'Authorization': token } : {})
      }
    });
    
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to proxy product deletion' }, { status: 500 });
  }
}
