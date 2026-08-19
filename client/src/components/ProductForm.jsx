//טופס ליצירה/עריכת מוצר (לשימוש באזור הניהול)

import { useState } from 'react';
import axios from 'axios';
import { Button } from 'primereact/button';

function ProductForm({ onProductCreated }) {
  const [formData, setFormData] = useState({
    name: '',
    codeProduct: '',
    price: '',
    category: '',
    img: '',
    discreption: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }))
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token')
      const response = await axios.post('http://localhost:5001/api/Product', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      alert(response.data.message);
      onProductCreated()
    } catch (err) {
      console.error(err);
      alert('שגיאה בהוספה')
    }
  };

  return (
    <form className='formAddProduct' onSubmit={handleSubmit}>
      <input className='elementInForm' name="name" placeholder="שם מוצר" onChange={handleChange} />
      <input className='elementInForm' name="codeProduct" placeholder="קוד מוצר" onChange={handleChange} />
      <input className='elementInForm' name="price" placeholder="מחיר" type="number" onChange={handleChange} />
      <select className='elementInForm' name="category" onChange={handleChange}>
        <option value="">בחר קטגוריה</option>
        <option value="Drinks">מלוחים</option>
        <option value="Meat Hospitality Trays">מתוקים</option>
        <option value="Salads Vegetables and Fruits">סלטים, ירקות ופירות</option>
        <option value="Quiches and Pastas">קישים ופסטות</option>
        <option value="Salads Vegetables and Fruits">טבעוני</option>
        <option value="Sweet">מיוחדים וחגים</option>
        <option value="Sweet">משקאות</option>
        <option value="Sweet">כלים לאירוח</option>
      </select>
      <input className='elementInForm' name="img" placeholder="תמונה (URL)" onChange={handleChange} />
      <textarea className='elementInForm' name="discreption" placeholder="תיאור" onChange={handleChange} />
            <Button label="הוסף מוצר" severity="warning" raised />
    </form>
  );
}

export default ProductForm;