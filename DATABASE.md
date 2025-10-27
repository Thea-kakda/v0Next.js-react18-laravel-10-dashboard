# Database Schema Documentation

## Overview
This database schema supports a full-featured e-commerce platform with product management, shopping cart, orders, and payment tracking.

## Tables

### categories
Stores product categories for organization and filtering.
- `id` - Primary key
- `name` - Category name (required)
- `description` - Category description
- `created_at`, `updated_at` - Timestamps

### products
Main product catalog with pricing and inventory.
- `id` - Primary key
- `name` - Product name (required)
- `description` - Product details
- `price` - Product price (decimal)
- `stock` - Available quantity
- `category_id` - Foreign key to categories
- `image` - Primary product image path
- `created_at`, `updated_at` - Timestamps

### product_images
Multiple images per product with primary image flag.
- `id` - Primary key
- `product_id` - Foreign key to products
- `path` - Image file path
- `is_primary` - Boolean flag for main image
- `created_at`, `updated_at` - Timestamps

### carts
Shopping cart items for users.
- `id` - Primary key
- `user_id` - User identifier
- `product_id` - Foreign key to products
- `quantity` - Number of items
- `created_at`, `updated_at` - Timestamps
- Unique constraint on (user_id, product_id)

### orders
Customer orders with status tracking.
- `id` - Primary key
- `user_id` - User identifier
- `total_price` - Order total amount
- `status` - Order status (pending, processing, shipped, delivered, completed)
- `payment_method` - Payment method used
- `created_at`, `updated_at` - Timestamps

### order_items
Individual items within an order.
- `id` - Primary key
- `order_id` - Foreign key to orders
- `product_id` - Foreign key to products
- `quantity` - Number of items ordered
- `price` - Price at time of order
- `created_at`, `updated_at` - Timestamps

### payments
Payment transactions for orders.
- `id` - Primary key
- `order_id` - Foreign key to orders
- `amount` - Payment amount
- `status` - Payment status (pending, completed, failed, refunded)
- `payment_date` - When payment was processed
- `created_at`, `updated_at` - Timestamps

## Relationships

- **categories → products**: One-to-many (one category has many products)
- **products → product_images**: One-to-many (one product has many images)
- **products → carts**: One-to-many (one product can be in many carts)
- **products → order_items**: One-to-many (one product can be in many orders)
- **orders → order_items**: One-to-many (one order has many items)
- **orders → payments**: One-to-many (one order can have multiple payment attempts)

## Indexes

Performance indexes are created on all foreign key columns:
- `products.category_id`
- `product_images.product_id`
- `carts.user_id`
- `orders.user_id`
- `order_items.order_id`
- `payments.order_id`

## Running the Scripts

Execute the scripts in order:
1. `01-create-tables.sql` - Creates all tables with relationships
2. `02-seed-data.sql` - Populates tables with sample data

These scripts are idempotent and can be run multiple times safely.
