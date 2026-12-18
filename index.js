/*const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose
  .connect('mongodb://127.0.0.1:27017/expense_tracker')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

const expenseSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, trim: true },
  category: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
});

const Expense = mongoose.model('Expense', expenseSchema);

app.get('/api/expenses', async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/expenses', async (req, res) => {
  try {
    const cleanId = String(req.body.id).trim();
    const existing = await Expense.findOne({ id: cleanId });
    if (existing) {
      return res.status(400).json({ message: 'Expense ID already exists' });
    }
    const newExpense = new Expense({
      id: cleanId,
      category: req.body.category,
      name: req.body.name,
      price: Number(req.body.price),
    });
    const savedExpense = await newExpense.save();
    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
app.put('/api/expenses/:id', async (req, res) => {
  try {
    const cleanId = String(req.params.id).trim();
    const updatedExpense = await Expense.findOneAndUpdate(
      { id: cleanId },
      {
        category: req.body.category,
        name: req.body.name,
        price: Number(req.body.price),
      },
      { returnDocument: 'after' }
    );
    if (!updatedExpense) {
      return res.status(404).json({ message: 'Expense not found' });
    }
    res.json(updatedExpense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


app.delete('/api/expenses/:id', async (req, res) => {
  try {
    const cleanId = String(req.params.id).trim();
    const deleted = await Expense.findOneAndDelete({ id: cleanId });
    if (!deleted) {
      return res.status(404).json({ message: 'Expense not found' });
    }
    res.json({ id: cleanId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
*/























const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// An empty origin list blocks the React app, so allow the local dev addresses
app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:5173'] }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('MongoDB Connected');

        const count = await Product.countDocuments();

        // Top up the store to 10 products using samples that are not already saved
        if (count < 10) {
            const sampleProducts = [
                {
                    name: 'Wireless Headphones',
                    description: 'High quality wireless headphones with clear sound.',
                    price: 1499,
                    category: 'Electronics',
                    stock: 20,
                    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
                },
                {
                    name: 'Smart Watch',
                    description: 'Smart watch with fitness and health tracking features.',
                    price: 2499,
                    category: 'Electronics',
                    stock: 15,
                    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'
                },
                {
                    name: 'Running Shoes',
                    description: 'Comfortable shoes for daily walking and running.',
                    price: 1999,
                    category: 'Fashion',
                    stock: 25,
                    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'
                },
                {
                    name: 'Travel Backpack',
                    description: 'Spacious backpack for college and travel.',
                    price: 999,
                    category: 'Accessories',
                    stock: 18,
                    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600'
                },
                {
                    name: 'Sunglasses',
                    description: 'Stylish sunglasses for everyday use.',
                    price: 799,
                    category: 'Fashion',
                    stock: 30,
                    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600'
                },
                {
                    name: 'Coffee Mug',
                    description: 'Premium ceramic coffee mug.',
                    price: 299,
                    category: 'Home',
                    stock: 40,
                    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600'
                },
                {
                    name: 'Bluetooth Speaker',
                    description: 'Portable speaker with deep bass and long battery life.',
                    price: 1299,
                    category: 'Electronics',
                    stock: 22,
                    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600'
                },
                {
                    name: 'Mechanical Keyboard',
                    description: 'Responsive keyboard for work and gaming.',
                    price: 2199,
                    category: 'Electronics',
                    stock: 12,
                    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600'
                },
                {
                    name: 'Water Bottle',
                    description: 'Reusable insulated bottle for hot and cold drinks.',
                    price: 499,
                    category: 'Home',
                    stock: 35,
                    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600'
                },
                {
                    name: 'Desk Lamp',
                    description: 'Modern lamp for study and office desks.',
                    price: 899,
                    category: 'Home',
                    stock: 16,
                    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600'
                }
            ];

            const savedNames = await Product.distinct('name');
            const missing = sampleProducts
                .filter((item) => !savedNames.includes(item.name))
                .slice(0, 10 - count);

            await Product.insertMany(missing);
            console.log(`${missing.length} sample products added`);
        }

        app.listen(process.env.PORT || 5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch((err) => {
        console.log('MongoDB Error:', err.message);
    });


// PRODUCT MODEL

const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    category: String,
    stock: Number,
    image: String
});

