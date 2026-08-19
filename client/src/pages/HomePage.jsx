//דף הבית של החנות
import ProductsPage from './ProductsPage';
import React from 'react';
import Header from '../components/Header';
import Photo from '../components/Photo';
import x1 from "../photo/FoodPictures/Savory/eyal-31-2-300x300.jpg";
import x2 from "../photo/FoodPictures/Sweet/eyal-4s-300x300.jpg";
import x3 from "../photo/FoodPictures/Salads Vegetables and Fruits/eyal-62s-1-300x300.jpg";
import x4 from "../photo/FoodPictures/Quiches and Pastas/eyal-73-1-300x300.jpg";
import x5 from "../photo/FoodPictures/Vegan/eyal-60-1-600x600.jpg";
import x6 from "../photo/FoodPictures/Specials & Holidays/fruits-600x600 (1).jpg";
import x7 from "../photo/FoodPictures/Drinks/eyal-4-300x300.jpg";
import x8 from "../photo/FoodPictures/Hosting Tool/eyal-101s-1-600x600.jpg";
import p1 from "../photo/FoodPictures/icon/5icons_1-150x150.png";
import p2 from "../photo/FoodPictures/icon/5icons_2-150x150.png";
import p3 from "../photo/FoodPictures/icon/5icons_3-150x150.png";
import p4 from "../photo/FoodPictures/icon/5icons_4-150x150.png";
import p5 from "../photo/FoodPictures/icon/5icons_5-150x150.png";
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'
import { Button } from 'primereact/button';

function AdminDashboardPage() {
    const user = JSON.parse(localStorage.getItem("user"));

    const navigate = useNavigate()
    const handleClick = (category) => {
        navigate(`/ProductsPage/${encodeURIComponent(category)}`);
    }
    const navigate2 = useNavigate()
    const handleClick2 = (category) => {
        navigate2(`/AdminDashboardPage`);
    }


    return (
        <div className='AllHomePage'>
            <Header />
            <h1></h1>

            {user?.roles?.includes("Admin") && (
                <>
                    <div className='buttonOfMemshakNiul'>
                        <Button label="כניסה לממשק מנהל" severity="warning" raised onClick={handleClick2} />
                    </div>
                </>
            )}
            <Photo />
            <div className='texttt'>כשהאוכל טוב, כל השאר בונוס! מתכננים אירוע בקרוב? הכירו את ׳צבעים בצלחת׳, מגשי אירוח וקייטרינג חלבי כשר ואיכותי למגוון אירועים. השילוב בין אהבה למטבח, יצירתיות ומקצוענות, מאפשר לנו ליצור עבורכם קונספט ייחודי שלא רק נראה טוב, אלא גם טעים להפליא. אנו מזמינים אתכם להתרשם ממגוון מגשי האירוח שאנו מציעים באתר ולפנות אלינו בכל שאלה.</div>
            <div className='categories' >
                <div onClick={() => handleClick("Savory")} className='category category1'>
                    <img className='imgCategory' src={x1}></img>
                    <footer style={{ color: '#4b4741' }} >מלוחים</footer>
                </div>
                <div onClick={() => handleClick("Sweet")} className='category category2'  >
                    <img className='imgCategory' src={x2}></img>
                    <footer style={{ color: '#4b4741' }}>מתוקים</footer>
                </div>
                <div onClick={() => handleClick("Salads Vegetables and Fruits")} className='category category3' >
                    <img className='imgCategory' src={x3}></img>
                    <footer style={{ color: '#4b4741' }}>סלטים, ירקות ופירות</footer>
                </div>
                <div onClick={() => handleClick("Quiches and Pastas")} className='category category4' >
                    <img className='imgCategory' src={x4}></img>
                    <footer style={{ color: '#4b4741' }}>קישים ופסטות</footer>
                </div>
                <div onClick={() => handleClick("Vegan")} className='category category5' >
                    <img className='imgCategory' src={x5}></img>
                    <footer style={{ color: '#4b4741' }}>טבעוני</footer>
                </div>
                <div onClick={() => handleClick("Specials & Holidays")} className='category category6' >
                    <img className='imgCategory' src={x6}></img>
                    <footer style={{ color: '#4b4741' }}>מיוחדים וחגים</footer>
                </div>
                <div onClick={() => handleClick("Drinks")} className='category category7' >
                    <img className='imgCategory' src={x7}></img>
                    <footer style={{ color: '#4b4741' }}>משקאות</footer>
                </div>
                <div onClick={() => handleClick("Hosting Tools")} className='category category8' >
                    <img className='imgCategory' src={x8}></img>
                    <footer style={{ color: '#4b4741' }}>כלים לאירוח</footer>
                </div>
            </div>
            <br />
            <div className='hamlatzot'>
                <div>מתכננים אירוע? תנו לנו לעשות לכם את העבודה!
                    <br />
                    <br />
                    מגוון פתרונות קלים, נוחים וטעימים במיוחד לחווית אירוח מושלמת במשרד או בבית. לארח זה הרבה יותר פשוט ממה שחשבתם… רק בוחרים תפריט החלומות – אנחנו נגשים אותם. מלוחים, מתוקים, בריאים או מושחתים, עם צבעים בצלחת  תיהנו מחוויה חדשה של טעמים.
                    נפגש בשמחות.
                </div>
                <br />
                <div className='IconsAllHome'>
                    <div className='IconsHome'>
                        <img className='sizeIcon' src={p5}></img>
                        <div className='footerIcon'>טרי, מגוון
                            <br />
                            ואיכותי
                        </div>
                    </div>
                    <div className='IconsHome'>
                        <img className='sizeIcon' src={p4}></img>
                        <div className='footerIcon'>פתרונות קלים
                            <br />
                            לאירועים מוצלחים
                        </div>
                    </div>
                    <div className='IconsHome'>
                        <img className='sizeIcon' src={p3}></img>
                        <div className='footerIcon'>תמורה מלאה
                            <br />
                            במחיר משתלם
                        </div>
                    </div>
                    <div className='IconsHome'>
                        <img className='sizeIcon' src={p2}></img>
                        <div className='footerIcon'>שירות אישי,
                            <br />
                            אמין ואדיב
                        </div>
                    </div>
                    <div className='IconsHome'>
                        <img className='sizeIcon' src={p1}></img>
                        <div className='footerIcon'>משלוחים בכל הארץ
                            <br />
                            בשעה שנוחה לכם
                        </div>
                    </div>
                </div>
            </div>
            <br /><br />
            <div className='text-about-events'>
                אם אירוע ממשמש ובא, יתכן שאתם שואלים את עצמכם “מה נגיש הפעם?” זו התלבטות מאוד נפוצה. איך אפשר באמת
                <br /> להפתיע עם אוכל מיוחד, מנות ייחודיות שוות ושונות? הפעם נראה כי לא צריך לטרוח לחמם וגם לא צריך להגיש מחדש
                <br />שאריות שנמצאות במקרר. גם לא צריך לחפש כלי הגשה יפים וממש לא צריך להשקיע מאמץ במחשבה איך לעצב כל מנה
                <br /> ומנה. אנחנו מציעים קייטרינג מיוחד, יוצא מן הכלל. הוא יגיע אליכם למקום שבו אתם רוצים לערוך את סעודת האירוע
                <br />המוצלחת שלכם</div>
            <br /><br />
            <div id='phone'>מרכז הזמנות |
                058-5763000</div>
        </div>
    );
}
export default AdminDashboardPage;
