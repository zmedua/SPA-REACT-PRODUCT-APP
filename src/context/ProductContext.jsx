import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const ProductContext = createContext();

export function ProductProvider({ children}) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:3001/coffee")
        .then((res) => res.json())
        .then((data) => {
            setProducts(data);
            setLoading(false);
        })
        .catch((error) => { console.error(error);
        setLoading(false);
    });
}, []);

    function addProduct(newProduct) {
        fetch("http://localhost:3001/coffee",{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProduct)
        })
            .then((res) => res.json())
            .then((data) => {
            setProducts([...products, data]);
        });
    }
    
    function updateProduct(id, updatedValues) {
        fetch(`http://localhost:3001/coffee/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedValues)
        })
        .then((res) => res.json())
        .then((updatedProduct) => {
            const updatedList = products.map((product) =>
                product.id === id ? updatedProduct : product);
            
            setProducts(updatedList);
        });
    }
    function deleteProduct(id){
        fetch(`http://localhost:3001/coffee/${id}`,{
            method: "DELETE"
        }).then(() => {
            const filteredProducts = products.filter(
                (product) => product.id !== id
            );

            setProducts(filteredProducts);
        });
    }
    return(
        <ProductContext.Provider
        value={{
            products,
            loading,
            addProduct,
            updateProduct,
            deleteProduct
        }}
        >
            {children}
        </ProductContext.Provider>
    );
}
export function useProducts() {
    return useContext(ProductContext);
}