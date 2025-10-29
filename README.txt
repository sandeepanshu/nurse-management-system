Nurse Management (React + Ant Design frontend, Node + MySQL backend)
--------------------------------------------------------------------

Quick start:

1) Backend
   - cd backend
   - npm install
   - Edit db.js credentials if needed (default: host=localhost, user=root, password='', database=nurse_db)
   - Run the SQL file init_db.sql in your MySQL server to create DB + sample data:
     mysql -u root -p < init_db.sql
   - npm start
   - Backend runs at http://localhost:5000

2) Frontend
   - cd frontend
   - npm install
   - npm run dev
   - Frontend runs at http://localhost:3000

Notes:
- Uses async/await in both backend and frontend.
- Table sorting works by clicking column headers (Ant Design built-in).
- Download Excel uses the 'xlsx' package.
- You can switch to CSV manually by using XLSX.utils.sheet_to_csv if you prefer CSV.
