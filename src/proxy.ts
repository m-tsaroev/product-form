import { NextRequest, NextResponse } from 'next/server'

export async function proxy(request: NextRequest) {
	const isRootPage = request.nextUrl.pathname === '/'

	if (isRootPage) {
		return NextResponse.redirect(new URL('/nomenclature', request.url))
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)']
}
