import { NextRequest, NextResponse } from 'next/server'

const API_BASE = process.env.SERVER_URL
const TOKEN = process.env.TOKEN

// Добавляем CORS-заголовки к каждому ответу
function addCorsHeaders(response: NextResponse) {
	response.headers.set('Access-Control-Allow-Origin', '*') // или ваш домен
	response.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
	response.headers.set('Access-Control-Allow-Headers', 'Content-Type')
	return response
}

export async function GET(req: NextRequest) {
	const path = req.nextUrl.pathname.replace('/api/v1/', '')
	const searchParams = req.nextUrl.searchParams
	searchParams.set('token', TOKEN!)

	const url = `${API_BASE}/api/v1/${path}?${searchParams.toString()}`

	try {
		const response = await fetch(url, {
			method: 'GET',
			headers: { 'Content-Type': 'application/json' }
		})
		const data = await response.json()
		return addCorsHeaders(NextResponse.json(data, { status: response.status }))
	} catch {
		return addCorsHeaders(
			NextResponse.json({ error: 'Proxy error' }, { status: 500 })
		)
	}
}

export async function POST(req: NextRequest) {
	const path = req.nextUrl.pathname.replace('/api/v1/', '')
	const searchParams = req.nextUrl.searchParams
	searchParams.set('token', TOKEN!)

	const body = await req.json()

	const url = `${API_BASE}/api/v1/${path}?${searchParams.toString()}`

	try {
		const response = await fetch(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body)
		})
		const data = await response.json()
		return addCorsHeaders(NextResponse.json(data, { status: response.status }))
	} catch {
		return addCorsHeaders(
			NextResponse.json({ error: 'Proxy error' }, { status: 500 })
		)
	}
}

export async function DELETE(req: NextRequest) {
	const path = req.nextUrl.pathname.replace('/api/v1/', '')
	const searchParams = req.nextUrl.searchParams
	searchParams.set('token', TOKEN!)

	const body = await req.json()

	const url = `${API_BASE}/api/v1/${path}?${searchParams.toString()}`

	try {
		const response = await fetch(url, {
			method: 'DELETE',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body)
		})
		const data = await response.json()
		return addCorsHeaders(NextResponse.json(data, { status: response.status }))
	} catch {
		return addCorsHeaders(
			NextResponse.json({ error: 'Proxy error' }, { status: 500 })
		)
	}
}

export async function OPTIONS() {
	return addCorsHeaders(new NextResponse(null, { status: 204 }))
}
