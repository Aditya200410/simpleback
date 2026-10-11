const mongoose = require('mongoose');
const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (err) {}
require('dotenv').config();
const Solution = require('./models/Solution');

const updateDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://lightyagami98k:UN1cr0DnJwISvvgs@cluster0.uwkswmj.mongodb.net/cyber?retryWrites=true&w=majority&appName=Cluster0');
    console.log('Connected to DB');
    
    const slug = 'mobile-device-management-mdm-implementation';
    const title = 'Mobile Device Management (MDM) Implementation Services | CyberAtrix';
    const desc = 'Secure and manage company devices with CyberAtrix\'s Mobile Device Management (MDM) implementation services, built for compliance and enterprise mobility.';

    const result = await Solution.updateOne(
      { slug: slug },
      { $set: { metaTitle: title, metaDescription: desc } }
    );
    if (result.matchedCount > 0) {
      console.log(`Updated slug in Solution: ${slug}`);
    } else {
      console.log(`Warning: Slug not found in Solution: ${slug}`);
    }
  } catch (e) {
    console.error(e);
  } finally {
    process.exit(0);
  }
};

updateDB();
