import { useEffect, useState } from "react";

function useProducts() {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/coffee")
        .then((res) => res.json())
        .then((data) => setProducts(data));

    }, []);
    return { products, setProducts };
}

export default useProducts;