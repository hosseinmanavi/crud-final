import Image from "next/image";
import Logo from "@/public/logo (1).png"
import Link from "next/link";
import { FaAngleDown } from "react-icons/fa6";
import login from "@/app/login/page";
export default function Header() {
    return (
        <div>
            <div className="bg-gray-300 shadow-2xl fixed top-0 right-0 left-0 z-50">
                <nav>
                    <div className="row">

                        <div className="flex justify-between p-9">

                            <Link href="/admin">
                                admin
                            </Link>

                            <Link href="login" className="text-2xl text-blue-900">
                            ورود/ثبت نام
                            </Link>

                            <input type="text" placeholder="جست و جو کنید ...." className="rounded-2xl border-1  border-gray-600 transition-all w-36 focus:rounded-2xl focus:w-44 h-9  bg-white text-black" />
                            <ul className="flex gap-10">
                                <li className="group"><Link href="#" className="text-blue-950 hover:text-blue-800 transition flex text-2xl group " >  خانه       </Link> <FaAngleDown className="rotate-0 transition group-hover:rotate-180 text-blue-800" /> </li>
                                <li className="group"><Link href="#" className="text-blue-950 hover:text-blue-800 transition flex text-2xl group " >  درباره ما  </Link> <FaAngleDown className="rotate-0 transition group-hover:rotate-180 text-blue-800" /> </li>
                                <li className="group"><Link href="#" className="text-blue-950 hover:text-blue-800 transition flex text-2xl group " >  فروشگاه    </Link> <FaAngleDown className="rotate-0 transition group-hover:rotate-180 text-blue-800" /> </li>
                                <li className="group"><Link href="#" className="text-blue-950 hover:text-blue-800 transition flex text-2xl group " >   صفحات     </Link> <FaAngleDown className="rotate-0 transition group-hover:rotate-180 text-blue-800" /> </li>
                                <li className="group"><Link href="#" className="text-blue-950 hover:text-blue-800 transition flex text-2xl group " >  تماس با ما </Link> <FaAngleDown className="rotate-0 transition group-hover:rotate-180 text-blue-800" /> </li>
                            </ul>
                            <Image src={Logo} width={200} height={200} alt="image" />

                            

                        </div>

                    </div>
                </nav>
            </div>
        </div>
    );

}