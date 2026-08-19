const ShoppingCart = require("../Models/ShoppingCart")

// קבלת כל המוצרים בעגלה
const getAllShoppingCart = async (req, res) => {
    const shoppingCart = await ShoppingCart.find({ user: req.user._id }).populate("productId").lean();
    if (!shoppingCart?.length) {
        return res.status(200).json([])
    }
    console.log("🛒 shoppingCart result:", shoppingCart);
    res.json(shoppingCart)
}


// קבלת מוצר לפי ת.ז
const getShoppingCartById = async (req, res) => {
    const { id } = req.params
    const shoppingCart = await ShoppingCart.findOne({ _id: id, user: req.user._id }).lean()
    if (!shoppingCart) {
        return res.status(400).json({ message: 'ShoppingCart not found' })
    }
    res.json(shoppingCart)
}

// הוספת מוצר חדש לעגלה
const createNewShoppingCart = async (req, res) => {
    const { productId, price, count } = req.body;

    if (!productId || !price || !count) {
        return res.status(400).json({ message: 'productId, price, and count are required' });
    }

    // בדיקה אם המוצר כבר בעגלה
    let existingCartItem = await ShoppingCart.findOne({
        user: req.user._id,
        productId: productId
    });

    if (existingCartItem) {
        // אם כן - רק לעדכן את הכמות
        existingCartItem.count += count;
        await existingCartItem.save();
        return res.status(200).json({ message: 'Cart updated with more quantity' });
    }

    // אם לא - ליצור חדש
    const newCart = await ShoppingCart.create({
        user: req.user._id,
        productId,
        price,
        count
    });

    if (!newCart) {
        return res.status(400).json({ message: 'Failed to create cart item' });
    }

    res.status(201).json({ message: 'New item added to cart' });
}

// עידכון מוצר בעגלה
const updateShoppingCart = async (req, res) => {
    const { _id, user, productId, price, count } = req.body
    if (!_id || !user || !productId || !price) {
        return res.status(400).json({ message: 'fields are required' })
    }
    const shoppingCart = await ShoppingCart.findOne({ _id, user: req.user._id }).exec();
    if (!shoppingCart) {
        return res.status(400).json({ message: 'shoppingCart not found' })
    }
    shoppingCart.user = user
    shoppingCart.productId = productId
    shoppingCart.price = price
    shoppingCart.count = count
    const updatedProduct = await shoppingCart.save()
    res.json(`'${updatedProduct.name}' updated`)
}

// עדכון שדה complete (אם קיים)
const updateShoppingCartComplete = async (req, res) => {
    const { id } = req.params
    const { count } = req.body
    const shoppingCart = await ShoppingCart.findOne({ _id: id, user: req.user._id }).exec();
    if (!shoppingCart) {
        return res.status(400).json({ message: 'shoppingCart not found' })
    }
    shoppingCart.count += count
    if (shoppingCart.count <= 0) {
        await shoppingCart.deleteOne();
        return res.json({ message: 'Item removed from cart (count was 0)' });
    }
    const updatedProduct = await shoppingCart.save()
    res.json(`'${updatedProduct.name}' updated`)
}

// מחיקת מוצר מהעגלה
const deleteShoppingCart = async (req, res) => {
    const { id } = req.params;
    const shoppingCart = await ShoppingCart.findOne({ _id: id, user: req.user._id }).exec();
    if (!shoppingCart) {
        return res.status(400).json({ message: 'shoppingCart not found' })
    }
    const result = await shoppingCart.deleteOne()
    const reply = `shoppingCart '${result.name}' ID ${result._id} deleted`
    res.json(reply)
}


module.exports = {
    getAllShoppingCart,
    getShoppingCartById,
    createNewShoppingCart,
    updateShoppingCart,
    updateShoppingCartComplete,
    deleteShoppingCart
}
