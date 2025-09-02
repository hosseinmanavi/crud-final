"use client"

import { GetById, Tdata, UpdateProduct } from "@/app/actions/products"
import { useState } from "react"


type Tprops = {
    product?: Tdata | null
}

export default function EditForm({ product }: Tprops) {




   

    console.log(product)

    const [name, SetName] = useState(product?.name)
    const [price, SetPrice] = useState(product?.price)
    const [image, SetImage] = useState(product?.image)


   

   async function Save() {
        const Data = {
            name: name || "",
            price: price || 0,
            image: image || "",
        }

        const respone = await UpdateProduct(Data , product?.id!)

        if(!respone) {
            alert("خطا در ویرایش")
            return;
        }
        alert("محصول با موفقیت ویرایش شد")
        location.href = "/admin"

    }

    return (
        <div>
            <br /><br /><br />   <br />
            <form className="bg-gray-500 flex flex-col p-3 rounded-2xl justify-center max-w-[400px] m-auto text-center">
                <div>
                    <label htmlFor="image" >عکس</label>
                    <br />
                    <input type="text" id="image" className="text-black bg-white border-2 border-black rounded"
                        onChange={(txt) => SetImage(txt.target.value)}
                        value={image || ""}
                    />
                </div>
                <div>
                    <label htmlFor="name">نام محصول</label>
                    <br />
                    <input type="text" id="name" className="text-black bg-white border-2 border-black rounded"
                     onChange={(txt) => SetName(txt.target.value)}
                     value={name}
                    />
                </div>
                <div>
                    <label htmlFor="price"> قیمت </label>
                    <br />
                    <input type="number" className="text-black bg-white border-2 border-black rounded"
                     onChange={(txt) => SetPrice(Number(txt.target.value))}
                     value={price}
                    />
                </div>
                <br />

                <button className="text-2xl bg-green-500 text-white rounded-2xl cursor-pointer"
                    onClick={Save}
                >
                    Save
                </button>
            </form>
        </div>
    )

}