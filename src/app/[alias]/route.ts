import { NextRequest, NextResponse } from 'next/server';
import { getUrl, setUrl } from '../lib/db';

export async function GET(request: NextRequest, { params }: { params: Promise<{ alias: string }> }) {
  const { alias } = await params;
  
  const url = getUrl(alias);
  
  if (url) {
    return NextResponse.redirect(url);
  }

  return NextResponse.redirect(request.nextUrl.origin);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, alias } = body;

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    try {
      new URL(url);
    } catch {
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
    }

    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let shortAlias = alias || '';
    
    if (!shortAlias) {
      for (let i = 0; i < 6; i++) {
        shortAlias += chars.charAt(Math.floor(Math.random() * chars.length));
      }
    }

    const success = setUrl(shortAlias, url);
    if (!success) {
      return NextResponse.json({ error: 'Alias already in use' }, { status: 400 });
    }

    return NextResponse.json({ 
      shortUrl: `${request.nextUrl.origin}/${shortAlias}`,
      alias: shortAlias 
    });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
