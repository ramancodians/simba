-- Database Setup Script for Simba Beer
-- Run this script to create the complete database structure

-- Create database (run this as superuser)
-- CREATE DATABASE simba_beer_db;
-- \c simba_beer_db;

-- Create schema and tables
\i schema.sql

-- Create views and functions
\i views_and_functions.sql

-- Insert sample data
\i sample_data.sql

-- Grant permissions (adjust as needed for your environment)
-- CREATE ROLE simba_app_user WITH LOGIN PASSWORD 'your_secure_password';
-- GRANT CONNECT ON DATABASE simba_beer_db TO simba_app_user;
-- GRANT USAGE ON SCHEMA public TO simba_app_user;
-- GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO simba_app_user;
-- GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO simba_app_user;
-- GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO simba_app_user;

-- Create indexes for performance (additional to those in schema.sql)
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_sales_transactions_created_at ON sales_transactions(created_at);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_stock_movements_created_at ON stock_movements(created_at);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_products_brand_category ON products(brand, category);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_role_active ON users(role, is_active);

-- Analyze tables for better query planning
ANALYZE outlets;
ANALYZE products;
ANALYZE stock;
ANALYZE sales_transactions;
ANALYZE sales_transaction_items;
ANALYZE stock_movements;
ANALYZE daily_sales_summary;
ANALYZE monthly_sales_summary;
ANALYZE users;

-- Refresh materialized view
SELECT refresh_dashboard_summary();

-- Display setup completion message
SELECT 'Database setup completed successfully!' as status;