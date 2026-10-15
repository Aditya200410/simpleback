const mongoose = require('mongoose');
const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (err) {
  console.warn('Could not set custom DNS servers:', err.message);
}
require('dotenv').config();
const GRCService = require('./models/GRCService');
const Solution = require('./models/Solution');

const updates = [
  { slug: 'mobile-device-management-mdm-implementation', title: 'Mobile Device Management (MDM) Implementation Services | CyberAtrix', desc: "Secure and manage company devices with CyberAtrix's Mobile Device Management (MDM) implementation services, built for compliance and enterprise mobility." },
  { slug: 'iso-9001-quality-management-systems-consultation-and-certification', title: 'ISO 9001 Quality Management Systems Consultation | CyberAtrix', desc: 'Get expert ISO 9001 Quality Management System consultation and certification support from CyberAtrix to improve processes and boost customer satisfaction.' },
  { slug: 'iso-27001-information-security-management-systems-isms-consultation-and-certification', title: 'ISO 27001 ISMS Consultation & Certification | CyberAtrix', desc: 'CyberAtrix offers end-to-end ISO 27001 ISMS consultation and certification services to help you build a robust information security management framework.' },
  { slug: 'soc-2-type-1-audit-services', title: null, desc: "Prepare for and pass your SOC 2 Type 1 audit with CyberAtrix's expert guidance, covering control design assessment across all five trust service criteria." },
  { slug: 'soc-2-type-2-audit-services', title: null, desc: 'CyberAtrix helps you achieve SOC 2 Type 2 compliance by assessing the operating effectiveness of your controls over time, building trust with customers.' },
  { slug: 'soc-1-audit-report-services', title: null, desc: 'Get expert support for SOC 1 audit reporting from CyberAtrix, helping service organizations demonstrate strong internal controls over financial reporting.' },
  { slug: 'pci-dss-payment-card-industry-data-security-standard-consultation-and-compliance', title: 'PCI DSS 4.0.1 Compliance Consulting in India | CyberAtrix', desc: 'Get PCI DSS 4.0.1 ready with CDE scoping, gap assessment, pen testing support and remediation. Practical help for payment and SaaS teams.' },
  { slug: 'hitrust-ai-extended-healthcare-framework-for-ai-systems-consultation-and-certification', title: 'Expert Consultation for HITRUST AI Healthcare Framework | CyberAtrix', desc: "Elevate your healthcare security with CyberAtrix's expert consultation on the HITRUST AI Healthcare Framework. Start your compliance journey now." },
  { slug: 'gdpr-general-data-protection-regulation-consultation-and-compliance', title: 'GDPR Compliance Consultation Services for Your Business | CyberAtrix', desc: 'Get customized GDPR compliance solutions for your business with CyberAtrix. Expert consultations to safeguard your data and ensure legal adherence.' },
  { slug: 'vapt-on-premises-infrastructure-vulnerability-assessment-penetration-testing', title: 'Enhance Security with On-Premises VAPT Services | CyberAtrix', desc: "Strengthen your defenses with CyberAtrix's on-premises VAPT services. Explore vulnerabilities and enhance your security today!" },
  { slug: 'vapt-saas-application-vulnerability-assessment-penetration-testing', title: 'Secure Your SaaS: VAPT Services for Applications | CyberAtrix', desc: 'Secure your SaaS applications with our VAPT services. Cyberatrix offers comprehensive vulnerability assessments and penetration testing for peace of mind.' },
  { slug: 'vapt-web-application-vulnerability-assessment-penetration-testing', title: 'Expert VAPT Services for Web Application Security | CyberAtrix', desc: 'CyberAtrix offers expert VAPT services to secure your web applications. Stay protected against vulnerabilities and ensure peace of mind!' },
  { slug: 'hipaa-health-insurance-portability-and-accountability-act-consultation-and-compliance', title: 'HIPAA Compliance Consulting for Your Business Needs | CyberAtrix', desc: "Ensure your business meets HIPAA standards with CyberAtrix's expert consulting services. Protect patient data and avoid costly penalties today!" },
  { slug: 'source-code-review-comprehensive-security-code-analysis-and-review', title: 'Source Code Review & Security Code Analysis | CyberAtrix', desc: 'Identify security vulnerabilities in your application code with CyberAtrix source code review services. Get comprehensive security code analysis, vulnerability detection and actionable remediation guidance.' },
  { slug: 'virtual-ciso-part-time-outsourced-chief-information-security-officer-services', title: 'Virtual CISO (vCISO) Services | Outsourced Chief Information Security Officer | CyberAtrix', desc: 'Strengthen your cybersecurity strategy with CyberAtrix Virtual CISO services. Get experienced security leadership, risk management, compliance guidance and strategic cybersecurity support without a full-time CISO.' },
  { slug: 'virtual-dpo-part-time-outsourced-data-protection-officer-services', title: 'Virtual DPO Services | Outsourced Data Protection Officer | CyberAtrix', desc: 'Get expert Virtual DPO services from CyberAtrix for data protection, privacy compliance, risk management and regulatory support. Flexible outsourced Data Protection Officer services for growing businesses.' },
  { slug: 'vapt-mobile-application-vulnerability-assessment-penetration-testing-android-ios', title: 'Mobile App VAPT | Android & iOS Vulnerability Assessment & Penetration Testing | CyberAtrix', desc: 'Secure Android and iOS applications with CyberAtrix mobile app VAPT. Identify vulnerabilities, authentication flaws, API risks and security weaknesses through comprehensive mobile application penetration testing.' },
  { slug: 'vapt-cloud-infrastructure-vulnerability-assessment-penetration-testing', title: 'Cloud Infrastructure VAPT | Cloud Vulnerability Assessment & Penetration Testing | CyberAtrix', desc: 'Secure your cloud infrastructure with CyberAtrix VAPT services. Identify vulnerabilities, misconfigurations and security risks across cloud environments through comprehensive vulnerability assessment and penetration testing.' },
  { slug: 'cisf-implementation-and-review-cybersecurity-information-sharing-and-forecast-framework', title: 'CISF Implementation & Review Services | CyberAtrix', desc: 'Expert CISF implementation and review services. We help you establish cybersecurity information sharing, threat intelligence integration, and security forecasting frameworks.' },
  { slug: 'risk-management-as-a-service-continuous-risk-identification-assessment-and-mitigation', title: 'Risk Management as a Service (RMaaS) | CyberAtrix', desc: 'Continuous Risk Management as a Service (RMaaS). We provide ongoing risk identification, assessment, monitoring, and mitigation support for your organization.' },
  { slug: 'business-process-control-testing-comprehensive-business-controls-audit-services', title: 'Business Process Control Testing & Audit Service | CyberAtrix', desc: 'Comprehensive Business Process Control Testing services. We audit financial, operational, and compliance controls to ensure integrity and mitigate business risks.' },
  { slug: 'it-general-controls-testing-comprehensive-it-controls-audit-services', title: 'IT General Controls Testing & Audit Services | CyberAtrix', desc: 'Strengthen IT governance with IT General Controls testing and audit services. Assess access, change management, operations and IT controls with CyberAtrix.' },
  { slug: 'third-party-auditing-services', title: 'Third-Party Auditing Services | Vendor Risk & Compliance | CyberAtrix', desc: 'Assess third-party security, compliance and vendor risks with independent third-party auditing services. Strengthen vendor controls and reduce compliance gaps.' },
  { slug: 'ghg-assurance-greenhouse-gas-emissions-data-verification-and-assurance', title: 'GHG Assurance & Greenhouse Gas Verification Services | CyberAtrix', desc: 'Verify and strengthen greenhouse gas emissions data with GHG assurance services. Independent emissions data verification and assurance for credible reporting.' },
  { slug: 'esg-certification-environmental-social-and-governance-standards-certification', title: 'ESG Certification Services | Environmental, Social & Governance | CyberAtrix', desc: 'Build confidence in your ESG practices with ESG certification services covering environmental, social and governance standards, controls and reporting requirements.' },
  { slug: 'esg-assurance-independent-verification-of-esg-data-and-reporting', title: 'ESG Assurance & Independent ESG Data Verification | CyberAtrix', desc: 'Improve ESG reporting confidence with independent ESG assurance and data verification services. Validate ESG information, controls and reporting for greater transparency.' },
  { slug: 'esg-assessments-environmental-social-and-governance-performance-evaluation', title: 'ESG Assessment & Evaluation Services India | CyberAtrix', desc: 'Enhance your business with ESG Assessment & Evaluation Services in India from CyberAtrix, ensuring sustainable growth and responsible practices.' },
  { slug: 'sox-internal-audit-support-services', title: 'Enhance Compliance with SOX Internal Audit Support | CyberAtrix', desc: 'Strengthen your SOX compliance with expert internal audit support from CyberAtrix. Ensure accuracy and transparency in your financial reporting today.' },
  { slug: 'iso-50001-energy-management-systems-consultation-and-certification', title: 'ISO 50001 Certification with Expert Guidance | CyberAtrix', desc: 'Elevate your energy management with ISO 50001 certification. Partner with CyberAtrix for expert guidance and unlock sustainable efficiency today.' },
  { slug: 'internal-audit-co-sourcing-services', title: 'Enhance Compliance with Internal Audit Co-Sourcing Services | CyberAtrix', desc: "Strengthen your compliance framework with CyberAtrix's Internal Audit Co-Sourcing Services. Unlock the benefits of expert collaboration for your organization!" },
  { slug: 'nist-implementation-national-institute-of-standards-and-technology-controls-and-guidelines-consultation', title: 'NIST CSF & 800-53 Implementation Consulting | CyberAtrix', desc: 'Put NIST CSF 2.0 and SP 800-53 controls into practice. Gap assessment, control mapping and a clear roadmap so you can show real maturity.' },
  { slug: 'iso-42001-ai-management-systems-aims-consultation-and-certification', title: 'ISO 42001 AI Management System Consulting | CyberAtrix', desc: 'Build an AI management system that meets ISO/IEC 42001. We help with AI risk assessment, policies, controls and certification audit readiness.' },
  { slug: 'iso-45001-occupational-health-and-safety-management-systems-consultation-and-certification', title: 'ISO 45001 Certification Consulting in India | CyberAtrix', desc: 'Cut workplace risk and get ISO 45001 certified. Hazard identification, OH&S system design, internal audits and certification support.' },
  { slug: 'business-process-control-testing-services', title: 'Business Process Controls Testing Services | CyberAtrix', desc: 'Find out if your business process controls actually work. Walkthroughs plus design and operating effectiveness testing for SOX and ICFR needs.' },
  { slug: 'iso-14001-environmental-management-systems-consultation-and-certification', title: 'ISO 14001 Certification Consulting in India | CyberAtrix', desc: 'Set up an ISO 14001 environmental management system that fits how you operate. Gap analysis, impact register, training and audit support.' },
  { slug: 'it-general-controls-testing-audit-services', title: 'IT General Controls (ITGC) Testing & Audit | CyberAtrix', desc: 'ITGC testing across access, change management, operations and backups. Clear findings and fixes to support SOX, SOC and external audits.' },
  { slug: 'kosher-jewish-dietary-law-certification-consultation-and-certification', title: 'Kosher Certification Consulting & Support | CyberAtrix', desc: 'Get ready for kosher certification with facility review, ingredient and process checks, documentation and certifying agency audit support.' },
  { slug: 'halal-islamic-food-certification-consultation-and-certification', title: 'Halal Food Certification Consulting Services | CyberAtrix', desc: 'Halal certification made simpler. We help food makers and exporters with gap review, halal assurance documentation, supply chain checks and audit.' },
  { slug: 'fssc-food-safety-system-certification-consultation-and-certification', title: 'Expert FSSC 22000 Consulting - Food Safety Certification | CyberAtrix', desc: "Achieve food safety excellence with CyberAtrix's expert FSSC 22000 consulting services. Ensure compliance and boost your certification success today!" },
  { slug: 'haccp-hazard-analysis-and-critical-control-points-consultation-and-implementation', title: 'HACCP Certification & Implementation Consulting | CyberAtrix', desc: 'CyberAtrix offers expert HACCP certification and implementation consulting. Safeguard your food processes and ensure compliance with industry standards.' },
  { slug: 'iso-22000-food-safety-management-systems-consultation-and-certification', title: 'ISO 22000 Food Safety Certification Consulting | CyberAtrix', desc: "Elevate your food safety standards with CyberAtrix's expert ISO 22000 consulting. Get certified and enhance your business reputation effortlessly!" },
  { slug: 'iso-22301-business-continuity-management-systems-consultation-and-certification', title: 'ISO 22301 Business Continuity Consulting Services | CyberAtrix', desc: "Strengthen your resilience with CyberAtrix's ISO 22301 Business Continuity Consulting Services. Protect your business and ensure continuity effortlessly!" },
  { slug: 'adversarial-machine-learning-ml-security-consultation-and-implementation', title: 'Adversarial ML & AI Model Security Consulting Services | CyberAtrix', desc: "Secure your AI and ML models with CyberAtrix's consulting services. Our experts provide customized solutions for adversarial security challenges." },
  { slug: 'nist-ai-rmf-ai-risk-management-framework-consultation-and-implementation', title: 'NIST AI RMF Implementation - Expert Consulting Services | CyberAtrix', desc: "Elevate your AI risk management with CyberAtrix's NIST AI RMF consulting services. Get started on securing your AI today!" },
  { slug: 'dora-compliance-digital-operational-resilience-act-consultation-and-implementation', title: 'DORA Compliance Consulting & Implementation | CyberAtrix', desc: 'Ensure your organization meets DORA compliance with expert consulting and implementation services from CyberAtrix. Secure your digital future today.' },
  { slug: 'dpdp-act-digital-personal-data-protection-act-consultation-and-compliance', title: 'DPDP Act Compliance Consulting in India | CyberAtrix', desc: "Get ready for India's DPDP Act: data mapping, consent, privacy notices, breach response and Data Fiduciary duties, made practical." },
  { slug: 'hitrust-healthcare-information-trust-alliance-framework-consultation-and-certification', title: 'Expert HITRUST Certification Consulting Services | CyberAtrix', desc: "Secure your HITRUST certification with CyberAtrix's professional consulting services. Elevate your compliance and cybersecurity strategy now!" },
  { slug: 'tisax-trusted-information-security-assessment-exchange-consultation-and-certification', title: 'Achieve TISAX Certification for Enhanced Security | CyberAtrix', desc: "Achieve TISAX certification for automotive supply chain cybersecurity with CyberAtrix. Expert VDA ISA consultation, gap assessment, and audit support." },
  { slug: 'csa-star-cloud-security-alliance-security-trust-assurance-and-risk-consultation-and-certification', title: 'Elevate Your Security: CSA STAR Certification Service | CyberAtrix', desc: "Transform your security landscape with CSA STAR Certification Service by CyberAtrix. Elevate your brand's reputation." },
  { slug: 'iso-20000-1-it-service-management-itsm-consultation-and-certification', title: 'ISO 20000-1 ITSM Certification Consulting | CyberAtrix', desc: 'Enhance your IT service management with ISO 20000-1 certification consulting from CyberAtrix. Achieve excellence and compliance in your IT operations.' },
  { slug: 'iso-27018-protection-of-personally-identifiable-information-pii-in-public-clouds-consultation-and-certification', title: 'ISO 27018 Cloud PII Protection Consulting | CyberAtrix', desc: "Secure your cloud infrastructure with CyberAtrix's ISO 27018 consulting, focusing on comprehensive PII protection and compliance for your business needs." },
  { slug: 'iso-27017-cloud-security-consultation-and-certification', title: 'Expert ISO 27017 Cloud Security Consulting Services | CyberAtrix', desc: 'Secure your cloud environment with ISO 27017 consulting services from CyberAtrix. Expert advice to enhance your security posture and compliance!' },
  { slug: 'iso-27701-privacy-information-management-systems-pims-consultation-and-certification', title: 'ISO 27701 PIMS Certification Consulting | CyberAtrix', desc: 'Transform your data privacy practices with ISO 27701 PIMS certification consulting by CyberAtrix. Achieve compliance and protect your business reputation.' }
];

const updateDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://lightyagami98k:UN1cr0DnJwISvvgs@cluster0.uwkswmj.mongodb.net/cyber?retryWrites=true&w=majority&appName=Cluster0');
    console.log('Connected to MongoDB');
    
    let updatedCount = 0;
    
    for (const update of updates) {
      let updateFields = {};
      if (update.title && update.title !== 'No Change') {
        updateFields.metaTitle = update.title;
      }
      if (update.desc && update.desc !== 'No Change') {
        updateFields.metaDescription = update.desc;
      }
      
      if (Object.keys(updateFields).length > 0) {
        let result = await GRCService.updateOne(
          { slug: update.slug },
          { $set: updateFields }
        );
        if (result.matchedCount > 0) {
          console.log(`Updated GRCService: ${update.slug}`);
          updatedCount++;
        } else {
          const solResult = await Solution.updateOne(
            { slug: update.slug },
            { $set: updateFields }
          );
          if (solResult.matchedCount > 0) {
            console.log(`Updated Solution: ${update.slug}`);
            updatedCount++;
          } else {
            console.log(`Warning: Slug not found in GRCService or Solution: ${update.slug}`);
          }
        }
      }
    }
    console.log(`Finished updating ${updatedCount} services/solutions.`);
  } catch (e) {
    console.error('Error updating DB:', e);
  } finally {
    process.exit(0);
  }
};

updateDB();
