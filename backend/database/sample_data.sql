-- Sample data for Simba Beer Database
-- Based on the sample data files structure

-- Insert sample outlets (based on file names: Arasnara, Siltara, Sirgitti)
INSERT INTO outlets (outlet_code, outlet_name, location, address, contact_person, phone, status) VALUES
('ARA001', 'Arasnara Outlet', 'Arasnara', 'Arasnara District, Main Market Road', 'Rajesh Kumar', '+91-9876543210', 'ACTIVE'),
('SIL001', 'Siltara Outlet', 'Siltara', 'Siltara Industrial Area, Sector 5', 'Priya Sharma', '+91-9876543211', 'ACTIVE'),
('SIR001', 'Sirgitti Outlet', 'Sirgitti', 'Sirgitti Commercial Complex, Block A', 'Amit Patel', '+91-9876543212', 'ACTIVE');

-- Insert sample products (Beer, Whisky, Vodka categories)
INSERT INTO products (product_code, product_name, category, brand, size_ml, alcohol_percentage, unit_price, cost_price, barcode) VALUES
-- Beer Products
('BEER001', 'Simba Premium Lager', 'BEER', 'Simba', 650, 5.0, 150.00, 120.00, '8901234567890'),
('BEER002', 'Simba Strong Beer', 'BEER', 'Simba', 650, 8.0, 180.00, 145.00, '8901234567891'),
('BEER003', 'Simba Light Beer', 'BEER', 'Simba', 330, 4.5, 100.00, 80.00, '8901234567892'),
('BEER004', 'Simba Wheat Beer', 'BEER', 'Simba', 500, 5.2, 200.00, 160.00, '8901234567893'),

-- Whisky Products
('WHIS001', 'Royal Reserve Whisky', 'WHISKY', 'Royal Reserve', 750, 42.8, 1200.00, 950.00, '8901234567894'),
('WHIS002', 'Premium Blend Whisky', 'WHISKY', 'Premium', 750, 40.0, 800.00, 650.00, '8901234567895'),
('WHIS003', 'Single Malt Whisky', 'WHISKY', 'Highland', 750, 43.0, 2500.00, 2000.00, '8901234567896'),
('WHIS004', 'Blended Scotch', 'WHISKY', 'Highland', 1000, 40.0, 1500.00, 1200.00, '8901234567897'),

-- Vodka Products
('VODK001', 'Crystal Clear Vodka', 'VODKA', 'Crystal', 750, 40.0, 900.00, 720.00, '8901234567898'),
('VODK002', 'Premium Vodka', 'VODKA', 'Premium', 750, 42.8, 1100.00, 880.00, '8901234567899'),
('VODK003', 'Flavored Vodka - Lemon', 'VODKA', 'Crystal', 750, 37.5, 950.00, 760.00, '8901234567900'),
('VODK004', 'Ultra Premium Vodka', 'VODKA', 'Ultra', 1000, 40.0, 1800.00, 1440.00, '8901234567901');

-- Insert initial stock for all outlets
INSERT INTO stock (outlet_id, product_id, quantity_available, minimum_stock_level, maximum_stock_level)
SELECT 
    o.id as outlet_id,
    p.id as product_id,
    CASE 
        WHEN p.category = 'BEER' THEN 100 + (RANDOM() * 200)::INTEGER
        WHEN p.category = 'WHISKY' THEN 50 + (RANDOM() * 100)::INTEGER
        WHEN p.category = 'VODKA' THEN 30 + (RANDOM() * 70)::INTEGER
        ELSE 20
    END as quantity_available,
    CASE 
        WHEN p.category = 'BEER' THEN 50
        WHEN p.category = 'WHISKY' THEN 20
        WHEN p.category = 'VODKA' THEN 15
        ELSE 10
    END as minimum_stock_level,
    CASE 
        WHEN p.category = 'BEER' THEN 500
        WHEN p.category = 'WHISKY' THEN 200
        WHEN p.category = 'VODKA' THEN 150
        ELSE 100
    END as maximum_stock_level
FROM outlets o
CROSS JOIN products p;

-- Insert sample users
INSERT INTO users (username, email, password_hash, full_name, role, outlet_id) VALUES
('admin', 'admin@simbabeer.com', '$2b$10$example_hash_for_admin', 'System Administrator', 'ADMIN', NULL),
('manager_ara', 'manager.arasnara@simbabeer.com', '$2b$10$example_hash_for_manager', 'Rajesh Kumar', 'MANAGER', (SELECT id FROM outlets WHERE outlet_code = 'ARA001')),
('manager_sil', 'manager.siltara@simbabeer.com', '$2b$10$example_hash_for_manager', 'Priya Sharma', 'MANAGER', (SELECT id FROM outlets WHERE outlet_code = 'SIL001')),
('manager_sir', 'manager.sirgitti@simbabeer.com', '$2b$10$example_hash_for_manager', 'Amit Patel', 'MANAGER', (SELECT id FROM outlets WHERE outlet_code = 'SIR001')),
('cashier_ara', 'cashier.arasnara@simbabeer.com', '$2b$10$example_hash_for_cashier', 'Sunita Devi', 'CASHIER', (SELECT id FROM outlets WHERE outlet_code = 'ARA001')),
('cashier_sil', 'cashier.siltara@simbabeer.com', '$2b$10$example_hash_for_cashier', 'Ravi Singh', 'CASHIER', (SELECT id FROM outlets WHERE outlet_code = 'SIL001'));

