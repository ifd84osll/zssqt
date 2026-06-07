import {NextResponse} from 'next/server'

export const config = {
    // matcher: '/',
    matcher: '/(.*)',
    // runtime: "experimental-edge",
}

import FDIndex from './src/FDIndex.js';

// import {TOTP} from './src/totp/totp'; // deno的totp库

export default async function middleware(request, env) {
    // return NextResponse.json({ message: 'hello world!' })

    // (env as any).TOTP = TOTP;
    return FDIndex.fetch(request, env);
}
