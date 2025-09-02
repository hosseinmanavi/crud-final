"use server"

import { GetById } from "@/app/actions/products"
import EditForm from "@/app/components/admin/edit"
import ProductsForm from "@/app/components/admin/productsForm"
import { promises } from "dns"
import { notFound } from "next/navigation"

type TParams = {
    params: Promise<{id: string}>
}

export default async function EditPage({ params }: TParams) {

    const paramsId = await params
    const product = await GetById(paramsId.id)

    

    console.log(product)

    return(
        <div>
            <br /><br /><br /><br /><br /><br /><br />
           <EditForm product={product}/>
        </div>
    )
}