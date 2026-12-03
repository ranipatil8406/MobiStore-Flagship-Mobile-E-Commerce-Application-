USE ecommerce_auth_db;

-- 1. Update user table to add role
ALTER TABLE user ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'Customer';

-- 2. Create normalized 'users' table
CREATE TABLE IF NOT EXISTS users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(20) NOT NULL DEFAULT 'Customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Populate users table from user
INSERT IGNORE INTO users (user_id, username, email, password, phone, role, created_at)
SELECT id, username, email, password, phone, role, created_at FROM user;

-- 3. Create normalized 'jwt_tokens' table
CREATE TABLE IF NOT EXISTS jwt_tokens (
    token_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    jwt_token TEXT NOT NULL,
    expiry_time TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_jwt_tokens_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Copy active tokens into jwt_tokens
INSERT IGNORE INTO jwt_tokens (token_id, user_id, jwt_token, expiry_time, created_at)
SELECT token_id, user_id, token, expires_at, created_at FROM jwt_token;

-- 4. Create Categories table
CREATE TABLE IF NOT EXISTS categories (
    category_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO categories (category_id, category_name, description) VALUES
(1, 'Audio & Tech', 'High fidelity audio equipment, noise cancelling headphones, and personal sound systems.'),
(2, 'Peripherals', 'High precision mechanical keyboards, gaming mice, and desktop peripherals.'),
(3, 'Wearables', 'Smart fitness watches, health trackers, and smart bands.'),
(4, 'Accessories', 'Travel backpacks, laptop sleeves, chargers, and protective cases.'),
(5, 'Displays', '4K ultra-wide curved monitors, gaming displays, and office screens.'),
(6, 'Smart Home', 'Ambient smart lighting, IoT connected hubs, and smart plugs.');

-- 5. Create normalized Products table
CREATE TABLE IF NOT EXISTS products (
    product_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    category_id BIGINT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 50,
    rating DECIMAL(2, 1) DEFAULT 4.5,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_product_category FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE RESTRICT,
    INDEX idx_products_name (product_name),
    INDEX idx_products_category (category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO products (product_id, category_id, product_name, description, price, stock, rating) VALUES
(1, 1, 'Ultra Wireless Noise-Cancelling Headphones', 'Premium high-fidelity audio with active noise cancellation and 40-hour battery life.', 199.99, 45, 4.8),
(2, 2, 'Pro Series Mechanical Keyboard (RGB)', 'Custom linear switches, hot-swappable PCB, and per-key RGB backlighting.', 129.50, 30, 4.9),
(3, 3, 'Titanium Smartwatch Pro 44mm', 'Sapphire crystal display, ECG monitoring, heart-rate tracking, and 7-day battery.', 249.00, 60, 4.7),
(4, 4, 'Ergonomic Minimalist Travel Backpack', 'Water-resistant ballistic nylon with dedicated 16-inch laptop compartment.', 89.00, 100, 4.6),
(5, 5, '4K Ultra-Wide Curved Gaming Monitor 34inch', '165Hz refresh rate, 1ms response time, HDR400, and vivid color reproduction.', 499.99, 20, 4.9),
(6, 6, 'Smart Home Ambient LED Lighting Kit', 'Dynamic syncing with music and gaming displays, 16 million colors.', 59.99, 85, 4.4);

-- 6. Create Product Images table
CREATE TABLE IF NOT EXISTS product_images (
    image_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    is_primary BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_image_product FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
    INDEX idx_images_product (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO product_images (image_id, product_id, image_url, is_primary) VALUES
(1, 1, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e', TRUE),
(2, 2, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3', TRUE),
(3, 3, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30', TRUE),
(4, 4, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62', TRUE),
(5, 5, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf', TRUE),
(6, 6, 'https://images.unsplash.com/photo-1550745165-9bc0b252726f', TRUE);

-- 7. Create Cart Items table
CREATE TABLE IF NOT EXISTS cart_items (
    cart_item_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_cart_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    CONSTRAINT fk_cart_product FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
    CONSTRAINT uq_cart_user_product UNIQUE (user_id, product_id),
    INDEX idx_cart_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. Create Order Items (order_items) table
CREATE TABLE IF NOT EXISTS order_items (
    order_item_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    price_per_unit DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    CONSTRAINT fk_order_items_product FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
    INDEX idx_order_items_order (order_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
