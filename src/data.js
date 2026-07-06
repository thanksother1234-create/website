export const profile = {
  name: 'Riley Griffin',
  title: 'Senior Software Engineer',
  location: 'Dallas, Texas',
  email: 'rigriffin241@gmail.com',
  linkedin: 'https://www.linkedin.com/in/riley-griffin-a6a4b3b1/?skipRedirect=true',
  resumePath: '/assets/Riley_Griffin_Resume.pdf',
  summary:
    'I build software that connects product goals with resilient implementation, with a focus on React interfaces, Salesforce platforms, and API-driven systems.',
  intro:
    'My background spans enterprise CRM development, internal product tooling, and modern web experiences. I enjoy turning complicated business workflows into software that is useful, understandable, and maintainable.',
  stats: [
    { label: 'Years Building Software', value: '7+' },
    { label: 'Enterprise Teams', value: '3' },
    { label: 'Core Strengths', value: 'React, Salesforce, APIs' }
  ],
  skills: [
    'React',
    'JavaScript',
    'Salesforce',
    'Apex',
    'Lightning Web Components',
    'REST APIs',
    'SQL / T-SQL',
    'CI/CD',
    'Technical Documentation',
    'Agile Delivery'
  ],
  experience: [
    {
      company: 'Citigroup',
      role: 'Senior Software Engineer / Salesforce Developer',
      period: 'Oct 2023 - Present',
      highlights: [
        'Built reusable React components and responsive UI patterns for internal applications.',
        'Developed Salesforce solutions with Apex, Lightning Web Components, OmniStudio, and Flows.',
        'Supported Git-based delivery pipelines, documentation, and platform collaboration.'
      ]
    },
    {
      company: 'MRI Software',
      role: 'Application Developer',
      period: 'Jul 2021 - Oct 2023',
      highlights: [
        'Created Salesforce features for enterprise CRM workflows.',
        'Implemented integrations between Salesforce and external systems.',
        'Led onboarding and migration work with an emphasis on data integrity.'
      ]
    },
    {
      company: 'Tata Consultancy Services',
      role: 'Salesforce Developer / SQL Developer',
      period: 'Feb 2019 - Jul 2021',
      highlights: [
        'Built SQL Server solutions supporting Salesforce account data.',
        'Maintained data synchronization processes and reporting workflows.',
        'Partnered with developers and business stakeholders on integration requirements.'
      ]
    }
  ],
  education: [
    'Full Stack Web Development Certificate, Columbia University',
    'Coursework in Java, Software Development, and Discrete Mathematics at Marist College'
  ],
  certifications: [
    'Salesforce Certified Administrator',
    'Salesforce Certified Platform Developer I'
  ]
}

export const projectCategories = ['All', 'AI', 'Educational Resource', 'Web App']

export const projects = [
  {
    title: 'Removal by Design',
    slug: 'trail-of-tears-map',
    categories: ['Educational Resource', 'Web App'],
    year: '2026',
    description:
      'An interactive digital history experience that maps the Trail of Tears, combining narrative sections, timelines, and route exploration to make forced removal history more legible and engaging.',
    stack: ['React', 'Interactive Mapping', 'Content Design', 'Vercel'],
    link: 'https://trail-of-tears-map.vercel.app/',
    image: '/assets/trail_of_tears_map_MVP.png',
    featured: true
  }
]
