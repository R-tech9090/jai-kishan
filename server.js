import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const SECRET_KEY = 'jaikisan_secret_key';

// Mock Database
const users = [
  { id: 1, phone: '9876543210', password: 'password123', name: 'Raju Kumar', location: 'Hubli, Karnataka', type: 'Farmer' }
];

// Login Endpoint
app.post('/api/login', (req, res) => {
  const { phone, password } = req.body;
  const user = users.find(u => u.phone === phone && u.password === password);
  
  if (user) {
    const token = jwt.sign({ id: user.id, name: user.name }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ success: true, token, user: { name: user.name, location: user.location, type: user.type } });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Get User Profile (Protected)
app.get('/api/profile', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });
  
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    const user = users.find(u => u.id === decoded.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    res.json({ success: true, user: { name: user.name, location: user.location, type: user.type } });
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend Server running on http://localhost:${PORT}`);
});
