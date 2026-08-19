// //קומפוננטת כותרת עליונה עם לוגו, ניווט וקישורים לעגלת קניות/התחברות
import React from 'react';
import { Toolbar } from 'primereact/toolbar';
import { Avatar } from 'primereact/avatar';
import NewLogoLight from '../photo/NewLogoLight.png';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import { useNavigate } from 'react-router-dom'
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import { Sidebar } from 'primereact/sidebar';
import { Button } from 'primereact/button';
import { useState } from "react"
import axios from 'axios';
import { DataView } from 'primereact/dataview';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import { classNames } from 'primereact/utils';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart } from '../redux/cartSlice';
import { addToCart } from '../redux/cartSlice';
import { useEffect } from 'react';
import { getLoggedInUser } from './authUtils';
import { useRef } from 'react';
import { ContextMenu } from 'primereact/contextmenu';
import { Image } from 'primereact/image';

export default function Header() {
    const token = localStorage.getItem('token');


    const [userName, setUserName] = useState('');

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5001/api/Auth/login', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setUserName(response.data.name)
            } catch (error) {
                console.error('שגיאה בקבלת פרטי המשתמש:', error);
            }
        };


        fetchUser();
    }, []);
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();
    const cm = useRef(null);
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
        dispatch(fetchCart());
    }, [dispatch]);

    const onRightClick = (event, id) => {
        setSelectedId(id);
        cm.current.show(event);
    };
    const handleCartOpen = async () => {
        await dispatch(fetchCart());
        setVisible(true);
    };
    const navigate1 = useNavigate();
    const handleLoginClick = () => {
        navigate1('/RegisterPage')
    }
    const navigate2 = useNavigate();
    const handleHomeClick = () => {
        navigate2('/HomePage')
    }
    const [visible, setVisible] = useState(false)

    const navigate = useNavigate()
    const user = getLoggedInUser()

    const handleLogout = () => {
        localStorage.removeItem("token")
        navigate("/LoginPage")
        window.location.reload()
    };

    const createCart = async (product) => {
        await axios.post(`http://localhost:5001/api/ShoppingCart/${product.productId}`, { quantity: product.quantity }, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
    }
    const startContent = (
        <img src={NewLogoLight} alt="My Store Logo" style={{ height: '55px' }} />
    );
    const itemTemplate = (p, index) => {
        if (p.productId != null) {
            return (
                <>
                    <div className="col-12" key={p._id}>
                        <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                            {p.productId ? (
                                <Image
                                    className="..."                                    
                                    src={p.productId.img}
                                    alt={p.productId.name}
                                />
                                
                            ) : (
                                <div>🔴 מוצר לא קיים</div>
                            )}
                            <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                                <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                                    <div className="text-2xl font-bold text-900">{p.productId.name}</div>
                                    <div className="flex align-items-center gap-3">
                                        <span className="flex align-items-center gap-2">
                                            <i className="pi pi-tag"></i>
                                            <span className="font-semibold">{p.productId.category}</span>
                                        </span>
                                    </div>
                                </div>


                                <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                                    <span className="text-lg font-semibold"  >{p.count}</span>

                                    <span className="text-2xl font-semibold">${p.productId.price}</span>


                                </div>
                            </div>

                        </div>

                        <div className='plus_minus'>
                            <Button icon="pi pi-minus" onClick={() => dispatch(addToCart({ productId: p.productId, count: -1 }))} />

                            <Button icon="pi pi-plus" onClick={() => dispatch(addToCart({ productId: p.productId, count: 1 }))} />
                        </div>
                    </div>
                </>
            )
        }
        else {
            return (
                <div>
                    <h1>azal mamlai</h1>

                </div>
            )
        }

    };


    const listTemplate = (items) => {
        if (!items || items.length === 0) return null;

        let list = items.map((product, index) => {
            console.log("index" + index);
            return itemTemplate(product, index);
        });

        return <div className="grid grid-nogutter">{list}</div>;
    };

    const centerContent = (
        <div className="flex flex-wrap align-items-center gap-3">
            <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-3rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200" onClick={handleHomeClick}>
                <i className="pi pi-home text-2xl"></i>
            </button>

            <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-3rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200" onClick={handleLoginClick}>
                <i className="pi pi-user text-2xl"></i>
            </button>

            <div className="card flex justify-content-center ">
                <Sidebar visible={visible} onHide={() => setVisible(false)} className="w-full md:w-20rem lg:w-30rem">
                    <h2>🛒 סל קניות</h2>
                    <div className="card flex md:justify-content-center">
                        <ul className="m-0 p-0 list-none  flex flex-column gap-2 w-full md:w-30rem">
                            {cart.map((p, idx) => (
                                <li
                                    key={idx}
                                    className="p-2 hover:surface-hover border-round border-1 border-transparent transition-all transition-duration-200"
                                >
                                    <div className="flex flex-wrap p-2 align-items-center gap-3">
                                        {p.productId && p.productId.img ? (
                                            <img
                                                className="w-4rem shadow-2 flex-shrink-0 border-round"
                                                src={p.productId.img}
                                                alt={p.productId?.name}
                                            />
                                        ) : (
                                            <div className="w-4rem h-4rem flex justify-content-center align-items-center border-round bg-gray-200 text-gray-600">
                                                אין תמונה
                                            </div>
                                        )}
                                        <div className="flex-1 flex flex-column gap-1">
                                            <span className="font-bold">{p.productId?.name}</span>
                                            <div className="flex align-items-center gap-2 text-sm text-500">
                                                <i className="pi pi-tag"></i>
                                                <span>{p.productId?.category}</span>
                                            </div>
                                            <span className="text-lg font-bold text-900">₪{p.productId?.price}</span>
                                        </div>
                                        <div className="flex align-items-center gap-2 ml-auto">
                                            <Button
                                                icon="pi pi-cart-minus"
                                                rounded
                                                size="small"
                                                onClick={() => dispatch(addToCart({ productId: p.productId, count: -1 }))}
                                            />
                                            <span>{p.count}</span>
                                            <Button
                                                icon="pi pi-cart-plus"
                                                rounded
                                                size="small"
                                                onClick={() => dispatch(addToCart({ productId: p.productId, count: 1 }))}
                                            />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Sidebar>
                <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-3rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200" onClick={async () => {
                    setVisible(true)
                }}>
                    <i className="pi pi-shopping-cart text-2xl"></i>
                </button>
            </div>


        </div >
    );

    const endContent = (
        <React.Fragment>
            <div className="flex align-items-center gap-2">
                <div>
                    {user ? (
                        <div>
                            <span>{user.name || user.username}</span>
                            <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-3rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200" onClick={handleLogout}>
                                <i className="pi pi-sign-out text-2xl"></i>
                            </button>

                        </div>
                    ) : (
                        <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-3rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200" onClick={() => navigate("/LoginPage")}>
                            <i className="pi pi-sign-in text-2xl"></i>
                        </button>
                    )}
                </div>
            </div>
        </React.Fragment>
    );
    return (
        <div className="card">
            <Toolbar start={startContent} center={centerContent} end={endContent} className="bg-gray-900 shadow-2" style={{ borderRadius: '3rem', backgroundImage: 'linear-gradient(to right, var(--bluegray-500), var(--bluegray-800))' }} />
        </div>
    );
}