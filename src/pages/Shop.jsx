import { useState } from "react";
import { useProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";
import "../styles/shop.css";

function Shop(){
    const { products, loading } = useProducts();
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter((product) =>
        product.name?.toLowerCase().includes(search.toLowerCase()));
    if(loading) {
        return <h2>
            Loading...
        </h2>;
    }
    return(
        <div className="shop-page">
            <aside className="sidebar">
            <input
             type="text"
             placeholder="search"
             value={search}
             onChange={(e) => setSearch(e.target.value)}
             />
            
            <ul>
                <li>Colombia</li>
                <li>Vietnam</li>
                <li>Brazil</li>
            </ul>
            </aside>        

        <div className="products-container">
            {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />

            ))}
        </div>
    </div>
    );
}

export default Shop;