import { cookies } from "next/headers";
import Products from "../components/admin/productsForm";
import { notFound } from "next/navigation";


export default async function panel() {
    const cookieValue = (await cookies()).get("token")?.value

    if(cookieValue === undefined) {
        return notFound();
    }
    console.log("saved" + cookieValue)
    return(
        <div>
                <h1>
                    admin
                </h1>
                <Products /> 
        </div>
    )
}