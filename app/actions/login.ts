"use server"

import db from "@/lib/db"
import { onCreateJWT } from "./jwt"

export async function LoginAction(mobile: string, firstName: string) {

    const findUser = await db.users.findUnique({
        where: {
            mobile
        }
    })
    if (!findUser) {
        return {
            success: false,
            message: " شماره یا نام کاربری اشتباه است "
        }


    }

    if (mobile !== findUser.mobile) {
        return {
            succes: false,
            message: " شماره یا نام کاربری اشتباه است "
        }
    }

    const jwt = await onCreateJWT({
        firstName: findUser.firstName,
        mobile: findUser.mobile,
    })

    return {
        succes: true,
        code: jwt,
    }
}