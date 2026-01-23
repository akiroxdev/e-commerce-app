import User from "../models/user.model.js";

export const addAddress = async (req, res) => {
    try {
        const { label, fullName, streetAddress, city,
             state, zipCode, phoneNumber, isDefault } = req.body;

        const user = req.user;


        if(isDefault) {
            user.addresses.forEach(address => address.isDefault = false);
        }

        user.addresses.push({
            label,
            fullName,
            streetAddress,
            city,
            state,
            zipCode,
            phoneNumber,
            isDefault: isDefault || false
        });

        await user.save();

        res.status(201).json({ message: 'Address added successfully', addresses: user.addresses });

    } catch (error) {
        console.error('Error adding address:', error);
        res.status(500).json({ message: 'Server error while adding address' });
    }
}

export const getAddresses = async (req, res) => {
    try {
        const user = req.user;
        res.status(200).json({ addresses: user.addresses });
    } catch (error) {
        console.error('Error fetching addresses:', error);
        res.status(500).json({ message: 'Server error while fetching addresses' });
    }
}

export const updateAddress = async (req, res) => {
    try {
        const { id } = req.params;
        const { label, fullName, streetAddress, city,
             state, zipCode, phoneNumber, isDefault } = req.body;

        const user = req.user;

        const address = user.addresses.id(id);
        if(!address) {
            return res.status(404).json({ message: 'Address not found' });
        }

        if(isDefault) {
            user.addresses.forEach(addr => addr.isDefault = false);
        }

        address.label = label || address.label;
        address.fullName = fullName || address.fullName;
        address.streetAddress = streetAddress || address.streetAddress;
        address.city = city || address.city;
        address.state = state || address.state;
        address.zipCode = zipCode || address.zipCode;
        address.phoneNumber = phoneNumber ||  address.phoneNumber;
        address.isDefault = isDefault !== undefined ? isDefault : address.isDefault;

        await user.save();

        res.status(200).json({ message: 'Address updated successfully', addresses: user.addresses });
    } catch (error) {
        console.error('Error updating address:', error);
        res.status(500).json({ message: 'Server error while updating address' });
    }
}

export const deleteAddress = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req.user;

        user.addresses.pull(id);

        res.status(200).json({ message: 'Address deleted successfully', addresses: user.addresses });
    } catch (error) {
        console.error('Error deleting address:', error);
        res.status(500).json({ message: 'Server error while deleting address' });
    }
}


export const addToWishlist = async (req, res) => {
    try {
        const { productId } = req.body;
        const user = req.user;
        
        if(user.wishlist.includes(productId)) {
            return res.status(400).json({ message: 'Product already in wishlist' });
        }

        user.wishlist.push(productId);
        await user.save()

        res.status(201).json({ message: 'Product added to wishlist successfully', wishlist: user.wishlist });

    } catch (error) {
        console.error('Error adding product to wishlist:', error);
        res.status(500).json({ message: 'Server error while adding product to wishlist' });
    }
}

export const getWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('wishlist');
        res.status.json({ wishlist: user.wishlist });
    } catch (error) {
        console.error('Error fetching wishlist:', error);
        res.status(500).json({ message: 'Server error while fetching wishlist' });
    }
}

export const removeFromWishlist = async (req, res) => {
    try {
        const { productId } = req.params;
        const user = req.user;
        
        if(!user.wishlist.includes(productId)) {
            return res.status(400).json({ message: 'Product not in wishlist' });
        }

        user.wishlist.pull(productId);
        await user.save()

        res.status(200).json({ message: 'Product removed from wishlist successfully', wishlist: user.wishlist });
    } catch (error) {
        console.error('Error removing product from wishlist:', error);
        res.status(500).json({ message: 'Server error while removing product from wishlist' });
    }
}