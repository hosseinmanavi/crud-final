"use client"

import { AddNewProduct } from "@/app/actions/products"
import { useState } from "react"


export default function AddProductPage() {

    const [name, SetName] = useState("")
    const [image, SetImage] = useState("")
    const [price, SetPrice] = useState("")

    async function Save() {
        const myData = {
            name,
            image,
            price: Number(price),
        }
        const Create = await AddNewProduct(myData)

        if(!Create) {
            alert("خطا در ایجاد محصول")
            return;
        }
        alert("محصول با موفقیت اضافه شد")
        location.href = "/admin"
        
    }
    return (
        <div>
            <br /><br /><br /><br /><br />
            <br /><br /><br /><br /><br />
            <div className="bg-gray-200 shadow-2xl rounded-2xl p-3 space-y-6 flex justify-center m-auto text-center flex-col text-black">
                <h1 className="text-2xl ">
                    Add Product
                </h1>

                <div>
                    <label htmlFor="image"> عکس </label>
                    <br />
                    <input type="text" id="image" className="text-black bg-white rounded"
                        onChange={(txt) => SetImage(txt.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="name"> نام محصول </label>
                    <br />
                    <input type="text" id="name" className="text-black bg-white rounded"
                        onChange={(txt) => SetName(txt.target.value)}
                    />
                </div>


                <div>
                    <label htmlFor="price"> قیمت </label>
                    <br />
                    <input type="number" id="price" className="text-black bg-white rounded"
                        onChange={(txt) => SetPrice(txt.target.value)}
                    />
                </div>



                <button className="bg-green-500 text-white rounded cursor-pointer" onClick={Save}>
                    Add
                </button>


            </div>
        </div>
    )
}