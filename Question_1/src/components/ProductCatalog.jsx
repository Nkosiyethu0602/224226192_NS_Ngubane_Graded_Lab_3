import React, { useState, useEffect } from "react"

function ProductCataLog() {
    const[products, setProducts] =useState([]);
    const[searchQuery, setSearchQuery] =useState("");
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState(null);

    useEffect(() =>{
        const fetchProducts = async () =>{
            try{
                setLoading(true)
                const response = await fetch("https://fakestoreapi.com/products");
                if (!response.ok) throw new Error("Failed to fetch products");
                const data = await response.json();
                setProducts(data)
            }catch(err){
                setError(err.message)
            }finally{
                setLoading(false)
            }

        };

        fetchProducts();
    },[]);


    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) return <h3>Loading...</h3>
    if (loading) return <h3>Error:{error}</h3>

    return(
        <div className="Catalog-container">
            <h1>Product Catalogue</h1>

            <input 
                type="text"
                placeholder='Search products here...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-box"
            />

            {filteredProducts.length ===0 ? (
                <p className="no-results">No results</p>
            ):(
             <div className="product-list">
                {filteredProducts.map((product) => (
                    <div key={product.id} className="product-card">
                        <img src={product.image} alt={product.title} className="product-image" />
                        <h3>{product.title}</h3>
                        <p className="price">${product.price.toFixed(2)}</p>
                        <p className="category">{product.category}</p>
                    </div>
                ))}
             </div>
            )}
        </div>
    )

}

export default ProductCataLog