import { useState } from "react";
import { useProducts} from "../context/ProductContext";
import "../styles/card.css";
function ProductCard({ product }) {
    const { updateProduct, deleteProduct } = useProducts();

    const [newPrice, setNewPrice] = useState(
        product.price
    );
    function handleUpdate(){
        updateProduct(product.id, {
            price: Number(newPrice)
        });
    }
    return(
        <div className="card">
            <h2>{product.name}</h2>

            <p>{product.description}</p>

            <p>{product.origin}</p>

            <p>${product.price}</p>

            <input
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                />
            <button onClick={handleUpdate}>
                Update Price
            </button>

            <button
                onClick={() => deleteProduct(product.id)}
                >
                    Delete
                </button>
        </div>
    );
}

export default ProductCard;