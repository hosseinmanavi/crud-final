"use client"


import { FaRegTrashCan } from "react-icons/fa6";
import { DeleteProductById } from "../actions/products";

type TPops = {
    productId: string
}
export default function DeleteBtn({productId}: TPops) {

    async function handleDelete() {
        const response = await DeleteProductById(productId)
        if(!response) {
            alert("خطا در حذف محصول")
            return;
        }

        alert("محصول با موفقیت حذف شد")
        location.reload()

    }

    return(
        <button className="cursor-pointer ml-3.5" onClick={handleDelete}>
            <FaRegTrashCan />
        </button>
    )
}