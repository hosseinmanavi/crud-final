import Image from "next/image";
import Animal from "@/public/breadcrumb_img.png"
import { GetAllProducts } from "../actions/products";
import shape1 from "@/public/breadcrumb_shape02.png"
import shape2 from "@/public/breadcrumb_shape01.png"
export default async function AllProducts() {
    
    return(
        <div className="p-9 px-0 pb-0 pr-0 pl-0 mt-24 bg-gray-100 relative">
            <div className="container">
                <div className="flex justify-between items-center gap-44">
                    <div className="flex">
                    <Image src={shape1} height={170} width={170} alt="shape" className=""/>
                    <Image src={Animal} width={170} height={170} alt="image" className="" />
                    </div>

                    <div className="absolute right-9 top-7">
                    <Image src={shape2} height={100} width={170} alt="image" />
                    <h2 className="text-sky-800 text-4xl mt-10">
                        همه محصولات
                    </h2>
                    </div>
                </div>
            </div>
        </div>
    )
}