import { GetAllProducts } from "../actions/products"

export default async function ShopProducts (){
    const products = await GetAllProducts()
    return (
           <div className="products flex gap-8 flex-wrap">
              {products.map(product =>(
                    <figure>
                        <figcaption className="bg-gray-300 p-5 shadow w-3xs rounded-2xl flex justify-center text-center">
                           
                            <div className="img">
                               
                                    
                              
                                <img src={product.image || ""} alt="image" />
                                <a href="#" className="text-blue-950">

                                        {product.name} 
                                  
                                </a>
                                <p >
                                 
                                </p>
                                <h2 className="text-2xl text-black"> {product.price} <small>تومن</small> </h2>
                                
                            </div>
                             
                        </figcaption>
                    </figure>
                     ))}
                </div>
    )
}