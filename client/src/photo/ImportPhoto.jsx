import eyal1 from '../photo/FoodPictures/Hover/1.png';
import eyal2 from '../photo/FoodPictures/Hover/תמונה2.png';
import eyal3 from '../photo/FoodPictures/Hover/תמונה3.png';
import eyal4 from '../photo/FoodPictures/Hover/תמונה4.png';
import eyal5 from '../photo/FoodPictures/Hover/תמונה5.png';
import eyal6 from '../photo/FoodPictures/Hover/תמונה6.png';
export const PhotoService = {
    getImages: () => {
        return Promise.resolve([
            {
                itemImageSrc: eyal1,
                thumbnailImageSrc: eyal1,
                alt: 'Image 1',
                title: 'Title 1'
            },
            {
                itemImageSrc: eyal2,
                thumbnailImageSrc: eyal2,
                alt: 'Image 2',
                title: 'Title 2'
            },
            {
                itemImageSrc: eyal3,
                thumbnailImageSrc: eyal3,
                alt: 'Image 3',
                title: 'Title 3'
            },
            {
                itemImageSrc: eyal4,
                thumbnailImageSrc: eyal4,
                alt: 'Image 4',
                title: 'Title 4'
            },
            {
                itemImageSrc: eyal5,
                thumbnailImageSrc: eyal5,
                alt: 'Image 5',
                title: 'Title 5'
            },
            {
                itemImageSrc: eyal6,
                thumbnailImageSrc: eyal6,
                alt: 'Image 6',
                title: 'Title 6'
            }
        ]);
    }
};
