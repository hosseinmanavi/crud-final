import Link from "next/link";
import ShopProducts from "../shop-products/page";


export default function Main() {
    return(
        <div>
            <section className="p-20">
                   
                   
                <h1 className="text-right text-blue-950 text-2xl">
                    محصولات 
                </h1>

                <br /><br /><br /><br /><br /><br />

            <ShopProducts />
            </section>
        </div>
    )
}