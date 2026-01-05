-- Views and Functions for Simba Beer Database
-- Useful queries and reporting functions

-- View: Current Stock Status with Low Stock Alerts
CREATE OR REPLACE VIEW v_stock_status AS
SELECT 
    o.outlet_name,
    o.outlet_code,
    p.product_name,
    p.product_code,
    p.category,
    s.quantity_available,
    s.minimum_stock_level,
    s.maximum_stock_level,
    CASE 
        WHEN s.quantity_available <= s.minimum_stock_level THEN 'LOW_STOCK'
        WHEN s.quantity_available >= s.maximum_stock_level THEN 'OVERSTOCK'
        ELSE 'NORMAL'
    END as stock_status,
    p.unit_price,
    (s.quantity_available * p.unit_price) as stock_value,
    s.last_updated
FROM stock s
JOIN outlets o ON s.outlet_id = o.id
JOIN products p ON s.product_id = p.id
WHERE o.status = 'ACTIVE' AND p.is_active = true
ORDER BY o.outlet_name, p.category, p.product_name;

-- View: Daily Sales Performance
CREATE OR REPLACE VIEW v_daily_sales_performance AS
SELECT 
    o.outlet_name,
    o.outlet_code,
    dss.sale_date,
    dss.total_transactions,
    dss.total_quantity,
    dss.total_amount,
    dss.beer_sales,
    dss.whisky_sales,
    dss.vodka_sales,
    dss.other_sales,
    ROUND((dss.beer_sales / NULLIF(dss.total_amount, 0)) * 100, 2) as beer_percentage,
    ROUND((dss.whisky_sales / NULLIF(dss.total_amount, 0)) * 100, 2) as whisky_percentage,
    ROUND((dss.vodka_sales / NULLIF(dss.total_amount, 0)) * 100, 2) as vodka_percentage
FROM daily_sales_summary dss
JOIN outlets o ON dss.outlet_id = o.id
ORDER BY dss.sale_date DESC, o.outlet_name;

-- View: Product Performance Analysis
CREATE OR REPLACE VIEW v_product_performance AS
SELECT 
    p.product_name,
    p.product_code,
    p.category,
    p.brand,
    COUNT(sti.id) as total_transactions,
    SUM(sti.quantity) as total_quantity_sold,
    SUM(sti.line_total) as total_revenue,
    AVG(sti.quantity) as avg_quantity_per_transaction,
    AVG(sti.line_total) as avg_revenue_per_transaction,
    MIN(st.transaction_date) as first_sale_date,
    MAX(st.transaction_date) as last_sale_date
FROM products p
LEFT JOIN sales_transaction_items sti ON p.id = sti.product_id
LEFT JOIN sales_transactions st ON sti.transaction_id = st.id
WHERE p.is_active = true
GROUP BY p.id, p.product_name, p.product_code, p.category, p.brand
ORDER BY total_revenue DESC NULLS LAST;

-- View: Outlet Performance Comparison
CREATE OR REPLACE VIEW v_outlet_performance AS
SELECT 
    o.outlet_name,
    o.outlet_code,
    o.location,
    COUNT(DISTINCT st.id) as total_transactions,
    SUM(sti.quantity) as total_items_sold,
    SUM(st.net_amount) as total_revenue,
    AVG(st.net_amount) as avg_transaction_value,
    COUNT(DISTINCT st.transaction_date) as active_days,
    ROUND(COUNT(DISTINCT st.id)::DECIMAL / NULLIF(COUNT(DISTINCT st.transaction_date), 0), 2) as avg_transactions_per_day
FROM outlets o
LEFT JOIN sales_transactions st ON o.id = st.outlet_id
LEFT JOIN sales_transaction_items sti ON st.id = sti.transaction_id
WHERE o.status = 'ACTIVE'
GROUP BY o.id, o.outlet_name, o.outlet_code, o.location
ORDER BY total_revenue DESC NULLS LAST;

