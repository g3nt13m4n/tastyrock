import { NextResponse } from 'next/server';
import db from './products.json';

interface IRequest {
  [key: string]: string;
}

export async function GET(req: Request) {
  console.log(req);
  return new NextResponse(JSON.stringify(db));
}
