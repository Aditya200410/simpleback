const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const dns = require('dns');
require('dotenv').config();

// Configure reliable DNS servers for MongoDB SRV resolution
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (err) {
  console.warn('Could not set custom DNS servers:', err.message);
}

// Set default environment variables if not provided
process.env.JWT_SECRET = process.env.JWT_SECRET || 'simple_admin_jwt_secret_key_2024_secure_token';
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://lightyagami98k:UN1cr0DnJwISvvgs@cluster0.uwkswmj.mongodb.net/cyber?retryWrites=true&w=majority&appName=Cluster0';
process.env.PORT = process.env.PORT || '5000';

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');
const solutionRoutes = require('./routes/solutions');
const dashboardRoutes = require('./routes/dashboard');
const categoryRoutes = require('./routes/categories');
const reviewRoutes = require('./routes/reviews');
const certificateRoutes = require('./routes/certificates');
const extraCategoryRoutes = require('./routes/extraCategories');
const enrollmentRoutes = require('./routes/enrollments');
const grcServiceRoutes = require('./routes/grcServices');
const grcCategoryRoutes = require('./routes/grcCategories');
const queryRoutes = require('./routes/queries');
const solutionCategoryRoutes = require('./routes/solutionCategories');
const paymentRoutes = require('./routes/payment');
const studentRoutes = require('./routes/students');
const blogRoutes = require('./routes/blogs');
const cookieConsentRoutes = require('./routes/cookieConsentRoutes');

const app = express();

// Trust proxy for Nginx/Load Balancers
app.set('trust proxy', 1);

// Middleware
const allowedOrigins = [
  'https://www.cyberatrix.com',
  'https://cyberatrix.com',
  'https://admin.cyberatrix.com',
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:5173',
  'http://localhost:5174'
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  optionsSuccessStatus: 200
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use('/photo', express.static(path.join(__dirname, 'photo')));
app.use('/api/photo', express.static(path.join(__dirname, 'photo')));

const upload = require('./middleware/upload');
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  const imageUrl = `/api/photo/${req.file.filename}`;
  res.json({
    success: true,
    message: 'Image uploaded successfully',
    imageUrl
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/solutions', solutionRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/extra-categories', extraCategoryRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/grc-services', grcServiceRoutes);
app.use('/api/grc-categories', grcCategoryRoutes);
app.use('/api/queries', queryRoutes);
app.use('/api/solution-categories', solutionCategoryRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/cookie-consent', cookieConsentRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running!',
    timestamp: new Date().toISOString()
  });
});

// Public courses routes (bypass middleware)
const Course = require('./models/Course');
app.get('/api/courses/public', async (req, res) => {
  try {
    const courses = await Course.find()
      .select('courseName slug category shortDescription pricing amount totalHours level status averageRating totalReviews instructorName createdBy')
      .populate('createdBy', 'email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      courses,
      total: courses.length
    });
  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch courses'
    });
  }
});

app.get('/api/courses/public/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('createdBy', 'email');

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    res.json({
      success: true,
      course
    });
  } catch (error) {
    console.error('Get course error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch course'
    });
  }
});

// Public solutions routes (bypass middleware)
const Solution = require('./models/Solution');
app.get('/api/solutions/public', async (req, res) => {
  try {
    const solutions = await Solution.find()
      .select('title slug category shortDescription icon duration complexity status priority createdBy')
      .populate('createdBy', 'email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      solutions,
      total: solutions.length
    });
  } catch (error) {
    console.error('Get solutions error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch solutions'
    });
  }
});

app.get('/api/solutions/public/:id', async (req, res) => {
  try {
    const solution = await Solution.findById(req.params.id)
      .populate('createdBy', 'email');

    if (!solution) {
      return res.status(404).json({
        success: false,
        message: 'Solution not found'
      });
    }

    res.json({
      success: true,
      solution
    });
  } catch (error) {
    console.error('Get solution error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch solution'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Database connection
const connectDB = async (retryCount = 0) => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || "mongodb+srv://lightyagami98k:UN1cr0DnJwISvvgs@cluster0.uwkswmj.mongodb.net/cyber?retryWrites=true&w=majority&appName=Cluster0");
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Database connection error:', error.message || error);
    if (retryCount < 5) {
      console.log(`Retrying database connection in 3 seconds... (Attempt ${retryCount + 1}/5)`);
      await new Promise(res => setTimeout(res, 3000));
      return connectDB(retryCount + 1);
    }
  }
};

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
};

startServer();
