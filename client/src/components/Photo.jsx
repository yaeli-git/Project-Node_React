
import React, { useState, useEffect } from 'react';
import { Galleria } from 'primereact/galleria';
import { Checkbox } from 'primereact/checkbox';
import { RadioButton } from 'primereact/radiobutton';
import { PhotoService } from '../photo/ImportPhoto';

export default function PositionDemo() {
    const [images, setImages] = useState(null);
    const [inside, setInside] = useState(true);
    const [position, setPosition] = useState('bottom');
    const positionOptions = [];
    
    useEffect(() => {
        PhotoService.getImages().then((data) => setImages(data));
    }, []);

    const itemTemplate = (item) => {
        return <img src={item.itemImageSrc} alt={item.alt} style={{ width: '100%', display: 'block' }} />;
    };

    return (
        <div className="card">
            <div className="flex flex-wrap gap-3 mb-5">
                {positionOptions.map((option) => {
                    const { label, value } = option;

                    return (
                        <div className="flex align-items-center" key={label}>
                            <RadioButton value={value} onChange={(e) => setPosition(e.value)} checked={position === value} />
                            <label htmlFor={label} className="ml-2">{label}</label>
                        </div>
                    );
                })}
            </div>
            <div className="flex align-items-center mb-5">
            </div>
            <Galleria value={images} style={{ maxWidth: '100%' }} showThumbnails={false} showIndicators 
                    showIndicatorsOnItem={inside} indicatorsPosition={position} item={itemTemplate}   autoPlay circular transitionInterval={4000}/>
        </div>
    )
}
        