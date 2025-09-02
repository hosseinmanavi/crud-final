"use server"

import db from "@/lib/db"


export async function GetAllProducts() {
    const products = await db.products.findMany()

    return products
}

   export type Tdata = {
         id?: string;
         name: string;
        price: number;
        image: string | null;
        
}
    

export async function AddNewProduct(productdata: Tdata) {
    const add = await db.products.create({
            data: productdata,
    })

    if(!add) {
        return "خطا در ایجاد محصول"

        
    }

    return "محصول اضافه شد"
    
}

export async function GetById(productId: string) {
    const product = await db.products.findUnique({
        where: {id: productId}
        
    })

    return product
}


export async function UpdateProduct(data: Tdata, productId: string ) {
    const update = await db.products.update({
        where : {id: productId },
        data: data,
    })

    if(!update) {
        return "خطا در ویرایش"
    }
    return "محصول با موفقیت ویرایش شد"
}


export async function DeleteProductById(productId: string) {
    const deleteprocess = await db.products.delete({
        where: {id: productId}
    })

    if(!deleteprocess) {
        return" خطا در حذف محصول "
    }

    return " محصول با موفقیت حذف شد "
}
