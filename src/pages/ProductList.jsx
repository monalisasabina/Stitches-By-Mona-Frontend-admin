import { useEffect, useState } from "react"

function ProductList(){

    // states
    const [products, setProducts] = useState([]);
    const [errors, setErrors] = useState("");
    

    // Fetching Data
    useEffect(() =>{

        const getProducts = async () => {

            try{

                const token = localStorage.getItem("access-token")
                // console.log(token)

                const response = await fetch (
                    `${import.meta.env.VITE_STITCHES_API_URL}/products`,
                    {
                        method: "GET",
                        headers: {
                            "Authorization": `Bearer ${token}`
                        },
                    }
                );

                const data = await response.json();
                // console.log(data)
                setProducts(data)
                
            
                if (!response.ok){
                    setErrors("Failed to fetch products", data.error)
                } else {
                    setErrors("")
                }

                
            }catch(error){
                setErrors(error.message)
            }
        }

        getProducts();
    }, []);


    // Check Stocks Function
    function checkStock(product){

     
        if (!product.is_available){
             
            return "Out of stock";

        }else if (product.stock <=5) {

            return "Almost out of stock";

        }else {

            return "Available";
        }

        
    };
        

    return(
        <div className="product_list_cont">

            <h1 className="prod_title">Product List Page</h1>

            {/* ERROR MESSAGE */}
            {errors && <p>{errors}</p>}

            {/* PRODUCT CARDS */}
            {products.map((product) =>(
                <div
                    key={product.id} 
                    className="prod">

                        <h3>{product.name}</h3>
                        <img src={product.image_url}/>
                        <p><span>ID.NO:</span> {product.id} </p>
                        <p><span>Category:</span> {product.category}</p>
                        <p><span>Description: </span>{product.description}</p>
                        <p><span>Added on:</span> {product.created_at}</p>


                        <p> <span>Number of stock:</span> {product.stock}</p>
                        <p> Stock Status: {checkStock(product)}</p>


                </div>
            ))}
            
        


        </div>
    )
}

export default ProductList;