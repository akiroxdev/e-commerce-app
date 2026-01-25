import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

export async function getCart(req, res) {
    try {
        let cart = await Cart.findOne({ clerkId: req.user.clerkId })
                                .populate("items.product");

        if(!cart) {
            const user = req.user;
            cart = await Cart.create({ 
                userId: user._id,
                clerkId: user.clerkId,
                items: [],
             });
        }

        res.status(200).json({ cart });
    } catch (error) {
        console.error('Error fetching cart:', error);
        res.status(500).json({ message: 'Server error while fetching cart' });
    }
}

export async function addToCart(req, res) {
    try {
        const { productId, quantity = 1 } = req.body;

        const product = await Product.findById(productId);

        if(!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        if(product.stock < quantity) {
            return res.status(400).json({ message: 'Product out of stock' });
        }

        let cart = await Cart.findOne({ clerkId: req.user.clerkId });

        if(!cart) {
            cart = await Cart.create({ 
                userId: req.user._id,
                clerkId: req.user.clerkId,
                items: [],
             });
        }

        const existingItem = cart.items.find(item => item.product._id.toString() === productId);
        if(existingItem) {
            const newQuantity = existingItem.quantity + quantity;

            if(newQuantity > product.stock) {
                return res.status(400).json({ message: 'Product out of stock' });
            }

            existingItem.quantity = newQuantity;
        }else {
            cart.items.push({
                product: productId,
                quantity
            })
        }

        await cart.save();

        res.status(200).json({ message: 'Product added to cart successfully', cart });

    } catch (error) {
        console.error('Error adding product to cart:', error);
        res.status(500).json({ message: 'Server error while adding product to cart' });
    }
}




export async function updateCart(req, res) {
    try {
        const { productId } = req.params;
        const { quantity } = req.body;

        if (quantity < 1) {
            return res.status(400).json({ message: 'Quantity must be at least 1' });
        }

        const cart = await Cart.findOne({ clerkId: req.user.clerkId });

        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        const itemIndex = cart.items.findIndex(item => item.product._id.toString() === productId);

        if (itemIndex === -1) {
            return res.status(404).json({ message: 'Product not found in cart' });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        if (quantity > product.stock) {
            return res.status(400).json({ message: 'Product out of stock' });
        }

        cart.items[itemIndex].quantity = quantity;

        await cart.save();

        res.status(200).json({ message: 'Cart updated successfully', cart });
    } catch (error) {
        console.error('Error updating cart:', error);
        res.status(500).json({ message: 'Server error while updating cart' });
    }
}


export async function removeFromCart(req, res) {
    try {
        const { productId } = req.params;

        const cart = await Cart.findOne({ clerkId: req.user.clerkId });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        cart.items = cart.items.filter(item => item.product.toString() !== productId);

        await cart.save();

        res.status(200).json({ message: 'Product removed from cart successfully', cart });
    } catch (error) {
        console.error('Error removing product from cart:', error);
        res.status(500).json({ message: 'Server error while removing product from cart' });
    }
}


export async function clearCart(req, res) {
    try {
    const cart = await Cart.findOne({ clerkId: req.user.clerkId });
    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({ message: "Cart cleared", cart });
  } catch (error) {
    console.error("Error in clearCart controller:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}