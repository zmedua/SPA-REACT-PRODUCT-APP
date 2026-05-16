import { useState } from "react";
import { useProducts } from "../context/ProductContext";

function EditProduct({ product }){
    const { updateProduct } = useProducts();

    const [newPrice, setNewPrice] = useState(product.price);

function handleSubmit(e) {
    e.preventDefault();

    updateProduct(product.id, {
        price: Number(newPrice)
    });

}
return(
    <form onSubmit={handleSubmit}>
        <input
            type="number"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            />
        <button type="submit">
            Update Price
        </button>
    </form>
);
}



export default EditProduct;