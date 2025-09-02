import Image from "next/image";
import AllProducts from "./all-products/page";
import Main from "./home/page";

export default function Home() {
  return (
   <div>
    <AllProducts />
    <Main />
  
   </div>
  );
}
