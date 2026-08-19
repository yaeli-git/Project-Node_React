const mongoose = require('mongoose')
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    codeProduct: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        enum: ['Drinks',"Vegan", "Quiches and Pastas", "Savory", "Salads Vegetables and Fruits", "Sweet","Hosting Tools","Specials & Holidays"],
        required: true,
    },
    img: {
        type: String,
    },
    discreption: {
        type: String,
    },
}, {
    timestamps: true
})
module.exports = mongoose.model('Product', productSchema)