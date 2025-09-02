import { GetAllProducts } from "@/app/actions/products";
import Image from "next/image";
import Link from "next/link";
import DeleteBtn from "../DeleteBtn";

export default async function Products() {
    const products = await GetAllProducts();

    console.log(products)
    return (
        <div>
            <br /><br /><br />    <br /><br /><br />    <br /><br /><br />    <br /><br /><br />
            <div  className="bg-amber-200 rounded-2xl align-middle p-1 max-w-[500px] m-auto" >
            <table className="max-w-full m-auto">
                <thead>
                    <tr className="text-black">
                        <th>
                        عکس
                        </th>
                        <th>
                            نام محصول
                        </th>
                        <th>
                    قیمت
                        </th>
                    </tr>
                </thead>
                <tbody >
                    {products.map(product => (

                        <tr key={product.id} className=" border-2 ">
                            <td>
                                <img src={product.image || ""} width={100} height={100} alt="" />
                            </td>
                            <td>
                                <h1 className="text-black">
                                    {product.name}
                                </h1>
                            </td>
                            <td>
                                    <h2 className="text-black">
                                        {product.price} <small>تومن</small>
                                    </h2>
                            </td>
                            <td>
                                <Link href={`/products/edit/${product.id}`}>
                                edit
                                </Link>
                            </td>
                            <td>
                                <DeleteBtn productId={product.id} />
                            </td>
                        </tr>


                    ))}

                </tbody>
            </table>
            <br /><br />
                    <Link href="/products/add" className="bg-green-800 text-white text-2xl text-center  rounded" > add new product</Link>
            </div>
        </div>
    )
}