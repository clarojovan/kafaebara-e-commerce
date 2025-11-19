import { useEffect, useState } from "react";
import API from "../api";
import ProductCard from "../components/ProductCard";
import "./Product.css";
import logo from '../assets/kafaebara.png';     
import ProductSection from "../components/ProductsSection";

export default function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            const { data } = await API.get("/products");
            setProducts(data);
        };
        fetchProducts();
    }, []);

    return (
        <div className="products">
            <img src={logo} alt="Kafaebara Logo" className="kafaebara-logo-home mt-3 mb-1" style={{maxWidth: '50px'}}/>
            <h3 className="mb-1 text-center" style={{fontFamily: "unbounded, san serif"}}>Explore Our Delicious Menu</h3>
            <div className="container px-10 py-2" id="custom-cards">
            <p className="text-center">Discover a variety of delightful beverages and treats crafted to perfection. From refreshing milkteas to rich iced coffees and delectable pastries, our menu has something for everyone. Indulge in your favorites or try something new today!</p>
            </div>
            <div className="row">
                {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                ))}
            </div> 
            <ProductSection />
        
        </div>
        
    );
}
