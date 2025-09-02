'use server'

import { cookies } from "next/headers"

export async function CreateCookie(code:string) {
    const CookieStore = await cookies()
    CookieStore.set({
        name: 'token',
        value: code
    })


}