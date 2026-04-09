// Sample Products for ShopHub E-commerce
// Copy and paste these into MongoDB shell or Compass

const sampleProducts = [
    {
        name: "MacBook Pro 14\"",
        description: "Apple MacBook Pro with M2 Pro chip, 16GB RAM, 512GB SSD",
        price: 1999.99,
        category: "Electronics",
        image: "https://via.placeholder.com/300x300?text=MacBook+Pro",
        stock: 15
    },
    {
        name: "iPhone 15 Pro",
        description: "Latest iPhone with titanium design and advanced camera system",
        price: 999.99,
        category: "Electronics",
        image: "https://via.placeholder.com/300x300?text=iPhone+15+Pro",
        stock: 25
    },
    {
        name: "Sony WH-1000XM5",
        description: "Industry leading noise canceling headphones with 30-hour battery life",
        price: 399.99,
        category: "Electronics",
        image: "https://via.placeholder.com/300x300?text=Sony+Headphones",
        stock: 30
    },
    {
        name: "Nike Air Max 90",
        description: "Classic running shoes with visible Air cushioning",
        price: 120.00,
        category: "Shoes",
        image: "https://via.placeholder.com/300x300?text=Nike+Air+Max",
        stock: 50
    },
    {
        name: "Adidas Ultraboost 22",
        description: "Responsive running shoes with Boost midsole",
        price: 180.00,
        category: "Shoes",
        image: "https://via.placeholder.com/300x300?text=Ultraboost+22",
        stock: 35
    },
    {
        name: "Levi's 501 Jeans",
        description: "Original straight-fit jeans in classic blue",
        price: 79.99,
        category: "Clothing",
        image: "https://via.placeholder.com/300x300?text=Levi's+501",
        stock: 60
    },
    {
        name: "Nike Dri-FIT T-Shirt",
        description: "Moisture-wicking athletic t-shirt",
        price: 29.99,
        category: "Clothing",
        image: "https://via.placeholder.com/300x300?text=Nike+T-Shirt",
        stock: 80
    },
    {
        name: "Clean Code",
        description: "A Handbook of Agile Software Craftsmanship by Robert C. Martin",
        price: 45.99,
        category: "Books",
        image: "https://via.placeholder.com/300x300?text=Clean+Code",
        stock: 40
    },
    {
        name: "The Pragmatic Programmer",
        description: "Your journey to mastery by David Thomas and Andrew Hunt",
        price: 42.99,
        category: "Books",
        image: "https://via.placeholder.com/300x300?text=Pragmatic+Programmer",
        stock: 35
    },
    {
        name: "Bluetooth Speaker",
        description: "Portable waterproof speaker with 12-hour battery life",
        price: 59.99,
        category: "Others",
        image: "https://via.placeholder.com/300x300?text=Bluetooth+Speaker",
        stock: 45
    }
];

// To use in MongoDB shell:
// 1. Open mongo shell
// 2. use ecommerce
// 3. db.products.insertMany(sampleProducts)

console.log('Sample products ready to insert!');
console.log('Copy the array above and use: db.products.insertMany(sampleProducts)');
