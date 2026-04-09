// Products with REAL working image URLs
// Copy and paste these into MongoDB shell

const workingProducts = [
    {
        name: "Laptop Pro 15",
        description: "High-performance laptop with 16GB RAM and 512GB SSD for professionals",
        price: 1299.99,
        category: "Electronics",
        image: "https://picsum.photos/seed/laptop15/300/300.jpg",
        stock: 25
    },
    {
        name: "Wireless Headphones",
        description: "Premium noise-cancelling wireless headphones with 30-hour battery",
        price: 199.99,
        category: "Electronics",
        image: "https://picsum.photos/seed/headphones/300/300.jpg",
        stock: 50
    },
    {
        name: "Smartphone X",
        description: "Latest smartphone with 5G and advanced camera system",
        price: 899.99,
        category: "Electronics",
        image: "https://picsum.photos/seed/smartphone/300/300.jpg",
        stock: 40
    },
    {
        name: "Running Shoes Pro",
        description: "Professional running shoes with advanced cushioning technology",
        price: 129.99,
        category: "Shoes",
        image: "https://picsum.photos/seed/runningshoes/300/300.jpg",
        stock: 60
    },
    {
        name: "Classic Jeans",
        description: "Comfortable denim jeans with modern fit",
        price: 79.99,
        category: "Clothing",
        image: "https://picsum.photos/seed/jeans/300/300.jpg",
        stock: 80
    },
    {
        name: "Cotton T-Shirt",
        description: "Soft 100% cotton t-shirt in various colors",
        price: 24.99,
        category: "Clothing",
        image: "https://picsum.photos/seed/tshirt/300/300.jpg",
        stock: 100
    },
    {
        name: "JavaScript Guide",
        description: "Complete guide to modern JavaScript programming and best practices",
        price: 39.99,
        category: "Books",
        image: "https://picsum.photos/seed/jsbook/300/300.jpg",
        stock: 75
    },
    {
        name: "Design Patterns",
        description: "Elements of Reusable Object-Oriented Software",
        price: 49.99,
        category: "Books",
        image: "https://picsum.photos/seed/designpatterns/300/300.jpg",
        stock: 45
    },
    {
        name: "Bluetooth Speaker",
        description: "Portable waterproof speaker with amazing sound quality",
        price: 59.99,
        category: "Others",
        image: "https://picsum.photos/seed/speaker/300/300.jpg",
        stock: 55
    },
    {
        name: "Smart Watch",
        description: "Fitness tracker with heart rate monitor and GPS",
        price: 299.99,
        category: "Electronics",
        image: "https://picsum.photos/seed/smartwatch/300/300.jpg",
        stock: 35
    }
];

console.log('Products with working images ready!');
console.log('Use: db.products.insertMany(workingProducts)');
