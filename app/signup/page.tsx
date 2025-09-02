"use client"

import Link from "next/link"
import { AddNewUser, GetAllUser } from "../actions/users"
import { useState } from "react"

export default function signup() {
    const [firstName, SetFirstName] = useState("")
    const [mobile, SetMobile] = useState("")

    async function Save() {
         const myData = {
         
             firstName,
             mobile,
         }
         const response = await AddNewUser(myData)
         if(!response) {
           alert("خطا در ایجاد حساب")
           return;
         }

         alert("حساب با موفقیت درست شد")
         location.href = "/"

    }

    return (
        <div>
            <br /><br /><br /><br /><br /><br /><br /><br />
            <div className="container bg-gray-600 rounded-2xl m-auto w-80 p-8 space-y-9 flex flex-col justify-center text-center">
                <h1>
                    ثبت نام کنید
                </h1>

                <div className="forms space-y-6">
                    <div>
                        <label htmlFor="name" className="">
                            نام
                        </label>
                        <br />
                        <input type="text" id="name" placeholder="نام خود را وارد کنید" className="rounded bg-amber-50 text-black border-2 border-gray-900 transition focus:bg-gray-400 focus:text-white "
                            onChange={(txt) => SetFirstName(txt.target.value)}
                        />
                    </div>


                    <div>
                        <label htmlFor="mobile">
                            موبایل
                        </label>
                        <br />
                        <input type="text" id="mobile" placeholder="موبایل خود را وارد کنید" className="rounded bg-amber-50 text-black border-2 border-gray-900 transition focus:bg-gray-400 focus:text-white "
                            onChange={(txt) => SetMobile(txt.target.value)}
                        />
                    </div>
                    
                    <button className="bg-green-700 p-2 rounded cursor-pointer" 
                     onClick={Save}
                    >
                        ورود به حساب
                    </button>
                </div>

            </div>
        </div>
    )
}