-- Function: Get Sales Report for Date Range
CREATE OR REPLACE FUNCTION get_sales_report(
    p_start_date DATE,
    p_end_date DATE,
    p_outlet_id UUID DEFAULT NULL
)
RETURNS TABLE (
    outlet_name VARCHAR(100),
    transaction_date DATE,
    category product_category,
    total_quantity BIGINT,
    total_amount NUMERIC,
    transaction_count BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        o.outlet_name,
        st.transaction_date,
        p.category,
        SUM(sti.quantity) as total_quantity,
        SUM(sti.line_total) as total_amount,
        COUNT(DISTINCT st.id) as transaction_count
    FROM sales_transactions st
    JOIN outlets o ON st.outlet_id = o.id
    JOIN sales_transaction_items sti ON st.id = sti.transaction_id
    JOIN products p ON sti.product_id = p.id
    WHERE st.transaction_date BETWEEN p_start_date AND p_end_date
    AND (p_outlet_id IS NULL OR st.outlet_id = p_outlet_id)
    GROUP BY o.outlet_name, st.transaction_date, p.category
    ORDER BY o.outlet_name, st.transaction_date, p.category;
END;
$$ LANGUAGE plpgsql;

-- Function: Get Low Stock Alert
CREATE OR REPLACE FUNCTION get_low_stock_alerts(p_outlet_id UUID DEFAULT NULL)
RETURNS TABLE (
    outlet_name VARCHAR(100),
    product_name VARCHAR(100),
    category product_category,
    current_stock INTEGER,
    minimum_level INTEGER,
    shortage INTEGER,
    estimated_value NUMERIC
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        o.outlet_name,
        p.product_name,
        p.category,
        s.quantity_available as current_stock,
        s.minimum_stock_level as minimum_level,
        (s.minimum_stock_level - s.quantity_available) as shortage,
        ((s.minimum_stock_level - s.quantity_available) * p.unit_price) as estimated_value
    FROM stock s
    JOIN outlets o ON s.outlet_id = o.id
    JOIN products p ON s.product_id = p.id
    WHERE s.quantity_available <= s.minimum_stock_level
    AND o.status = 'ACTIVE'
    AND p.is_active = true
    AND (p_outlet_id IS NULL OR s.outlet_id = p_outlet_id)
    ORDER BY shortage DESC, estimated_value DESC;
END;
$$ LANGUAGE plpgsql;

-- Function: Calculate Monthly Growth
CREATE OR REPLACE FUNCTION get_monthly_growth(
    p_outlet_id UUID DEFAULT NULL,
    p_year INTEGER DEFAULT EXTRACT(YEAR FROM CURRENT_DATE)
)
RETURNS TABLE (
    outlet_name VARCHAR(100),
    month INTEGER,
    month_name VARCHAR(20),
    current_sales NUMERIC,
    previous_sales NUMERIC,
    growth_amount NUMERIC,
    growth_percentage NUMERIC
) AS $$
BEGIN
    RETURN QUERY
    WITH monthly_data AS (
        SELECT 
            o.outlet_name,
            mss.month,
            mss.total_amount,
            LAG(mss.total_amount) OVER (PARTITION BY o.id ORDER BY mss.month) as prev_amount
        FROM monthly_sales_summary mss
        JOIN outlets o ON mss.outlet_id = o.id
        WHERE mss.year = p_year
        AND (p_outlet_id IS NULL OR mss.outlet_id = p_outlet_id)
    )
    SELECT 
        md.outlet_name,
        md.month,
        TO_CHAR(TO_DATE(md.month::TEXT, 'MM'), 'Month') as month_name,
        md.total_amount as current_sales,
        md.prev_amount as previous_sales,
        (md.total_amount - COALESCE(md.prev_amount, 0)) as growth_amount,
        CASE 
            WHEN md.prev_amount > 0 THEN 
                ROUND(((md.total_amount - md.prev_amount) / md.prev_amount * 100), 2)
            ELSE NULL
        END as growth_percentage
    FROM monthly_data md
    ORDER BY md.outlet_name, md.month;
END;
$$ LANGUAGE plpgsql;

-- Function: Get Top Selling Products
CREATE OR REPLACE FUNCTION get_top_selling_products(
    p_limit INTEGER DEFAULT 10,
    p_start_date DATE DEFAULT NULL,
    p_end_date DATE DEFAULT NULL,
    p_category product_category DEFAULT NULL
)
RETURNS TABLE (
    rank BIGINT,
    product_name VARCHAR(100),
    category product_category,
    brand VARCHAR(50),
    total_quantity BIGINT,
    total_revenue NUMERIC,
    avg_price NUMERIC
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ROW_NUMBER() OVER (ORDER BY SUM(sti.quantity) DESC) as rank,
        p.product_name,
        p.category,
        p.brand,
        SUM(sti.quantity) as total_quantity,
        SUM(sti.line_total) as total_revenue,
        ROUND(AVG(sti.unit_price), 2) as avg_price
    FROM products p
    JOIN sales_transaction_items sti ON p.id = sti.product_id
    JOIN sales_transactions st ON sti.transaction_id = st.id
    WHERE (p_start_date IS NULL OR st.transaction_date >= p_start_date)
    AND (p_end_date IS NULL OR st.transaction_date <= p_end_date)
    AND (p_category IS NULL OR p.category = p_category)
    AND p.is_active = true
    GROUP BY p.id, p.product_name, p.category, p.brand
    ORDER BY total_quantity DESC
    LIMIT p_limit;
END;
$$ LANGUAGE plpgsql;

-- Trigger function to update stock on sales
CREATE OR REPLACE FUNCTION update_stock_on_sale()
RETURNS TRIGGER AS $$
BEGIN
    -- Update stock quantity when a sale item is inserted
    IF TG_OP = 'INSERT' THEN
        UPDATE stock 
        SET quantity_available = quantity_available - NEW.quantity,
            last_updated = CURRENT_TIMESTAMP
        WHERE product_id = NEW.product_id 
        AND outlet_id = (
            SELECT outlet_id 
            FROM sales_transactions 
            WHERE id = NEW.transaction_id
        );
        
        -- Insert stock movement record
        INSERT INTO stock_movements (
            outlet_id, product_id, movement_type, quantity, 
            reference_number, reference_id, movement_date, 
            unit_cost, total_cost, notes, created_by
        )
        SELECT 
            st.outlet_id,
            NEW.product_id,
            'SALE',
            -NEW.quantity,
            st.transaction_number,
            NEW.transaction_id,
            st.transaction_date,
            p.cost_price,
            NEW.quantity * p.cost_price,
            'Automatic stock update on sale',
            'SYSTEM'
        FROM sales_transactions st
        JOIN products p ON NEW.product_id = p.id
        WHERE st.id = NEW.transaction_id;
        
        RETURN NEW;
    END IF;
    
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic stock updates
CREATE TRIGGER trigger_update_stock_on_sale
    AFTER INSERT ON sales_transaction_items
    FOR EACH ROW
    EXECUTE FUNCTION update_stock_on_sale();

-- Create materialized view for dashboard summary
CREATE MATERIALIZED VIEW mv_dashboard_summary AS
SELECT 
    'total_outlets' as metric,
    COUNT(*)::TEXT as value,
    'Active outlets' as description
FROM outlets WHERE status = 'ACTIVE'
UNION ALL
SELECT 
    'total_products' as metric,
    COUNT(*)::TEXT as value,
    'Active products' as description
FROM products WHERE is_active = true
UNION ALL
SELECT 
    'today_sales' as metric,
    COALESCE(SUM(total_amount), 0)::TEXT as value,
    'Today total sales' as description
FROM daily_sales_summary 
WHERE sale_date = CURRENT_DATE
UNION ALL
SELECT 
    'month_sales' as metric,
    COALESCE(SUM(total_amount), 0)::TEXT as value,
    'Current month sales' as description
FROM monthly_sales_summary 
WHERE year = EXTRACT(YEAR FROM CURRENT_DATE) 
AND month = EXTRACT(MONTH FROM CURRENT_DATE)
UNION ALL
SELECT 
    'low_stock_items' as metric,
    COUNT(*)::TEXT as value,
    'Items below minimum stock' as description
FROM stock s
JOIN products p ON s.product_id = p.id
WHERE s.quantity_available <= s.minimum_stock_level
AND p.is_active = true;

-- Function to refresh dashboard summary
CREATE OR REPLACE FUNCTION refresh_dashboard_summary()
RETURNS VOID AS $$
BEGIN
    REFRESH MATERIALIZED VIEW mv_dashboard_summary;
END;
$$ LANGUAGE plpgsql;