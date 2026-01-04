# Invoice Management System

A full-stack Invoice Management System built with React.js frontend and Express.js backend, using SQLite as the database. This application allows users to create, view, update, and delete invoices with user authentication.

## Tech Stack

### Frontend
- **React.js** - UI library
- **React Router DOM** - Navigation and routing
- **Axios** - HTTP client for API requests
- **CSS3** - Styling with responsive design

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **bcryptjs** - Password hashing
- **jsonwebtoken** - Authentication tokens
- **CORS** - Cross-origin resource sharing

## Features

### Core Features
- ✅ User Authentication (Login & Sign Up)
- ✅ Create, Read, Update, Delete (CRUD) operations for invoices
- ✅ Invoice fields: Invoice Number, Client Name, Date, Amount, Status (Paid/Unpaid/Pending)
- ✅ Form validation for all input fields
- ✅ Protected routes with authentication
- ✅ Responsive design for mobile and desktop

### Bonus Features
- ✅ **Sorting**: Sort invoices by Date, Amount, Invoice Number, or Client Name (Ascending/Descending)
- ✅ **Filtering**: Filter invoices by status (All, Paid, Unpaid, Pending)
- ✅ Clean and modern UI with status badges
- ✅ User-specific invoice management (users can only see their own invoices)

## Project Structure

```
Invoice Management System/
├── backend/
│   ├── server.js              # Express server and API routes
│   ├── package.json           # Backend dependencies
│   ├── .env.example           # Environment variables template
│   └── .gitignore            # Git ignore file
├── frontend/
│   ├── public/
│   │   └── index.html        # HTML template
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js      # Login page
│   │   │   ├── SignUp.js     # Sign up page
│   │   │   ├── Home.js       # Invoice list page
│   │   │   └── InvoiceForm.js # Create/Edit invoice form
│   │   ├── context/
│   │   │   └── AuthContext.js # Authentication context
│   │   ├── App.js            # Main app component with routing
│   │   ├── App.css           # Application styles
│   │   ├── index.js          # React entry point
│   │   └── index.css         # Global styles
│   └── package.json          # Frontend dependencies
└── README.md                 # This file
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Edit the `.env` file and set your configuration:
```
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
```

5. Start the backend server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```
REACT_APP_API_URL=http://localhost:5000
```

If you don't create this file, it will default to `http://localhost:5000`

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## How to Run Locally

1. **Start the Backend Server:**
   ```bash
   cd backend
   npm install
   npm start
   ```

2. **Start the Frontend Server (in a new terminal):**
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Access the Application:**
   - Open your browser and navigate to `http://localhost:3000`
   - Sign up for a new account or login with existing credentials
   - Start creating and managing invoices!

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
  - Body: `{ email, password, name }`
- `POST /api/auth/login` - Login user
  - Body: `{ email, password }`

### Invoices
- `GET /api/invoices` - Get all invoices for authenticated user
- `GET /api/invoices/:id` - Get a single invoice
- `POST /api/invoices` - Create a new invoice
  - Body: `{ invoice_number, client_name, date, amount, status }`
- `PUT /api/invoices/:id` - Update an invoice
  - Body: `{ invoice_number, client_name, date, amount, status }`
- `DELETE /api/invoices/:id` - Delete an invoice

**Note:** All invoice endpoints require authentication via JWT token in the Authorization header.

## Database Schema

### Users Table
- `id` (INTEGER PRIMARY KEY)
- `email` (TEXT UNIQUE NOT NULL)
- `password` (TEXT NOT NULL) - Hashed with bcrypt
- `name` (TEXT NOT NULL)
- `created_at` (DATETIME)

### Invoices Table
- `id` (INTEGER PRIMARY KEY)
- `invoice_number` (TEXT NOT NULL)
- `client_name` (TEXT NOT NULL)
- `date` (TEXT NOT NULL)
- `amount` (REAL NOT NULL)
- `status` (TEXT NOT NULL) - Must be 'Paid', 'Unpaid', or 'Pending'
- `user_id` (INTEGER NOT NULL) - Foreign key to users table
- `created_at` (DATETIME)

## Features in Detail

### Authentication
- Secure password hashing using bcrypt
- JWT token-based authentication
- Protected routes on the frontend
- Token stored in localStorage

### Invoice Management
- Full CRUD operations
- Real-time validation
- Status badges with color coding
- Date formatting for better readability
- Amount formatting with currency symbol

### Sorting & Filtering
- **Sort by:** Date, Amount, Invoice Number, Client Name
- **Sort order:** Ascending or Descending
- **Filter by:** Status (All, Paid, Unpaid, Pending)
- Click on table headers to sort
- Visual indicators for sort direction

## Deployment

### Backend Deployment (Render/Heroku)
1. Push your code to GitHub
2. Connect your repository to Render/Heroku
3. Set environment variables (PORT, JWT_SECRET)
4. Deploy the backend service

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```
2. Set environment variable `REACT_APP_API_URL` to your backend URL
3. Deploy the `build` folder to Vercel/Netlify

## Screenshots

### Login Page
- Clean login form with email and password fields
- Link to sign up page for new users

### Sign Up Page
- Registration form with name, email, and password
- Password validation (minimum 6 characters)

### Home Page
- List of all invoices in a table format
- Filter and sort options
- Action buttons for edit and delete
- Status badges with color coding
- "New Invoice" button

### Invoice Form
- Create new invoice or edit existing one
- All required fields with validation
- Date picker for date selection
- Status dropdown with three options
- Cancel and submit buttons

## Future Enhancements

- Export invoices to PDF
- Email invoice functionality
- Invoice templates
- Advanced search functionality
- Invoice analytics and reports
- Multi-currency support
- Invoice numbering automation

## License

This project is open source and available for educational purposes.

## Author

Invoice Management System - Full Stack Development Project

