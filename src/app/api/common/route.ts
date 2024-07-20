import { NextResponse } from 'next/server'

import db from './db.json'

interface IRequest {
	[key: string]: string
}

export async function GET(req: Request) {
	return new NextResponse(JSON.stringify(db))
}
