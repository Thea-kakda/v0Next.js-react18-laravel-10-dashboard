-- Seed categories
INSERT INTO categories (name, description) VALUES
('Electronics', 'Electronic devices and accessories'),
('Clothing', 'Fashion and apparel items'),
('Home & Garden', 'Home improvement and garden supplies'),
('Sports', 'Sports equipment and accessories'),
('Books', 'Books and educational materials'),
('Toys', 'Toys and games for all ages');

-- Seed products
INSERT INTO products (name, description, price, stock, category_id, image) VALUES
('Wireless Headphones', 'Premium noise-cancelling wireless headphones', 299.99, 45, 1, '/headphones-product.png'),
('Smart Watch', 'Fitness tracking smartwatch with heart rate monitor', 399.99, 30, 1, '/apple-watch-lifestyle.png'),
('Laptop Pro', 'High-performance laptop for professionals', 1299.99, 15, 1, '/silver-macbook-on-desk.png'),
('Wireless Earbuds', 'True wireless earbuds with charging case', 149.99, 60, 1, '/wireless-earbuds.png'),
('Summer Dress', 'Elegant summer dress for women', 79.99, 25, 2, '/womens-dress.png'),
('Running Shoes', 'Professional running shoes with cushioning', 129.99, 40, 4, '/placeholder.svg?height=200&width=200'),
('Yoga Mat', 'Non-slip yoga mat with carrying strap', 39.99, 100, 4, '/placeholder.svg?height=200&width=200'),
('Garden Tools Set', 'Complete set of essential garden tools', 89.99, 20, 3, '/placeholder.svg?height=200&width=200'),
('LED Desk Lamp', 'Adjustable LED desk lamp with USB charging', 49.99, 55, 3, '/placeholder.svg?height=200&width=200'),
('Board Game Collection', 'Family board game collection pack', 59.99, 35, 6, '/placeholder.svg?height=200&width=200');

-- Seed product_images
INSERT INTO product_images (product_id, path, is_primary) VALUES
(1, '/headphones-product.png', TRUE),
(1, '/placeholder.svg?height=400&width=400', FALSE),
(2, '/apple-watch-lifestyle.png', TRUE),
(3, '/silver-macbook-on-desk.png', TRUE),
(4, '/wireless-earbuds.png', TRUE),
(5, '/womens-dress.png', TRUE);

-- Seed sample carts (user_id 1-3)
INSERT INTO carts (user_id, product_id, quantity) VALUES
(1, 1, 1),
(1, 4, 2),
(2, 3, 1),
(2, 5, 1),
(3, 2, 1);

-- Seed sample orders
INSERT INTO orders (user_id, total_price, status, payment_method) VALUES
(1, 599.97, 'completed', 'credit_card'),
(2, 1379.98, 'processing', 'paypal'),
(3, 399.99, 'pending', 'credit_card'),
(1, 149.99, 'shipped', 'credit_card'),
(2, 79.99, 'delivered', 'debit_card');

-- Seed order_items
INSERT INTO order_items (order_id, product_id, quantity, price) VALUES
(1, 1, 1, 299.99),
(1, 4, 2, 149.99),
(2, 3, 1, 1299.99),
(2, 5, 1, 79.99),
(3, 2, 1, 399.99),
(4, 4, 1, 149.99),
(5, 5, 1, 79.99);

-- Seed payments
INSERT INTO payments (order_id, amount, status, payment_date) VALUES
(1, 599.97, 'completed', CURRENT_TIMESTAMP - INTERVAL '5 days'),
(2, 1379.98, 'completed', CURRENT_TIMESTAMP - INTERVAL '3 days'),
(3, 399.99, 'pending', CURRENT_TIMESTAMP - INTERVAL '1 day'),
(4, 149.99, 'completed', CURRENT_TIMESTAMP - INTERVAL '2 days'),
(5, 79.99, 'completed', CURRENT_TIMESTAMP - INTERVAL '7 days');
