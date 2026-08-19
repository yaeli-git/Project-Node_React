//דף המציג את כל המוצרים או מוצרים לפי קטגוריה
import React from 'react';
import Header from '../components/Header';
import CategoryNavigation from '../components/CategoryNavigation';
import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import ProductForm from '../components/ProductForm';
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom';

function ProductsPage() {
    const { category } = useParams();
    const [products, setProducts] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));
    const [showForm, setShowForm] = useState(false);
    const filteredProducts = category ? products.filter(p => p.category === category) : products;

    const fetchProducts = async () => {
        const response = await axios.get('http://localhost:5001/api/Product');
        setProducts(response.data);


    };

    useEffect(() => {
        fetchProducts();
    }, []);
    return (
        <div>
            <Header />
            <br />
            <CategoryNavigation />
            <h1>{category}</h1>
            <div className="product-list">
                {filteredProducts.map((p) => (
                    <ProductCard key={p._id} product={p} />
                ))}
            </div>
        </div>
    );
}

export default ProductsPage;