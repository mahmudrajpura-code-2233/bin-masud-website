import { NextResponse } from 'next/server';

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get('Authorization') || '';
    
    const res = await fetch(`http://localhost:5000/api/categories/${params.id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': token
      }
    });
    
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 });
  }
}
