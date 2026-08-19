//קומפוננטה המציגה כרטיס מוצר בודד (תמונה, שם, מחיר, כפתור "הוסף לעגלה")
import React from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { useState } from "react";
import { InputNumber } from 'primereact/inputnumber';
import axios from "axios"
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { useRef } from 'react';
import { Toast } from 'primereact/toast';

export default function ProductCard({ product }) {

    const dispatch = useDispatch();
    const toast = useRef(null);

    const showSuccess = () => {
        toast.current.show({
            severity: 'success',
            summary: 'נוסף לסל',
            detail: `הוספת ${value} יחידות של ${product.name} לעגלה`,
            life: 3000,
            className: 'my-toast-orange'

        });
    }
    const handleAddToCart = () => {
        if (value > 0) {
            dispatch(addToCart({ productId: product._id, count: value }));
            showSuccess()
        } else {
            alert("בחר כמות גדולה מ-0");
        }
    };

    const user = JSON.parse(localStorage.getItem("user"));
    console.log("user", user);
    console.log("roles", user?.roles);

    const [value, setValue] = useState(1);
    const header = (
        <img alt={product.name} src={product.img} />
    );
    console.log(product.img)
    const footer = (
        <>
            <div className="card sal flex justify-content-start gap-4">
                {(localStorage.getItem("token") ?
                    <>
                        <Button className="my-input1" label="🛒" onClick={handleAddToCart} />
                        <InputNumber value={value} onValueChange={(e) => setValue(e.value)} min={0} showButtons buttonLayout="horizontal" style={{ width: '1rem', backgroundColor: '#e0f7fj', color: 'red' }}
                            className="my-input" decrementButtonClassName="p-button-secondary" incrementButtonClassName="p-button-secondary" incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" />

                    </> : <></>
                )}
            </div>
        </>


    );

    return (
        <div className="card flex justify-content-center">
            <Toast ref={toast} />
            <Card title={product.name} subTitle={`מחיר: ₪${product.price}`} footer={footer} header={header} className="md:w-25rem">
                <p className="m-0">
                    {product.discreption}
                </p>
            </Card>
        </div>
    )
}

