"use client"


import Link from "next/link";
import { useState } from "react";
import { LoginAction } from "../actions/login";
import { CreateCookie } from "../actions/cookies";

export default function LoginForm() {

    const [firstName, SetFirstName] = useState("")
    const [mobile, SetMobile] = useState("")


   async function HandleLogin() {

     const response = await LoginAction(mobile, firstName)

        if(!response) {
            alert("خطایی رخ داد بعدا تلاش کنید")
            return;

        }

        if(!response.succes || !response.code) {
            alert(response.message)
            return;

        }

        
        if(!response.code) {
            alert(response.message)
            return;
        }
       
        await CreateCookie(response.code)
        
         alert("خوش آمدید")
         location.href = "/admin"
    }
    return (
        <div>
            <div className="container bg-gray-600 rounded-2xl m-auto w-80 p-8 space-y-9 flex flex-col justify-center text-center">
                <h1>
                    خوش آمدید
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
                    <div className="text-blue-900">
                        <Link href="/signup" className="text-white">
                            حساب ندارید؟ثبت نام کنید
                        </Link>
                    </div>
                    <button className="bg-green-700 p-2 rounded" onClick={HandleLogin}>
                        ورود به حساب
                    </button>
                </div>

            </div>
        </div>
    )
}