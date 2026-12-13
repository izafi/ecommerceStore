const express = require("express");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();


const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/subcategories', require('./routes/subCategoryRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});