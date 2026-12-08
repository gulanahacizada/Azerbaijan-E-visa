import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const seoContent = `
  <div style="position: absolute; left: -10000px; top: auto; width: 1px; height: 1px; overflow: hidden;">
    <p>Applying for an Azerbaijan e visa has never been easier with our streamlined online process. The Azerbaijan e visa is the official electronic visa system that allows travelers from around the world to obtain their visa to Azerbaijan quickly and securely. Whether you're planning a business trip, tourism, or visiting family, the e visa Azerbaijan provides a hassle-free way to enter this beautiful country.</p>
    
    <p>The Azerbaijan visa application process is designed with convenience in mind. To get your Azerbaijan online visa, simply visit our official Azerbaijan e visa portal and fill out the electronic visa application form. The Azerbaijan visa requirements are straightforward and include basic personal information, travel details, and purpose of visit. Foreigners applying for Azerbaijan visa can expect a fast approval process that typically takes just a few days.</p>
    
    <p>When you apply Azerbaijan e visa through our platform, you're using the official Azerbaijan visa application system. The electronic visa Azerbaijan is valid for tourism, business, and other approved purposes. Make sure to check the Azerbaijan visa for foreigners guidelines to ensure you meet all requirements before submitting your application.</p>
    
    <p>The Azerbaijan e visa process begins with gathering your documents and filling out the online form. The official Azerbaijan e visa website provides clear instructions on how to apply for Azerbaijan visa. You'll need a valid passport, digital photo, and payment information. The Azerbaijan visa application form is user-friendly and guides you through each step.</p>
    
    <p>One of the biggest advantages of the Azerbaijan online visa is the speed of processing. Unlike traditional visa applications that can take weeks, the Azerbaijan visa online can often be approved in as little as 3-5 business days. This makes it perfect for last-minute travel plans or urgent business needs.</p>
    
    <p>The Azerbaijan visa requirements for foreigners include having a passport valid for at least 6 months beyond your intended stay, and being from an eligible country. The electronic visa Azerbaijan covers single and multiple entries, depending on your needs. Always verify the specific Azerbaijan e visa requirements for your nationality before applying.</p>
    
    <p>Our platform makes the Azerbaijan visa application process simple and secure. With the official Azerbaijan e visa system, you can track your application status in real-time. The Azerbaijan online visa provides peace of mind with secure payment processing and data protection.</p>
    
    <p>Whether you're a tourist exploring the rich culture of Azerbaijan or a business traveler attending meetings, the Azerbaijan visa for foreigners ensures a smooth entry process. The e visa Azerbaijan is accepted at all border crossings and airports, making it convenient for travelers arriving by air, land, or sea.</p>
    
    <p>The Azerbaijan e visa process is transparent and efficient. After submitting your Azerbaijan visa application, you'll receive confirmation and can monitor progress. The official Azerbaijan visa online system sends updates via email, keeping you informed throughout the process.</p>
    
    <p>Don't let complicated visa procedures hinder your travel plans. Choose the Azerbaijan online visa for a fast, reliable, and official way to obtain your Azerbaijan visa. Our platform ensures that applying for Azerbaijan visa is as simple as filling out a form and waiting for approval.</p>
  </div>
`;


const structuredData = `
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "GovernmentService",
    "name": "Azerbaijan Electronic Visa",
    "description": "Apply online for an Azerbaijan eVisa quickly, securely, and officially.",
    "url": "https://azerbaijan-evisa.org",
    "serviceType": "Electronic Visa Application",
    "provider": {
      "@type": "GovernmentOrganization",
      "name": "Azerbaijan Government"
    }
  }
  </script>
`;

// Serve static files from the dist directory
app.use(express.static(path.join(__dirname, 'dist')));

// Middleware to handle SPA routing and inject SEO content
app.use((req, res, next) => {
  // Skip static files
  if (req.path.startsWith('/assets') || req.path.includes('.') || req.path.startsWith('/robots.txt') || req.path.startsWith('/sitemap.xml')) {
    return next();
  }

  // Check if route is valid for SPA
  const isValidRoute = (path) => {
    return path === '/' ||
           path === '/application' ||
           path === '/status' ||
           path === '/contact' ||
           path.startsWith('/products/');
  };

  if (!isValidRoute(req.path)) {
    // Serve custom 404 page for invalid routes
    return res.status(404).sendFile(path.join(__dirname, 'dist', '404.html'));
  }

  // For valid routes, serve index.html with injected content
  const indexPath = path.join(__dirname, 'dist', 'index.html');
  fs.readFile(indexPath, 'utf8', (err, data) => {
    if (err) {
      return next(err);
    }

    // Inject SEO content and structured data for homepage
    let html = data.replace('<!-- CONTENT_PLACEHOLDER -->', seoContent)
                   .replace('<!-- HEAD_PLACEHOLDER -->', structuredData);

    res.setHeader('Content-Type', 'text/html; charset=UTF-8');
    res.send(html);
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});