# StockHub SMS

Simple Stock Management System using React, Node.js, Express, MySQL, and Tailwind CSS.

## Project Structure
- `backend-project` - Node.js backend with `server.js` and `db.sql`
- `frontend-project` - React frontend built with Vite and Tailwind CSS

## Setup Instructions

1. Create the MySQL database:
   - Run the SQL file in MySQL Workbench or from the command line:
     ```sql
     source c:/Users/user/Desktop/stockin/backend-project/db.sql;
     ```
   - This creates the `SMS` database and tables: `Product`, `Warehouse`, `StockTransaction`.

2. Backend
   - Open `backend-project` in a terminal
   - Run `npm install`
   - Start backend with `npm start`
   - The server listens on `http://localhost:4000`

3. Frontend
   - Open `frontend-project` in a terminal
   - Run `npm install`
   - Start frontend with `npm run dev`
   - The app opens on `http://localhost:5173`

## Login
- Username: `admin`
- Password: `password123`

## Notes
- All backend API routes are defined in `backend-project/server.js`
- The frontend is simple and beginner friendly, with separate pages for Product, Warehouse, Transactions, and Reports.
- Reports support daily, weekly, and monthly stock in/out counts.
