USE ecommerce_auth_db;

-- Insert Mobile Phones and Accessories into products
INSERT INTO products (product_id, category_id, product_name, description, price, stock, rating) VALUES
(7, 7, 'Apple iPhone 16 Pro Max', 'Apple A18 Pro Bionic processor, 6.9-inch Super Retina XDR OLED display with ProMotion 120Hz, Grade 5 Aerospace Titanium chassis, 48MP Fusion Triple Camera with 5x Optical Periscope Zoom, 256GB Storage, 8GB RAM, All-day 33h Battery, iOS 18 with Apple Intelligence.', 1199.00, 35, 4.9),
(8, 7, 'Apple iPhone 16', 'Apple A18 Chip, 6.1-inch Super Retina XDR display, Camera Control button, 48MP 2-in-1 Fusion Camera, 128GB Storage, Dynamic Island, Aluminum casing with color-infused back glass, iOS 18.', 799.00, 50, 4.7),
(9, 8, 'Samsung Galaxy S25 Ultra 5G', 'Qualcomm Snapdragon 8 Elite Mobile Platform, 6.8-inch QHD+ Dynamic AMOLED 2X 120Hz, Embedded S-Pen stylus, 200MP Quad Camera with 100x Space Zoom, 512GB Storage, 16GB RAM, 5000mAh Battery with 45W Fast Charging, Galaxy AI with Live Translate.', 1299.00, 40, 4.9),
(10, 8, 'Samsung Galaxy Z Fold 6', '7.6-inch Dynamic AMOLED 2X foldable inner screen with 120Hz, 6.3-inch cover screen, Snapdragon 8 Gen 3, Armor Aluminum frame, 12GB RAM, 256GB Storage, Dual 50MP Cameras, IP48 water resistance.', 1799.00, 22, 4.8),
(11, 9, 'Google Pixel 9 Pro XL', 'Google Tensor G4 Chip with Titan M2 security, Gemini Nano On-Device AI, 6.8-inch Super Actua OLED 120Hz, 50MP Pro Triple Camera with 30x Super Res Zoom, 16GB RAM, 256GB Storage, 5060mAh battery, 7 years of Android OS updates.', 1099.00, 30, 4.8),
(12, 9, 'Google Pixel 8a', 'Google Tensor G3 Chip, 6.1-inch Actua OLED 120Hz, 64MP Dual Camera with Magic Editor & Audio Magic Eraser, 8GB RAM, 128GB Storage, 4492mAh battery, IP67 water resistant.', 499.00, 55, 4.6),
(13, 10, 'OnePlus 13 5G Flagship', 'Snapdragon 8 Elite Processor, 6.82-inch 2K 120Hz ProXDR Oriental Screen, 50MP Hasselblad Triple Camera system, 6000mAh Silicon-Carbon Glacier Battery, 100W SuperVOOC & 50W AIRVOOC Wireless, 16GB RAM, 512GB Storage.', 899.00, 45, 4.9),
(14, 10, 'OnePlus 12R', 'Snapdragon 8 Gen 2 Processor, 6.78-inch 1.5K 120Hz LTPO4 AMOLED display, 5500mAh Dual-cell battery, 100W SUPERVOOC charging, 16GB LPDDR5X RAM, 256GB UFS 3.1, Cryo-velocity cooling system.', 499.00, 60, 4.7),
(15, 11, 'Xiaomi 15 Pro Leica Edition', 'Snapdragon 8 Elite Processor, 6.73-inch 2K OLED Micro-Quad Curved display 120Hz, Leica Summilux Triple 50MP Cameras, 6100mAh Jinshajiang Battery with 90W HyperCharge, 16GB RAM, 512GB Storage, Xiaomi HyperOS 2.', 849.00, 38, 4.8),
(16, 11, 'Nothing Phone (2)', 'Iconic Glyph Interface with customized LED light glyphs, Qualcomm Snapdragon 8+ Gen 1, 6.7-inch flexible LTPO OLED 120Hz, 50MP Sony IMX890 Dual Camera with OIS, 12GB RAM, 256GB Storage, Nothing OS 2.5.', 599.00, 40, 4.7),
(17, 12, 'Apple MagSafe 25W Fast Charger', 'Fast wireless charging pad for iPhone 16 & iPhone 15 series, seamlessly snaps to magnets with 25W peak delivery, woven 2m cable, Qi2 wireless charging standard certified.', 39.00, 85, 4.8),
(18, 12, 'Anker 65W GaN Dual-Port Fast Charger', 'Ultra-compact GaNPrime technology, dual USB-C ports with ActiveShield 2.0 temperature monitoring, charges smartphones up to 3x faster than standard wall plugs, foldable prongs.', 34.99, 110, 4.9)
ON DUPLICATE KEY UPDATE 
    product_name = VALUES(product_name),
    description = VALUES(description),
    price = VALUES(price),
    stock = VALUES(stock),
    rating = VALUES(rating);

-- Insert high resolution phone images
INSERT INTO product_images (image_id, product_id, image_url, is_primary) VALUES
(7, 7, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80', 1),
(8, 8, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80', 1),
(9, 9, 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80', 1),
(10, 10, 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80', 1),
(11, 11, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80', 1),
(12, 12, 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80', 1),
(13, 13, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80', 1),
(14, 14, 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=800&q=80', 1),
(15, 15, 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=800&q=80', 1),
(16, 16, 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80', 1),
(17, 17, 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&q=80', 1),
(18, 18, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80', 1)
ON DUPLICATE KEY UPDATE 
    image_url = VALUES(image_url),
    is_primary = VALUES(is_primary);
