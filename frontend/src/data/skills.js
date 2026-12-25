export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    iconName: 'Layout',
    experienceLevel: 'Practical Project Experience',
    summary: 'Responsive user interfaces, semantic markup, and search-friendly web builds.',
    relatedProjects: ['daya-creatives', 'spc-solar-technology', 'dry-fruit-house'],
    skills: [
      {
        name: 'React.js',
        kind: 'practical',
        context: 'Built customer storefronts, admin dashboards, and an inventory application across three projects.',
      },
      {
        name: 'JavaScript',
        kind: 'practical',
        context: 'Applied across frontend state management, API integration, and Node.js server logic.',
      },
      {
        name: 'Tailwind CSS',
        kind: 'practical',
        context: 'Styled responsive e-commerce and corporate web interfaces consistently and efficiently.',
      },
      {
        name: 'HTML5 & CSS3',
        kind: 'practical',
        context: 'Structured semantic markup, accessible forms, and responsive layouts.',
      },
      {
        name: 'Responsive Web Design',
        kind: 'practical',
        context: 'Delivered mobile-friendly storefronts and business enquiry portals.',
      },
      {
        name: 'SEO Optimization',
        kind: 'practical',
        context: 'Implemented meta tags, semantic HTML, XML sitemaps, and page speed improvements.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    iconName: 'Server',
    experienceLevel: 'Practical Project Experience',
    summary: 'Server-side REST APIs, authentication, and third-party service integrations.',
    relatedProjects: ['daya-creatives', 'spc-solar-technology'],
    skills: [
      {
        name: 'Node.js & Express.js',
        kind: 'practical',
        context: 'Built RESTful backend services for product catalogs, orders, and customer enquiries.',
      },
      {
        name: 'REST APIs',
        kind: 'practical',
        context: 'Designed structured endpoints connecting React frontends with databases.',
      },
      {
        name: 'Authentication',
        kind: 'practical',
        context: 'Secured administrative dashboards for managing products, content, and leads.',
      },
      {
        name: 'CRUD Operations',
        kind: 'practical',
        context: 'Implemented create, read, update, and delete workflows across projects and internship tasks.',
      },
      {
        name: 'API Integration (Razorpay, WhatsApp)',
        kind: 'practical',
        context: 'Integrated Razorpay online payments and automated WhatsApp order/enquiry notifications.',
      },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    iconName: 'Network',
    experienceLevel: 'Foundational & Academic Knowledge',
    summary: 'Core network architecture, addressing, and enterprise connectivity concepts.',
    relatedProjects: [],
    skills: [
      {
        name: 'TCP/IP & OSI Model',
        kind: 'foundational',
        context: 'Coursework and support foundation for understanding how network layers and connections work.',
      },
      {
        name: 'IP Addressing & Subnetting',
        kind: 'foundational',
        context: 'Basic understanding of IPv4 addresses, subnet masks, and dividing networks.',
      },
      {
        name: 'DNS & DHCP',
        kind: 'foundational',
        context: 'Understanding of domain name lookup (DNS) and automatic IP assignment (DHCP).',
      },
      {
        name: 'VLANs, Routing & Switching',
        kind: 'foundational',
        context: 'Basic understanding of VLANs, routing, and network switching.',
      },
      {
        name: 'CCNA Fundamentals',
        kind: 'foundational',
        context: 'Core routing, switching, and troubleshooting concepts (foundational study, non-certified).',
      },
    ],
  },
  {
    id: 'itsupport',
    title: 'IT Support & Operating Systems',
    iconName: 'Terminal',
    experienceLevel: 'Practical Deployment & Foundational Knowledge',
    summary: 'Linux server environments, OS setup, and systematic troubleshooting.',
    relatedProjects: ['daya-creatives', 'spc-solar-technology'],
    skills: [
      {
        name: 'Linux (Ubuntu / CLI)',
        kind: 'practical',
        context: 'Managed Hostinger/Linux deployment environments and command-line operations.',
      },
      {
        name: 'Windows Installation & Configuration',
        kind: 'foundational',
        context: 'Workstation OS installation, setup, and baseline system configuration.',
      },
      {
        name: 'Troubleshooting & System Configuration',
        kind: 'foundational',
        context: 'Step-by-step troubleshooting of system, software, and network issues.',
      },
      {
        name: 'Active Directory Fundamentals',
        kind: 'foundational',
        context: 'Understanding of user and group directory administration and access basics.',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Database Management',
    iconName: 'Database',
    experienceLevel: 'Practical Project Experience',
    summary: 'Relational and document data modeling, querying, and persistence.',
    relatedProjects: ['daya-creatives', 'spc-solar-technology', 'dry-fruit-house'],
    skills: [
      {
        name: 'MongoDB',
        kind: 'practical',
        context: 'Stored product, cart, order, and customer enquiry records for full-stack web apps.',
      },
      {
        name: 'MySQL',
        kind: 'practical',
        context: 'Used for BI reporting datasets, inventory tracking, and internship database tasks.',
      },
      {
        name: 'SQL',
        kind: 'practical',
        context: 'Wrote queries for data cleaning, KPI aggregation, and CRUD workflows.',
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Data Analytics & Automation',
    iconName: 'BarChart3',
    experienceLevel: 'Practical Project Experience',
    summary: 'Automated ETL pipelines, KPI dashboards, and robotic process workflows.',
    relatedProjects: ['dry-fruit-house'],
    skills: [
      {
        name: 'Python',
        kind: 'practical',
        context: 'Developed ETL scripts for data cleaning and worked with Python during my internship.',
      },
      {
        name: 'Power BI',
        kind: 'practical',
        context: 'Built business intelligence dashboards tracking 10+ sales and inventory KPIs.',
      },
      {
        name: 'ETL Pipelines',
        kind: 'practical',
        context: 'Extracted, transformed, and loaded operational sales and stock data into MySQL.',
      },
      {
        name: 'UiPath RPA & Reporting Automation',
        kind: 'practical',
        context: 'Automated recurring reporting workflows, reducing manual effort by approximately 40%.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Developer & IT Tools',
    iconName: 'Wrench',
    experienceLevel: 'Practical Usage',
    summary: 'Everyday tools for version control, API testing, deployment, and service ticketing.',
    relatedProjects: ['daya-creatives', 'spc-solar-technology', 'dry-fruit-house'],
    skills: [
      { name: 'Git & GitHub', kind: 'practical', context: 'Source version control and repository workflows.' },
      { name: 'VS Code & Cursor', kind: 'practical', context: 'Primary code editing and debugging environments.' },
      { name: 'Postman', kind: 'practical', context: 'Testing REST API endpoints, payloads, and authentication headers.' },
      { name: 'ServiceNow', kind: 'foundational', context: 'Familiarity with IT service management and ticket workflows.' },
      { name: 'Hostinger / Linux Deployment', kind: 'practical', context: 'Production hosting and deployment of live web platforms.' },
    ],
  },
  {
    id: 'methodologies',
    title: 'Software & IT Methodologies',
    iconName: 'GitBranch',
    experienceLevel: 'Academic & Project Practice',
    summary: 'Structured delivery practices for software engineering and IT support.',
    relatedProjects: ['daya-creatives', 'spc-solar-technology'],
    skills: [
      { name: 'SDLC & Agile / Scrum', kind: 'practical', context: 'Planning, building, testing, and deploying projects step by step.' },
      { name: 'OOP & DBMS Concepts', kind: 'foundational', context: 'Core programming structure and relational database basics.' },
      { name: 'IT Support Fundamentals', kind: 'foundational', context: 'Troubleshooting, documenting issues, and resolving support requests.' },
    ],
  },
];
