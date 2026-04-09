// 10 More Diverse Products for ShopHub
// Copy and paste these into MongoDB shell

const moreProducts = [
    {
        name: "iPad Air",
        description: "10.9-inch iPad Air with M1 chip and stunning display",
        price: 599.99,
        category: "Electronics",
        image: "https://picsum.photos/seed/ipadair/300/300.jpg",
        stock: 30
    },
    {
        name: "Mechanical Keyboard",
        description: "RGB backlit mechanical gaming keyboard with blue switches",
        price: 89.99,
        category: "Electronics",
        image: "https://picsum.photos/seed/keyboard/300/300.jpg",
        stock: 45
    },
    {
        name: "Winter Jacket",
        description: "Warm waterproof winter jacket with hood and pockets",
        price: 149.99,
        category: "Clothing",
        image: "https://picsum.photos/seed/jacket/300/300.jpg",
        stock: 25
    },
    {
        name: "Formal Dress Shirt",
        description: "Premium cotton dress shirt perfect for office wear",
        price: 59.99,
        category: "Clothing",
        image: "https://picsum.photos/seed/dressshirt/300/300.jpg",
        stock: 60
    },
    {
        name: "Basketball Shoes",
        description: "High-top basketball shoes with ankle support",
        price: 139.99,
        category: "Shoes",
        image: "https://picsum.photos/seed/basketball/300/300.jpg",
        stock: 35
    },
    {
        name: "Hiking Boots",
        description: "Waterproof hiking boots with excellent grip",
        price: 119.99,
        category: "Shoes",
        image: "https://picsum.photos/seed/hikingboots/300/300.jpg",
        stock: 40
    },
    {
        name: "Python Cookbook",
        description: "Recipes for mastering Python 3 programming",
        price: 44.99,
        category: "Books",
        image: "https://picsum.photos/seed/pythonbook/300/300.jpg",
        stock: 55
    },
    {
        name: "Digital Marketing Guide",
        description: "Complete guide to online marketing strategies",
        price: 34.99,
        category: "Books",
        image: "https://picsum.photos/seed/marketing/300/300.jpg",
        stock: 70
    },
    {
        name: "Yoga Mat",
        description: "Non-slip exercise yoga mat with carrying strap",
        price: 29.99,
        category: "Others",
        image: "https://picsum.photos/seed/yogamat/300/300.jpg",
        stock: 80
    },
    {
        name: "Coffee Maker",
        description: "Automatic drip coffee maker with thermal carafe",
        price: 79.99,
        category: "Others",
        image: "https://picsum.photos/seed/coffeemaker/300/300.jpg",
        stock: 50
    }
];

// Additional bonus products for even more variety
const bonusProducts = [
    {
        name: "Gaming Mouse",
        description: "High-precision gaming mouse with customizable RGB",
        price: 49.99,
        category: "Electronics",
        image: "https://picsum.photos/seed/gamingmouse/300/300.jpg",
        stock: 65
    },
    {
        name: "Wireless Earbuds",
        description: "True wireless earbuds with charging case",
        price: 129.99,
        category: "Electronics",
        image: "https://picsum.photos/seed/earbuds/300/300.jpg",
        stock: 90
    },
    {
        name: "Denim Jacket",
        description: "Classic blue denim jacket with vintage wash",
        price: 89.99,
        category: "Clothing",
        image: "https://picsum.photos/seed/denimjacket/300/300.jpg",
        stock: 45
    },
    {
        name: "Sports Shorts",
        description: "Athletic performance shorts with moisture-wicking fabric",
        price: 34.99,
        category: "Clothing",
        image: "https://picsum.photos/seed/sportshorts/300/300.jpg",
        stock: 75
    },
    {
        name: "Casual Sneakers",
        description: "Comfortable everyday sneakers with modern style",
        price: 69.99,
        category: "Shoes",
        image: "https://picsum.photos/seed/sneakers/300/300.jpg",
        stock: 85
    },
    {
        name: "Formal Shoes",
        description: "Classic leather dress shoes for business meetings",
        price: 159.99,
        category: "Shoes",
        image: "https://picsum.photos/seed/formalshoes/300/300.jpg",
        stock: 30
    },
    {
        name: "Fiction Novel Collection",
        description: "Bestselling fiction novels bundle pack",
        price: 39.99,
        category: "Books",
        image: "https://picsum.photos/seed/fiction/300/300.jpg",
        stock: 40
    },
    {
        name: "Cookbook Master",
        description: "International recipes from professional chefs",
        price: 29.99,
        category: "Books",
        image: "https://picsum.photos/seed/cookbook/300/300.jpg",
        stock: 60
    },
    {
        name: "Desk Lamp",
        description: "LED desk lamp with adjustable brightness",
        price: 39.99,
        category: "Others",
        image: "https://picsum.photos/seed/desklamp/300/300.jpg",
        stock: 55
    },
    {
        name: "Backpack",
        description: "Durable backpack with laptop compartment",
        price: 54.99,
        category: "Others",
        image: "https://picsum.photos/seed/backpack/300/300.jpg",
        stock: 70
    }
];

console.log('20 More Products Ready to Add!');
console.log('Main 10 Products: db.products.insertMany(moreProducts)');
console.log('Bonus 10 Products: db.products.insertMany(bonusProducts)');
console.log('All 20 Products: db.products.insertMany([...moreProducts, ...bonusProducts])');
