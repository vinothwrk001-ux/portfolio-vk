export const projects = [
  {
    id: 'daya-creatives',
    slug: 'daya-creatives',
    featured: true,
    category: 'Full Stack E-Commerce',
    title: 'Daya Creatives — E-Commerce & Admin Platform',
    shortTitle: 'Daya Creatives',
    role: 'Full Stack Developer',
    duration: 'Apr – Jun 2026',
    description:
      'Full-stack e-commerce web application featuring a responsive customer storefront, Razorpay online payments, WhatsApp order notifications, and an administrative management dashboard deployed on Hostinger/Linux.',
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'Tailwind CSS',
      'Razorpay',
      'WhatsApp Integration',
      'Hostinger / Linux',
    ],
    liveUrl: 'https://dayacreatives.com',
    repoUrl: null,
    screenshots: [], // Add real verified screenshot paths when supplied
    diagramType: 'ecommerce',
    metrics: [
      { label: 'Deployment', value: 'Hostinger / Linux', note: 'Live Production' },
      { label: 'Payment Gateway', value: 'Razorpay', note: 'Online Checkout' },
      { label: 'Notifications', value: 'WhatsApp', note: 'Order Alerts' },
    ],
    problem:
      'The business needed an online storefront where customers could browse products, complete secure digital checkout, and track orders—paired with an internal admin panel to update inventory and receive instant order alerts without manual follow-up.',
    solution:
      'Built a decoupled MERN-stack platform with a Tailwind-styled React storefront, an Express REST API backed by MongoDB, Razorpay payment verification, WhatsApp order notifications, and an authenticated admin dashboard deployed to Linux.',
    contributions: [
      'Developed and deployed the complete full-stack e-commerce website with both customer storefront and admin panel.',
      'Implemented product management, shopping cart state, checkout flow, order tracking, and Razorpay online payment integration.',
      'Integrated automated WhatsApp order notifications and deployed the production build on Hostinger/Linux.',
    ],
    architecture: [
      { layer: 'Customer Storefront', detail: 'React.js + Tailwind CSS responsive UI for catalog browsing, cart, checkout, and order tracking.' },
      { layer: 'Admin Dashboard', detail: 'Authenticated management view for product CRUD, order status updates, and fulfillment control.' },
      { layer: 'REST API Server', detail: 'Node.js & Express.js endpoints handling validation, auth, Razorpay callbacks, and WhatsApp triggers.' },
      { layer: 'Persistence & Hosting', detail: 'MongoDB database paired with Hostinger/Linux production deployment.' },
    ],
    challenges: [
      'Making sure Razorpay payment confirmations and backend order records always stay in sync.',
      'Designing a clean admin dashboard so store staff can update products and manage orders easily.',
    ],
    outcomes: [
      'Successfully launched live at dayacreatives.com with end-to-end digital ordering and admin control.',
    ],
    highlightsForRoles: ['fullstack'],
  },
  {
    id: 'spc-solar-technology',
    slug: 'spc-solar-technology',
    featured: true,
    category: 'Business Platform & SEO',
    title: 'SPC Solar Technology — Business Website & Admin Panel',
    shortTitle: 'SPC Solar Technology',
    role: 'Full Stack Developer',
    duration: 'Jul – Sep 2026',
    description:
      'Responsive corporate web platform showcasing solar products and services with on-page SEO, a secure admin panel for code-free content management, and WhatsApp click-to-chat enquiry notifications.',
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'Tailwind CSS',
      'WhatsApp API',
      'On-Page SEO',
    ],
    liveUrl: 'https://spcsolarcbe.com',
    repoUrl: null,
    screenshots: [],
    diagramType: 'business-web',
    metrics: [
      { label: 'Live Domain', value: 'spcsolarcbe.com', note: 'Production Site' },
      { label: 'Search Setup', value: 'On-Page SEO', note: 'Meta, Sitemap, Speed' },
      { label: 'Lead Flow', value: 'WhatsApp API', note: 'Instant Enquiry Alerts' },
    ],
    problem:
      'SPC Solar Technology required a credible digital presence to showcase solar products and services, capture qualified customer enquiries rapidly, rank cleanly in search results, and allow staff to update products without developer intervention.',
    solution:
      'Engineered a responsive React.js corporate site backed by Node.js, Express.js, and MongoDB, paired with an authenticated admin panel, structured on-page SEO (meta tags, semantic HTML, sitemap, page speed), and WhatsApp enquiry routing.',
    contributions: [
      'Designed and built a responsive corporate website showcasing solar products, services, and enquiry forms.',
      'Applied on-page SEO including meta tags, semantic HTML, XML sitemap, and page speed optimizations.',
      'Built a secure admin panel enabling content, product, and enquiry management without code changes.',
      'Integrated WhatsApp click-to-chat and instant enquiry notifications for faster lead response.',
    ],
    architecture: [
      { layer: 'Public Corporate Web App', detail: 'Semantic React.js + Tailwind CSS pages optimized for search crawlers and mobile devices.' },
      { layer: 'Lead Capture & WhatsApp', detail: 'Validated enquiry forms plus direct WhatsApp API click-to-chat and notification hooks.' },
      { layer: 'Secure Admin Panel', detail: 'Role-protected dashboard for updating products, service copy, and reviewing incoming enquiries.' },
      { layer: 'Backend & Data Layer', detail: 'Node.js, Express.js REST APIs persisted in MongoDB.' },
    ],
    challenges: [
      'Balancing rich product imagery and corporate content while keeping page load fast for SEO and mobile users.',
      'Making all product and content sections editable via the admin panel without breaking layout structure.',
    ],
    outcomes: [
      'Live production platform at spcsolarcbe.com supporting streamlined customer enquiries and self-service content updates.',
    ],
    highlightsForRoles: ['fullstack'],
  },
  {
    id: 'dry-fruit-house',
    slug: 'dry-fruit-house',
    featured: true,
    category: 'Data Analytics & Automation',
    title: 'Dry Fruit House — Sales & Inventory BI System',
    shortTitle: 'Dry Fruit House BI',
    role: 'Data Analyst & Full Stack Developer',
    duration: '2025 – 2026',
    description:
      'End-to-end sales and inventory intelligence system combining Python ETL pipelines, a MySQL and React.js inventory application, Power BI dashboards tracking 10+ KPIs, and UiPath RPA reporting automation.',
    techStack: [
      'Python',
      'SQL',
      'MySQL',
      'Power BI',
      'UiPath RPA',
      'React.js',
    ],
    liveUrl: null,
    repoUrl: null,
    screenshots: [],
    diagramType: 'bi-pipeline',
    metrics: [
      { label: 'Manual Effort', value: '~40% Reduction', note: 'Resume-Reported' },
      { label: 'BI Coverage', value: '10+ KPIs', note: 'Power BI Dashboards' },
      { label: 'Automation', value: 'UiPath RPA', note: 'Scheduled Reporting' },
    ],
    problem:
      'Operational sales and stock data lived across fragmented records, requiring time-consuming manual spreadsheet preparation and delaying visibility into inventory levels and product performance.',
    solution:
      'Created Python ETL scripts to clean and normalize raw data into MySQL, built a React.js + MySQL inventory management application, designed Power BI dashboards tracking 10+ business KPIs, and automated recurring reporting with UiPath RPA.',
    contributions: [
      'Built Python ETL pipelines for data cleaning, transformation, and structured loading into MySQL.',
      'Created interactive Power BI dashboards tracking 10+ sales and inventory business KPIs.',
      'Automated recurring reporting workflows using UiPath RPA, reducing manual effort by approximately 40%.',
      'Developed a React.js and MySQL inventory management application for day-to-day stock tracking.',
    ],
    architecture: [
      { layer: 'Data Cleaning & ETL', detail: 'Python scripts read raw sales and stock records, fix errors, and prepare clean tables.' },
      { layer: 'MySQL Database', detail: 'MySQL tables storing products, stock updates, and sales records.' },
      { layer: 'BI & Inventory UI', detail: 'Power BI dashboards for 10+ KPIs alongside a React.js inventory management app.' },
      { layer: 'RPA Automation', detail: 'UiPath workflows automating regular report generation and sharing.' },
    ],
    challenges: [
      'Cleaning inconsistent raw data entries before loading them into MySQL tables.',
      'Keeping inventory updates in the React.js app aligned with automated Power BI refreshes.',
    ],
    outcomes: [
      'Reduced manual reporting effort by approximately 40% while centralizing visibility across 10+ KPIs.',
    ],
    highlightsForRoles: ['fullstack', 'analytics'],
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);
