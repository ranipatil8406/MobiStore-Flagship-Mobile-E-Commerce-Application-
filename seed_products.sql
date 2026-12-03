USE ecommerce_auth_db;

CREATE TABLE IF NOT EXISTS product (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image_url VARCHAR(500),
    stock_quantity INT DEFAULT 50,
    rating DECIMAL(2, 1) DEFAULT 4.5,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO product (id, name, description, price, category, image_url, stock_quantity, rating) VALUES
(1, 'Ultra Wireless Noise-Cancelling Headphones', 'Premium high-fidelity audio with active noise cancellation and 40-hour battery life.', 199.99, 'Audio & Tech', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e', 45, 4.8),
(2, 'Pro Series Mechanical Keyboard (RGB)', 'Custom linear switches, hot-swappable PCB, and per-key RGB backlighting.', 129.50, 'Peripherals', 'https://images.unsplash.com/photo-1587829741301-dc798b83add3', 30, 4.9),
(3, 'Titanium Smartwatch Pro 44mm', 'Sapphire crystal display, ECG monitoring, heart-rate tracking, and 7-day battery.', 249.00, 'Wearables', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30', 60, 4.7),
(4, 'Ergonomic Minimalist Travel Backpack', 'Water-resistant ballistic nylon with dedicated 16-inch laptop compartment.', 89.00, 'Accessories', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62', 100, 4.6),
(5, '4K Ultra-Wide Curved Gaming Monitor 34inch', '165Hz refresh rate, 1ms response time, HDR400, and vivid color reproduction.', 499.99, 'Displays', 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf', 20, 4.9),
(6, 'Smart Home Ambient LED Lighting Kit', 'Dynamic syncing with music and gaming displays, 16 million colors.', 59.99, 'Smart Home', 'https://images.unsplash.com/photo-1550745165-9bc0b252726f', 85, 4.4);
