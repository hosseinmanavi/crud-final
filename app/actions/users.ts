"use server"

import db from "@/lib/db"
import { type } from "os"


    export async function GetAllUser() {
        const response = await db.users.findMany()
        
        return response
    }

export type Tdata = {
    firstName?: string,
    mobile: string,
}



export async function AddNewUser(userdata: Tdata) {
    console.log(userdata);
  const AddUser = await db.users.create({
    data: userdata,
   })
    if(!AddUser) {
        return "خطا در ثبت نام"

        
    }

    return "حساب با موفقیت ساخته شد"
    
}
