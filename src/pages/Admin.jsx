import { useState, useRef, useEffect, useId } from "react";
import { useProducts} from "../context/ProductContext";
import "../styles/admin.css"

function Admin(){
    const { addProduct } = useProducts();

    const nameInputRef = useRef();
    const nameId = useId();
    const descriptionId = useId();
    const originId = useId();
    const priceId =useId();

    useEffect(() => {
        nameInputRef.current.focus();
    }, []);

    const [formData, setFormData] = useState({
      name: "",
      description:"",
      origin: "",
      price: ""  
    });

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e){
        e.preventDefault();
    
        addProduct({
            ...formData,
            price: Number(formData.price)
        });

        setFormData({
            name: "",
            description: "",
            origin: "",
            price: ""
        });
        }
    return (
        <div className="admin-page">
        <form onSubmit={handleSubmit} className="admin-form">
            <label htmlFor={nameId}>Coffee Name</label>
            <input
                ref={nameInputRef}
                id={nameId}
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                />
            <label htmlFor={descriptionId}>
                Description
            </label>
            <input
                id={descriptionId}
                type={"text"}
                name="description"
                value={formData.description}
                onChange={handleChange}
                />
            <label htmlFor={originId}>Origin</label>
            <input
                id={originId}
                type="text"
                name="origin"
                value={formData.origin}
                onChange={handleChange}
                />
            
            <label htmlFor={priceId}>Price</label>
            <input
                id={priceId}
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                />
            <button type="submit">Submit</button>
        </form>
        </div>
    );
}

export default Admin;