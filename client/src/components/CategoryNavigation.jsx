
//קומפוננטה לניווט בין קטגוריות המוצרים

import React from 'react';
import { TabMenu } from 'primereact/tabmenu';
import { useNavigate } from 'react-router-dom';

export default function BasicDemo() {
    const navigate = useNavigate();


    const items = [
        { label: 'מלוחים', command: () => navigate(`/ProductsPage/Savory`) },
        { label: 'מתוקים', command: () => navigate('/ProductsPage/Sweet') },
        { label: 'סלטים, ירקות ופירות', command: () => navigate('/ProductsPage/Salads Vegetables and Fruits') },
        { label: 'קישים ופסטות', command: () => navigate('/ProductsPage/Quiches and Pastas') },
        { label: 'טבעוני', command: () => navigate('/ProductsPage/Vegan') },
        { label: 'מיוחדים וחגים', command: () => navigate('/ProductsPage/Specials & Holidays') },
        { label: 'משקאות', command: () => navigate('/ProductsPage/Drinks') },
        { label: 'כלים לאירוח', command: () => navigate('/ProductsPage/Hosting Tools') }
    ];

    return (
        <div className="cardd">
            <TabMenu model={items} className="my-tabmenu" />
        </div>
    );
}


