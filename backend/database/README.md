# Simba Beer Database Schema

## Overview
This PostgreSQL database schema is designed for the Simba Beer internal dashboard system, based on the sample data files structure found in `backend/sample_data/`. The schema supports multi-outlet sales management, inventory tracking, and comprehensive reporting.

## Database Structure

### Core Tables

#### 1. **outlets**
Stores information about different sales outlets/locations.
- Based on sample files: Arasnara.xls, Siltara.xls, Sirgitti.xls
- Fields: outlet_code, outlet_name, location, address, contact details, status

#### 2. **products**
Product catalog with categories for Beer, Whisky, Vodka.
- Based on sample files: Beer Sale.jpeg, Whisky Sale.jpeg, Vodka Sale.jpeg
- Fields: product_code, product_name, category, brand, size, alcohol_percentage, pricing

#### 3. **stock**
Current inventory levels for each product at each outlet.
- Based on sample file: Stock.jpeg
- Fields: outlet_id, product_id, quantity_available, min/max stock levels

#### 4. **sales_transactions**
Main sales transaction records.
- Based on sample files: SALE STATEMENT(852).xls, Rst DEC-Day Wise.xlsx
- Fields: transaction_number, outlet_id, transaction_date, amounts, payment_method

#### 5. **sales_transaction_items**
Individual items within each sales transaction.
- Line-item details for each product sold
- Fields: transaction_id, product_id, quantity, unit_price, discounts, line_total

### Reporting Tables

#### 6. **daily_sales_summary**
Pre-aggregated daily sales data for quick reporting.
- Based on sample file: Rst DEC-Day Wise.xlsx
- Fields: outlet_id, sale_date, totals by category (beer, whisky, vodka)

#### 7. **monthly_sales_summary**
Pre-aggregated monthly sales data.
- Based on sample files: DEC BEER MTD.xlsx, DEC WHISKY.xlsx
- Fields: outlet_id, year, month, category totals

### Audit Tables

#### 8. **stock_movements**
Tracks all stock changes (sales, purchases, adjustments).
- Fields: outlet_id, product_id, movement_type, quantity, reference details

#### 9. **users**
User authentication and access control.
- Fields: username, email, password_hash, role, outlet_id (for outlet-specific users)

## Key Features

### 1. **Multi-Outlet Support**
- Each outlet can have independent inventory and sales tracking
- Outlet-specific user access control
- Consolidated reporting across all outlets

### 2. **Product Categories**
- BEER, WHISKY, VODKA, OTHER categories
- Brand and size tracking
- Alcohol percentage for compliance

### 3. **Comprehensive Sales Tracking**
- Transaction-level and item-level details
- Discount and tax calculations
- Multiple payment methods support

### 4. **Inventory Management**
- Real-time stock levels
- Minimum/maximum stock level alerts
- Automatic stock updates on sales
- Complete audit trail of stock movements

### 5. **Reporting & Analytics**
- Daily and monthly sales summaries
- Product performance analysis
- Outlet comparison reports
- Low stock alerts

## Database Views

### v_stock_status
Current stock levels with low stock alerts.

### v_daily_sales_performance
Daily sales performance by outlet with category breakdowns.

### v_product_performance
Product-wise sales analysis and performance metrics.

### v_outlet_performance
Outlet comparison and performance metrics.

## Stored Functions

### get_sales_report(start_date, end_date, outlet_id)
Generate sales reports for specified date ranges and outlets.

### get_low_stock_alerts(outlet_id)
Get list of products below minimum stock levels.

### get_monthly_growth(outlet_id, year)
Calculate month-over-month growth percentages.

### get_top_selling_products(limit, start_date, end_date, category)
Get top-selling products with various filters.

## Setup Instructions

### 1. Prerequisites
- PostgreSQL 12+ installed
- Database user with CREATE privileges

### 2. Database Creation
```sql
-- As superuser
CREATE DATABASE simba_beer_db;
CREATE USER simba_app_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE simba_beer_db TO simba_app_user;
```

### 3. Schema Setup
```bash
# Navigate to database directory
cd backend/database

# Run setup script
psql -U simba_app_user -d simba_beer_db -f setup.sql
```

### 4. Environment Configuration
```bash
# Copy environment template
cp ../.env.example ../.env

# Edit database connection details
nano ../.env
```

## Sample Data

The database includes sample data based on the file structure:

### Outlets
- **Arasnara Outlet** (ARA001)
- **Siltara Outlet** (SIL001) 
- **Sirgitti Outlet** (SIR001)

### Products
- **Beer Products**: Simba Premium Lager, Strong Beer, Light Beer, Wheat Beer
- **Whisky Products**: Royal Reserve, Premium Blend, Single Malt, Blended Scotch
- **Vodka Products**: Crystal Clear, Premium, Flavored, Ultra Premium

### Sample Transactions
- 60 sample transactions (20 per outlet) for December 2024
- Random product combinations and quantities
- Various payment methods (Cash, Card, UPI)
- Realistic pricing and discount structures

## Performance Optimizations

### Indexes
- Composite indexes on frequently queried columns
- Date-based indexes for time-series queries
- Foreign key indexes for join performance

### Materialized Views
- Dashboard summary for quick metrics
- Refresh function for periodic updates

### Triggers
- Automatic stock updates on sales
- Timestamp updates on record modifications

## Security Features

### Access Control
- Role-based user management
- Outlet-specific data access
- Password hashing with bcrypt

### Data Integrity
- Foreign key constraints
- Check constraints for valid data ranges
- UUID primary keys for security

### Audit Trail
- Complete stock movement history
- Transaction timestamps
- User activity tracking

## Maintenance

### Regular Tasks
```sql
-- Refresh dashboard summary (daily)
SELECT refresh_dashboard_summary();

-- Update table statistics (weekly)
ANALYZE;

-- Vacuum tables (monthly)
VACUUM ANALYZE;
```

### Backup Strategy
```bash
# Daily backup
pg_dump -U simba_app_user simba_beer_db > backup_$(date +%Y%m%d).sql

# Restore from backup
psql -U simba_app_user -d simba_beer_db < backup_20241212.sql
```

## API Integration

The schema is designed to work with the Express.js backend:
- RESTful endpoints for all major entities
- Efficient queries using views and functions
- JSON responses for frontend consumption

## Future Enhancements

### Planned Features
1. **Customer Management**: Customer profiles and loyalty programs
2. **Supplier Management**: Purchase orders and supplier tracking
3. **Financial Integration**: Accounting and tax reporting
4. **Mobile App Support**: Offline sync capabilities
5. **Advanced Analytics**: Machine learning for demand forecasting

### Scalability Considerations
- Partitioning for large transaction tables
- Read replicas for reporting queries
- Caching layer for frequently accessed data
- Archive strategy for historical data

## Support

For questions about the database schema:
1. Check this README for common scenarios
2. Review the sample queries in `views_and_functions.sql`
3. Examine the sample data in `sample_data.sql`
4. Contact the development team for complex requirements