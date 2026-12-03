USE ecommerce_auth_db;

-- 1. Drop foreign key constraint on orders referencing old 'user' table
ALTER TABLE orders DROP FOREIGN KEY fk_order_user;

-- 2. Drop old duplicate child tables
DROP TABLE IF EXISTS order_item;
DROP TABLE IF EXISTS jwt_token;

-- 3. Drop old duplicate parent tables
DROP TABLE IF EXISTS product;
DROP TABLE IF EXISTS user;

-- 4. Ensure foreign key on orders points to 'users(user_id)'
ALTER TABLE orders 
    ADD CONSTRAINT fk_orders_users FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE;

-- 5. Standardize column names on 'orders' table to match DB design (order_status, order_date)
ALTER TABLE orders
    ADD COLUMN IF NOT EXISTS order_status VARCHAR(50) NOT NULL DEFAULT 'COMPLETED',
    ADD COLUMN IF NOT EXISTS order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

UPDATE orders SET order_status = status WHERE order_status IS NULL OR order_status = '';
UPDATE orders SET order_date = created_at WHERE order_date IS NULL;

-- Show final list of tables
SHOW TABLES;
