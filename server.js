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

// Models
const Course = require('./models/Course');
const Solution = require('./models/Solution');
const GRCService = require('./models/GRCService');
const Blog = require('./models/Blog');

const app = express();

// Trust proxy for Nginx/Load Balancers
app.set('trust proxy', 1);
app.disable('etag');

// Prevent HTTP caching on API responses
app.use('/api', (req, res, next) => {
  res.set({
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0',
    'Surrogate-Control': 'no-store',
  });
  next();
});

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

// Auto-Updating Dynamic Sitemap Generator Endpoints
const generateDynamicSitemapXml = async () => {
  const SITE_URL = 'https://www.cyberatrix.com';
  const today = new Date().toISOString().split('T')[0];

  const generateSlug = (title) => {
    return (title || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const generateUrlEntry = (loc, lastmod, changefreq, priority) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

  const [courses, solutions, grcServices, blogs] = await Promise.all([
    Course.find().select('courseName slug title updatedAt').catch(() => []),
    Solution.find().select('title slug updatedAt').catch(() => []),
    GRCService.find().select('title slug updatedAt').catch(() => []),
    Blog.find().select('title slug updatedAt').catch(() => [])
  ]);

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

  <!-- Homepage -->
${generateUrlEntry(`${SITE_URL}/`, today, 'daily', '1.0')}

  <!-- Main & Key Service Pages -->
${generateUrlEntry(`${SITE_URL}/all-courses`, today, 'daily', '0.9')}
${generateUrlEntry(`${SITE_URL}/grc-services`, today, 'weekly', '0.9')}
${generateUrlEntry(`${SITE_URL}/solutions`, today, 'weekly', '0.9')}
${generateUrlEntry(`${SITE_URL}/iso-27001`, today, 'weekly', '0.9')}
${generateUrlEntry(`${SITE_URL}/achieve-iso-27001`, today, 'weekly', '0.9')}
${generateUrlEntry(`${SITE_URL}/iso-22301`, today, 'weekly', '0.8')}
${generateUrlEntry(`${SITE_URL}/soc-3`, today, 'weekly', '0.8')}
${generateUrlEntry(`${SITE_URL}/dpdp-compliance`, today, 'weekly', '0.8')}
${generateUrlEntry(`${SITE_URL}/about`, today, 'monthly', '0.7')}
${generateUrlEntry(`${SITE_URL}/contact`, today, 'monthly', '0.8')}
${generateUrlEntry(`${SITE_URL}/blog`, today, 'weekly', '0.8')}
${generateUrlEntry(`${SITE_URL}/blog/iso-27001-2022-implementation-guide-startups-smes`, today, 'weekly', '0.9')}
${generateUrlEntry(`${SITE_URL}/policy`, today, 'yearly', '0.3')}
${generateUrlEntry(`${SITE_URL}/download-certificate`, today, 'monthly', '0.5')}
`;

  if (courses.length > 0) {
    xml += `\n  <!-- Courses (${courses.length}) -->\n`;
    for (const c of courses) {
      const slug = c.slug || generateSlug(c.courseName || c.title);
      const lastmod = c.updatedAt ? new Date(c.updatedAt).toISOString().split('T')[0] : today;
      xml += generateUrlEntry(`${SITE_URL}/course/${slug}`, lastmod, 'weekly', '0.8') + '\n';
    }
  }

  if (grcServices.length > 0) {
    xml += `\n  <!-- GRC Services (${grcServices.length}) -->\n`;
    for (const s of grcServices) {
      const slug = s.slug || generateSlug(s.title);
      const lastmod = s.updatedAt ? new Date(s.updatedAt).toISOString().split('T')[0] : today;
      xml += generateUrlEntry(`${SITE_URL}/grc-services/${slug}`, lastmod, 'weekly', '0.8') + '\n';
    }
  }

  if (solutions.length > 0) {
    xml += `\n  <!-- Solutions (${solutions.length}) -->\n`;
    for (const sol of solutions) {
      const slug = sol.slug || generateSlug(sol.title);
      const lastmod = sol.updatedAt ? new Date(sol.updatedAt).toISOString().split('T')[0] : today;
      xml += generateUrlEntry(`${SITE_URL}/solution/${slug}`, lastmod, 'monthly', '0.7') + '\n';
    }
  }

  if (blogs.length > 0) {
    xml += `\n  <!-- Blog Posts (${blogs.length}) -->\n`;
    for (const b of blogs) {
      const slug = b.slug || generateSlug(b.title);
      const lastmod = b.updatedAt ? new Date(b.updatedAt).toISOString().split('T')[0] : today;
      xml += generateUrlEntry(`${SITE_URL}/blog/${slug}`, lastmod, 'monthly', '0.6') + '\n';
    }
  }

  xml += `\n</urlset>\n`;

  // Also auto-sync to simple/public/sitemap.xml if accessible locally
  try {
    const fs = require('fs');
    const sitemapPath = path.join(__dirname, '../simple/public/sitemap.xml');
    fs.writeFileSync(sitemapPath, xml);
  } catch (err) {
    // Ignore if not local filesystem
  }

  return xml;
};

const handleSitemapRequest = async (req, res) => {
  try {
    const xml = await generateDynamicSitemapXml();
    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (error) {
    console.error('Dynamic sitemap error:', error);
    res.status(500).send('Error generating sitemap');
  }
};

app.get('/sitemap.xml', handleSitemapRequest);
app.get('/api/sitemap.xml', handleSitemapRequest);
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