const Product = mongoose.model('Product', productSchema);


// ORDER MODEL

const orderSchema = new mongoose.Schema({
    orderId: {
        type: String,
        unique: true
    },
    customerName: String,
    phone: String,
    address: String,
    product: {
        productId: String,
        name: String,
        price: Number,
        quantity: Number,
        image: String
    },
    totalAmount: Number,
    status: {
        type: String,
        enum: [
            'Order Placed',
            'Confirmed',
            'Shipped',
            'Out for Delivery',
            'Delivered',
            'Cancelled'
        ],
        default: 'Order Placed'
    },
    orderDate: {
        type: Date,
        default: Date.now
    }
});

const Order = mongoose.model('Order', orderSchema);


// HOME

app.get('/', (req, res) => {
    res.send('Mini E-commerce API is running');
});


// GET ALL PRODUCTS

app.get('/products', async (req, res) => {
    try {
        const products = await Product.find().sort({ _id: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: 'Unable to get products' });
    }
});


// ADD PRODUCT

app.post('/products', async (req, res) => {
    try {
        const { name, description, price, category, stock, image } = req.body;

        if (!name || !description || !category || price == null || stock == null) {
            return res.status(400).json({ message: 'Please fill all product fields' });
        }

        const product = await Product.create({
            name,
            description,
            price,
            category,
            stock,
            image
        });

        res.status(201).json(product);
    } catch (err) {
        res.status(500).json({ message: 'Unable to add product' });
    }
});


// EDIT PRODUCT

app.put('/products/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json(product);
    } catch (err) {
        res.status(500).json({ message: 'Unable to update product' });
    }
});


// DELETE PRODUCT

app.delete('/products/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Unable to delete product' });
    }
});


// PLACE ORDER

app.post('/orders', async (req, res) => {
    try {
        const { customerName, phone, address, productId, quantity } = req.body;

        if (!customerName || !phone || !address || !productId || !quantity) {
            return res.status(400).json({ message: 'Please fill all order details' });
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            return res.status(400).json({ message: 'Enter a valid 10-digit phone number' });
        }

        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
            return res.status(400).json({ message: 'Enter a valid quantity' });
        }

        const selectedProduct = await Product.findById(productId);

        if (!selectedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }

        if (selectedProduct.stock < Number(quantity)) {
            return res.status(400).json({ message: 'Not enough stock available' });
        }

        selectedProduct.stock -= Number(quantity);
        await selectedProduct.save();

        const newOrder = await Order.create({
            orderId: 'ORD' + Date.now(),
            customerName,
            phone,
            address,
            product: {
                productId: selectedProduct._id.toString(),
                name: selectedProduct.name,
                price: selectedProduct.price,
                quantity: Number(quantity),
                image: selectedProduct.image
            },
            totalAmount: selectedProduct.price * Number(quantity),
            status: 'Order Placed'
        });

        res.status(201).json({
            message: 'Order placed successfully',
            orderId: newOrder.orderId
        });

    } catch (err) {
        res.status(500).json({ message: 'Unable to place order' });
    }
});


// GET ALL ORDERS FOR ADMIN

app.get('/orders', async (req, res) => {
    try {
        const orders = await Order.find().sort({ orderDate: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: 'Unable to get orders' });
    }
});


// TRACK ORDER

app.get('/orders/:orderId', async (req, res) => {
    try {
        const order = await Order.findOne({
            orderId: req.params.orderId
        });

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (err) {
        res.status(500).json({ message: 'Unable to track order' });
    }
});


// UPDATE ORDER STATUS FROM ADMIN

app.put('/orders/:id/status', async (req, res) => {
    try {
        const allowedStatuses = [
            'Order Placed',
            'Confirmed',
            'Shipped',
            'Out for Delivery',
            'Delivered',
            'Cancelled'
        ];

        if (!allowedStatuses.includes(req.body.status)) {
            return res.status(400).json({ message: 'Invalid order status' });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (err) {
        res.status(500).json({ message: 'Unable to update order status' });
    }
});