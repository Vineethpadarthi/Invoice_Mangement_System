const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Invoices table
  db.run(`CREATE TABLE IF NOT EXISTS invoices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    invoice_number TEXT NOT NULL,
    client_name TEXT NOT NULL,
    date TEXT NOT NULL,
    amount REAL NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('Paid', 'Unpaid', 'Pending')),
    user_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Auth Routes
// Sign up
app.post('/api/auth/signup', async (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Email, password, and name are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    db.run(
      'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
      [email, hashedPassword, name],
      function(err) {
        if (err) {
          if (err.message.includes('UNIQUE constraint')) {
            return res.status(400).json({ error: 'Email already exists' });
          }
          return res.status(500).json({ error: 'Error creating user' });
        }

        const token = jwt.sign({ id: this.lastID, email }, JWT_SECRET, { expiresIn: '24h' });
        res.status(201).json({ 
          message: 'User created successfully',
          token,
          user: { id: this.lastID, email, name }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    try {
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
      res.json({
        message: 'Login successful',
        token,
        user: { id: user.id, email: user.email, name: user.name }
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error' });
    }
  });
});

// Invoice Routes
// Get all invoices for authenticated user
app.get('/api/invoices', authenticateToken, (req, res) => {
  db.all(
    'SELECT * FROM invoices WHERE user_id = ? ORDER BY created_at DESC',
    [req.user.id],
    (err, invoices) => {
      if (err) {
        return res.status(500).json({ error: 'Error fetching invoices' });
      }
      res.json(invoices);
    }
  );
});

// Get single invoice
app.get('/api/invoices/:id', authenticateToken, (req, res) => {
  db.get(
    'SELECT * FROM invoices WHERE id = ? AND user_id = ?',
    [req.params.id, req.user.id],
    (err, invoice) => {
      if (err) {
        return res.status(500).json({ error: 'Error fetching invoice' });
      }
      if (!invoice) {
        return res.status(404).json({ error: 'Invoice not found' });
      }
      res.json(invoice);
    }
  );
});

// Create invoice
app.post('/api/invoices', authenticateToken, (req, res) => {
  const { invoice_number, client_name, date, amount, status } = req.body;

  if (!invoice_number || !client_name || !date || !amount || !status) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (!['Paid', 'Unpaid', 'Pending'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status. Must be Paid, Unpaid, or Pending' });
  }

  db.run(
    'INSERT INTO invoices (invoice_number, client_name, date, amount, status, user_id) VALUES (?, ?, ?, ?, ?, ?)',
    [invoice_number, client_name, date, amount, status, req.user.id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error creating invoice' });
      }
      res.status(201).json({
        id: this.lastID,
        invoice_number,
        client_name,
        date,
        amount,
        status,
        user_id: req.user.id
      });
    }
  );
});

// Update invoice
app.put('/api/invoices/:id', authenticateToken, (req, res) => {
  const { invoice_number, client_name, date, amount, status } = req.body;

  if (!invoice_number || !client_name || !date || !amount || !status) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (!['Paid', 'Unpaid', 'Pending'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status. Must be Paid, Unpaid, or Pending' });
  }

  db.run(
    'UPDATE invoices SET invoice_number = ?, client_name = ?, date = ?, amount = ?, status = ? WHERE id = ? AND user_id = ?',
    [invoice_number, client_name, date, amount, status, req.params.id, req.user.id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error updating invoice' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Invoice not found' });
      }
      res.json({
        id: req.params.id,
        invoice_number,
        client_name,
        date,
        amount,
        status
      });
    }
  );
});

// Delete invoice
app.delete('/api/invoices/:id', authenticateToken, (req, res) => {
  db.run(
    'DELETE FROM invoices WHERE id = ? AND user_id = ?',
    [req.params.id, req.user.id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error deleting invoice' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Invoice not found' });
      }
      res.json({ message: 'Invoice deleted successfully' });
    }
  );
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});

