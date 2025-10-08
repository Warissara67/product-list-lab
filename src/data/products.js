// src/data/products.js
export const categories = [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'electronics', name: 'อิเล็กทรอนิกส์' },
    { id: 'clothing', name: 'เสื้อผ้า' },
    { id: 'books', name: 'หนังสือ' }
];

export const products = [
    {
        id: 1,
        name: 'iPhone 15 Pro',
        category: 'electronics',
        price: 45900,
        originalPrice: 49900,
        discount: 8, // %
        image: 'https://placehold.co/300x300/007bff/ffffff?text=iPhone+15',
        description: 'สมาร์ทโฟนล่าสุดจาก Apple',
        inStock: true,
        rating: 4.8
    },
    {
        id: 2,
        name: 'เสื้อยืดผ้าฝ้าย',
        category: 'clothing',
        price: 299,
        originalPrice: 399,
        discount: 25,
        image: 'https://placehold.co/300x300/ffc107/000000?text=T-Shirt',
        description: 'เสื้อยืดผ้าฝ้าย 100% นุ่มสบาย',
        inStock: true,
        rating: 4.2
    },
    {
        id: 3,
        name: 'หนังสือ React.js Guide',
        category: 'books',
        price: 650,
        originalPrice: 650,
        discount: 0,
        image: 'https://placehold.co/300x300/17a2b8/ffffff?text=React+Book',
        description: 'คู่มือเรียนรู้ React.js ฉบับสมบูรณ์',
        inStock: false,
        rating: 4.7
    },
    // สินค้าใหม่
    {
    id: 4,
    name: 'iPad Pro M4',
    category: 'electronics',
    price: 35900,
    originalPrice: 38900,
    discount: 8,
    image: 'https://placehold.co/300x300/0d6efd/ffffff?text=iPad+Pro+M4',
    description: 'แท็บเล็ตทรงพลัง หน้าจอ Liquid Retina XDR',
    inStock: true,
    rating: 4.8
},
{
    id: 5,
    name: 'เสื้อเชิ้ตลินิน',
    category: 'clothing',
    price: 950,
    originalPrice: 1200,
    discount: 21,
    image: 'https://placehold.co/300x300/adb5bd/000000?text=Linen+Shirt',
    description: 'เสื้อเชิ้ตผ้าลินิน ใส่สบาย ระบายอากาศดี',
    inStock: true,
    rating: 4.7
},
{
    id: 6,
    name: 'หนังสือ ReactJS for Beginners',
    category: 'books',
    price: 720,
    originalPrice: 900,
    discount: 20,
    image: 'https://placehold.co/300x300/20c997/ffffff?text=React+Book',
    description: 'พื้นฐานการพัฒนาเว็บด้วย ReactJS อย่างเข้าใจง่าย',
    inStock: true,
    rating: 4.9
}
];