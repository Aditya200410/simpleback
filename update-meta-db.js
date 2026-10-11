const mongoose = require('mongoose');
const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (err) {
  console.warn('Could not set custom DNS servers:', err.message);
}
const Blog = require('./models/Blog');
require('dotenv').config();

const updateBlogs = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://lightyagami98k:UN1cr0DnJwISvvgs@cluster0.uwkswmj.mongodb.net/cyber?retryWrites=true&w=majority&appName=Cluster0');
    console.log('Connected to DB');

    const blogUpdates = [
      {
        slug: 'hack-the-right-way-your-2025-roadmap-to-a-successful-ethical-hacking-career',
        metaTitle: 'Become an Ethical Hacker: Career Path, Skills & Certifications | CyberAtrix',
        metaDescription: 'Guide to ethical hacking career roadmap, key cybersecurity certifications, practical skills, and penetration testing knowledge needed to succeed by CyberAtrix',
        keywords: 'cybersecurity, GRC, compliance, security, CyberAtrix'
      },
      {
        slug: 'when-hackers-take-the-wheel-understanding-remote-access-trojans-rats-in-cybersecurity',
        metaTitle: 'Understanding Remote Access Trojans: Risks, Detection & Prevention | CyberAtrix',
        metaDescription: 'Cybersecurity best practices how Remote Access Trojans enable hackers to take control of devices and evade detection, warning signs and prevention by CyberAtrix',
        keywords: 'cybersecurity, GRC, compliance, security, CyberAtrix, Remote Access Trojan, RAT cybersecurity, RAT malware, remote access attack, malware detection, cybersecurity threats, trojan virus, endpoint security, cyber attack prevention, network security'
      },
      {
        slug: 'the-role-of-machine-learning-in-threat-detection-how-ai-is-transforming-cybersecurity',
        metaTitle: 'How AI & Machine Learning Are Transforming Cybersecurity Threat Detection | CyberAtrix',
        metaDescription: 'Explore the future of cybersecurity and threat detection with Machine Learning and AI. CyberAtrix offers insights to protect your organization effectively.',
        keywords: 'cybersecurity, GRC, compliance, security, CyberAtrix, machine learning in cybersecurity, AI threat detection, cybersecurity AI, machine learning threat detection, AI cybersecurity solutions, cyber threat intelligence, behavioral analytics, anomaly detection, automated incident response, cybersecurity automation'
      },
      {
        slug: 'don-t-take-the-bait-smart-ways-to-spot-and-stop-phishing-attacks-in-2025',
        metaTitle: 'Effective Tips to Stop Phishing Attacks | CyberAtrix',
        metaDescription: 'Stay safe online with effective tips to combat phishing attacks. Get experts insights from CyberAtrix to help you recognize and avoid these cyber threats.',
        keywords: 'cybersecurity, GRC, compliance, security, CyberAtrix'
      },
      {
        slug: 'your-dns-is-being-targeted-here-s-how-to-fight-back',
        metaTitle: 'Protect Your DNS: Tips for Cybersecurity from Attacks | CyberAtrix',
        metaDescription: "Safeguard your DNS from threats with CyberAtrix's expert advice. Practical guide to enhance your security and protect your online identity.",
        keywords: 'cybersecurity, GRC, compliance, security, CyberAtrix'
      },
      {
        slug: 'the-role-of-ai-and-machine-learning-in-threat-detection-and-incident-response',
        metaTitle: 'Future of Cybersecurity with AI and Machine Learning | CyberAtrix',
        metaDescription: 'Explore the future of cybersecurity with AI and machine learning. Learn how to safeguard threats with professional insights and strategies from CyberAtrix',
        keywords: 'cybersecurity, GRC, compliance, security, CyberAtrix'
      },
      {
        slug: 'data-privacy-the-new-digital-currency-in-a-connected-world',
        metaTitle: 'Data Privacy in a Connected World: Protecting Your Digital Assets',
        metaDescription: 'Protect your digital assets in a connected world. Discover effective data privacy measures to safeguard your information from emerging threats.',
        keywords: 'cybersecurity, GRC, compliance, security, CyberAtrix'
      }
    ];

    for (const update of blogUpdates) {
      const result = await Blog.findOneAndUpdate(
        { slug: update.slug },
        { 
          $set: { 
            metaTitle: update.metaTitle,
            metaDescription: update.metaDescription,
            // Assuming the schema has a keywords field, otherwise we skip
            ...(Blog.schema.paths.keywords || Blog.schema.paths.tags ? { metaKeywords: update.keywords } : {})
          } 
        },
        { new: true }
      );
      if (result) {
        console.log(`Updated blog: ${update.slug}`);
      } else {
        console.log(`Blog NOT FOUND: ${update.slug}`);
      }
    }

    console.log('Blog Update Complete.');
    process.exit(0);
  } catch (error) {
    console.error('Error updating DB:', error);
    process.exit(1);
  }
};

updateBlogs();