-- Insert sample sales transactions for December 2024
INSERT INTO sales_transactions (transaction_number, outlet_id, transaction_date, transaction_time, total_amount, discount_amount, tax_amount, net_amount, payment_method, customer_name)
SELECT 
    'TXN' || LPAD((ROW_NUMBER() OVER())::TEXT, 6, '0'),
    outlets.id,
    '2024-12-' || LPAD((1 + (RANDOM() * 30)::INTEGER)::TEXT, 2, '0'),
    (INTERVAL '8 hours' + (RANDOM() * INTERVAL '12 hours'))::TIME,
    (500 + RANDOM() * 2000)::DECIMAL(10,2),
    (RANDOM() * 100)::DECIMAL(10,2),
    0, -- Tax amount (will be calculated)
    0, -- Net amount (will be calculated)
    CASE (RANDOM() * 3)::INTEGER
        WHEN 0 THEN 'CASH'
        WHEN 1 THEN 'CARD'
        ELSE 'UPI'
    END,
    CASE (RANDOM() * 5)::INTEGER
        WHEN 0 THEN 'Ramesh Gupta'
        WHEN 1 THEN 'Sita Devi'
        WHEN 2 THEN 'Mohan Lal'
        WHEN 3 THEN 'Geeta Sharma'
        ELSE 'Anonymous'
    END
FROM outlets
CROSS JOIN generate_series(1, 20); -- 20 transactions per outlet

-- Update tax and net amounts
UPDATE sales_transactions 
SET 
    tax_amount = (total_amount - discount_amount) * 0.18, -- 18% GST
    net_amount = (total_amount - discount_amount) * 1.18;

-- Insert sample transaction items
INSERT INTO sales_transaction_items (transaction_id, product_id, quantity, unit_price, discount_percentage, discount_amount, line_total)
SELECT 
    st.id,
    p.id,
    (1 + (RANDOM() * 5)::INTEGER), -- 1-5 quantity
    p.unit_price,
    (RANDOM() * 10)::DECIMAL(5,2), -- 0-10% discount
    0, -- Will be calculated
    0  -- Will be calculated
FROM sales_transactions st
CROSS JOIN LATERAL (
    SELECT id, unit_price 
    FROM products 
    ORDER BY RANDOM() 
    LIMIT (1 + (RANDOM() * 3)::INTEGER) -- 1-3 products per transaction
) p;

-- Update discount and line totals for transaction items
UPDATE sales_transaction_items 
SET 
    discount_amount = (quantity * unit_price * discount_percentage / 100),
    line_total = (quantity * unit_price) - (quantity * unit_price * discount_percentage / 100);

-- Insert stock movements based on sales
INSERT INTO stock_movements (outlet_id, product_id, movement_type, quantity, reference_number, movement_date, unit_cost, total_cost, notes, created_by)
SELECT 
    st.outlet_id,
    sti.product_id,
    'SALE',
    -sti.quantity, -- Negative for outward movement
    st.transaction_number,
    st.transaction_date,
    p.cost_price,
    sti.quantity * p.cost_price,
    'Sale transaction',
    'SYSTEM'
FROM sales_transactions st
JOIN sales_transaction_items sti ON st.id = sti.transaction_id
JOIN products p ON sti.product_id = p.id;

-- Update stock quantities based on movements
UPDATE stock 
SET quantity_available = quantity_available + COALESCE((
    SELECT SUM(sm.quantity)
    FROM stock_movements sm
    WHERE sm.outlet_id = stock.outlet_id 
    AND sm.product_id = stock.product_id
), 0);

-- Generate daily sales summary for December 2024
INSERT INTO daily_sales_summary (outlet_id, sale_date, total_transactions, total_quantity, total_amount, beer_sales, whisky_sales, vodka_sales, other_sales)
SELECT 
    st.outlet_id,
    st.transaction_date,
    COUNT(st.id),
    SUM(sti.quantity),
    SUM(st.net_amount),
    SUM(CASE WHEN p.category = 'BEER' THEN sti.line_total ELSE 0 END),
    SUM(CASE WHEN p.category = 'WHISKY' THEN sti.line_total ELSE 0 END),
    SUM(CASE WHEN p.category = 'VODKA' THEN sti.line_total ELSE 0 END),
    SUM(CASE WHEN p.category = 'OTHER' THEN sti.line_total ELSE 0 END)
FROM sales_transactions st
JOIN sales_transaction_items sti ON st.id = sti.transaction_id
JOIN products p ON sti.product_id = p.id
WHERE st.transaction_date >= '2024-12-01' AND st.transaction_date <= '2024-12-31'
GROUP BY st.outlet_id, st.transaction_date;

-- Generate monthly sales summary for December 2024
INSERT INTO monthly_sales_summary (outlet_id, year, month, total_transactions, total_quantity, total_amount, beer_sales, whisky_sales, vodka_sales, other_sales)
SELECT 
    outlet_id,
    2024,
    12,
    SUM(total_transactions),
    SUM(total_quantity),
    SUM(total_amount),
    SUM(beer_sales),
    SUM(whisky_sales),
    SUM(vodka_sales),
    SUM(other_sales)
FROM daily_sales_summary
WHERE sale_date >= '2024-12-01' AND sale_date <= '2024-12-31'
GROUP BY outlet_id;