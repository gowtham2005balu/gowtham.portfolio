import { Cpu, Database, Code, Leaf } from "lucide-react";
import { Project } from "./types";

export const projects: Project[] = [
  {
    id: "satellite-image-classification",
    title: "Satellite Image Classification",
    subtitle: "Deep CNN with Land Cover Labelling",
    description: "Classified satellite images using Deep CNN models with land cover labeling for accurate feature detection and environmental change monitoring.",
    tech: ["Python", "Deep Learning", "CNN", "TensorFlow"],
    icon: <Cpu size={32} />,
    color: "bg-blue-500/10 text-blue-500",
    image: "https://images.pexels.com/photos/256379/pexels-photo-256379.jpeg",
    detailImage: "https://images.pexels.com/photos/23763/pexels-photo.jpg",
    gallery: [
      "https://images.pexels.com/photos/41162/moon-landing-apollo-11-nasa-buzz-aldrin-41162.jpeg",
      "https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg",
      "https://images.pexels.com/photos/73910/mars-mars-rover-space-travel-robot-73910.jpeg"
    ],
    overview: "This project delivers an advanced deep learning solution for satellite image classification using Convolutional Neural Networks (CNNs). It focuses on identifying and labeling various land cover types such as vegetation, water bodies, urban areas, and barren land. The system significantly reduces manual effort and enhances accuracy in large-scale geospatial analysis.\n\nWith the increasing availability of satellite data, this solution enables automated interpretation, making it highly valuable for environmental monitoring and smart city planning.",
    highlights: [
      "Automated land cover classification",
      "High accuracy deep learning model",
      "Multi-class prediction capability",
      "Efficient large-scale image handling",
      "Visual output generation"
    ],
    additionalFeatures: [
      "Real-time prediction capability",
      "Supports high-resolution satellite images",
      "Robust against noise and distortions",
      "Scalable architecture for big data",
      "GPU-accelerated training",
      "Modular pipeline design",
      "Easy integration with GIS systems",
      "Custom dataset training support",
      "Adaptive learning for new classes",
      "Optimized memory usage"
    ],
    technicalApproach: "The system processes satellite images through multiple stages including preprocessing, normalization, and augmentation. A deep CNN architecture is trained using labeled datasets to learn spatial hierarchies of features.\n\nAdvanced optimization techniques such as dropout and batch normalization are applied to enhance model performance and reduce overfitting. The final output is a classified map that visually represents land cover categories.",
    applications: [
      "Climate change analysis",
      "Urban development planning",
      "Forest monitoring",
      "Disaster management"
    ]
  },
  {
    id: "e-waste-facility-locator",
    title: "E-Waste Facility Locater",
    subtitle: "Smart Recycling Platform",
    description: "Developed an E-Waste Facility Locator platform using React with real-time data integration and Firebase for authentication and database management.",
    tech: ["React", "Firebase", "Real-time Data"],
    icon: <Database size={32} />,
    color: "bg-purple-500/10 text-purple-500",
    image: "https://images.pexels.com/photos/3174350/pexels-photo-3174350.jpeg",
    detailImage: "https://images.pexels.com/photos/35812856/pexels-photo-35812856.jpeg",
    gallery: [
      "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg",
      "https://images.pexels.com/photos/768474/pexels-photo-768474.jpeg",
      "https://images.pexels.com/photos/2582931/pexels-photo-2582931.jpeg"
    ],
    overview: "The E-Waste Facility Locator is a modern web application designed to help users find nearby electronic waste recycling centers. It addresses the growing environmental challenge of improper e-waste disposal by connecting users with certified facilities in real time.\n\nThe platform emphasizes usability, accessibility, and sustainability while leveraging modern web technologies.",
    highlights: [
      "Location-based facility search",
      "Secure authentication system",
      "Real-time database updates",
      "Responsive and modern UI",
      "Cloud-based infrastructure"
    ],
    additionalFeatures: [
      "GPS-based location detection",
      "Manual location search option",
      "Interactive map visualization",
      "Firebase real-time sync",
      "User-friendly navigation",
      "Fast loading performance",
      "Mobile-responsive design",
      "Secure login/signup flow",
      "Data caching for performance",
      "Easy scalability"
    ],
    technicalApproach: "Built using React for the frontend, the application provides a smooth and dynamic user experience. Firebase handles authentication and database management, enabling real-time updates without requiring page reloads.\n\nThe system retrieves user location data and fetches nearby recycling facilities, presenting them in a clean and intuitive interface.",
    applications: [
      "Smart city initiatives",
      "Environmental awareness platforms",
      "Recycling management systems"
    ]
  },
  {
    id: "ai-resume-analysis",
    title: "Ai Resume Analysis",
    subtitle: "Intelligent Job Recommendation System",
    description: "Built an AI-powered system to analyze resumes and extract key skills, experience, and qualifications to match candidates with suitable roles.",
    tech: ["React", "Node.js", "Machine Learning"],
    icon: <Code size={32} />,
    color: "bg-orange-500/10 text-orange-500",
    image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg",
    detailImage: "https://images.pexels.com/photos/3181029/pexels-photo-3181029.jpeg",
    gallery: [
      "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg",
      "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg",
      "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
    ],
    overview: "This project is an AI-driven resume analysis system that automates the recruitment process by extracting key information from resumes and matching candidates with suitable job roles.\n\nIt uses machine learning and NLP techniques to evaluate resumes efficiently and provide meaningful insights, reducing manual workload for recruiters.",
    highlights: [
      "Automated resume parsing",
      "Skill and keyword extraction",
      "Job recommendation engine",
      "Resume scoring system",
      "Interactive dashboard"
    ],
    additionalFeatures: [
      "Supports multiple file formats (PDF/DOCX)",
      "Instant resume feedback",
      "Keyword matching algorithm",
      "ATS-friendly analysis",
      "Real-time processing",
      "Clean and intuitive UI",
      "Backend API integration",
      "Scalable architecture",
      "Fast response time",
      "Data privacy focused"
    ],
    technicalApproach: "The system extracts textual data from resumes and applies NLP techniques such as tokenization and entity recognition. Machine learning algorithms then match candidate profiles with job descriptions.\n\nThe backend built with Node.js ensures efficient processing, while the React frontend provides a seamless user interface.",
    applications: [
      "Recruitment platforms",
      "HR automation tools",
      "Career guidance systems"
    ]
  },
  {
    id: "plant-disease-prediction",
    title: "Plant Disease Prediction",
    subtitle: "AI-Based Agricultural Solution",
    description: "Built a plant disease prediction model using TensorFlow to classify leaf images and detect diseases, deployed with a Flask API.",
    tech: ["Python", "TensorFlow", "Flask", "Computer Vision"],
    icon: <Leaf size={32} />,
    color: "bg-green-500/10 text-green-500",
    image: "https://images.pexels.com/photos/3145240/pexels-photo-3145240.jpeg",
    detailImage: "https://images.pexels.com/photos/1446076/pexels-photo-1446076.jpeg",
    gallery: [
      "https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg",
      "https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg",
      "https://images.pexels.com/photos/2252542/pexels-photo-2252542.jpeg"
    ],
    overview: "This project is a deep learning-based solution designed to detect plant diseases from leaf images. Using computer vision and CNN models, the system identifies diseases early and helps farmers take preventive actions.\n\nIt is deployed as a Flask API, enabling real-time predictions and easy integration into web or mobile applications.",
    highlights: [
      "Image-based disease detection",
      "High accuracy CNN model",
      "Real-time predictions",
      "API-based deployment",
      "Easy user interaction"
    ],
    additionalFeatures: [
      "Supports multiple plant types",
      "Detects various disease categories",
      "Fast image processing",
      "Lightweight deployment",
      "Scalable API design",
      "Cross-platform integration",
      "User-friendly interface",
      "Low latency prediction",
      "Robust model performance",
      "Continuous learning capability"
    ],
    technicalApproach: "The model is trained on labeled datasets of plant leaf images. After preprocessing, images are passed through a CNN model that extracts features and classifies diseases.\n\nThe trained model is deployed using Flask, allowing users to upload images and receive predictions instantly.",
    applications: [
      "Smart farming solutions",
      "Agricultural monitoring systems",
      "Crop disease management"
    ]
  }
];

export const experiences: import('./types').ExperienceItem[] = [
  {
    id: "zuntra-digital-ui-ux",
    company: "Zuntra Digital",
    location: "Chennai",
    role: "App Developer & Full Stack Developer",
    period: "Present",
    description: [
      "Built high-performance Flutter apps.",
      "Enhanced UI/UX and ensured responsive designs.",
      "Contributed to agile cross-functional teams.",
      "Work in real-time Project and build a application.",
    ],
    overview: "Worked as an App Developer & Full Stack Developer, contributing to real-time mobile and web applications with a focus on performance, scalability, and seamless user experience.",
    tech: ["Flutter", "Dart", "React.js", "Node.js", "REST APIs", "Git & GitHub"],
    contributions: [
      "Built scalable mobile and web applications with modern architecture.",
      "Designed intuitive, high-performance UI and responsive layouts.",
      "Integrated secure REST APIs and dynamic data endpoints.",
      "Engineered real-time project features and optimized state management.",
      "Collaborated on agile feature delivery and code reviews."
    ],
    responsibilities: [
      "Collaborated with cross-functional teams (designers & developers).",
      "Participated in Agile sprint planning and daily standups.",
      "Tested and debugged applications for smooth performance.",
      "Maintained clean, modular, and reusable code structure."
    ],
    achievements: [
      "Successfully delivered key features in live production environments.",
      "Improved app responsiveness and reduced load times significantly.",
      "Gained hands-on experience shipping production-grade applications."
    ],
    skillsGained: [
      "Full-Stack Development",
      "Mobile App Development",
      "API Integration & Performance",
      "Agile Collaboration"
    ],
    detailedDescription: "Contributed to end-to-end mobile and web application development, combining intuitive UI engineering with backend API integrations. Delivered smooth, responsive, and robust digital solutions while collaborating in an Agile team environment.",
    projects: [
      {
        title: "Rentit Web App",
        category: "Web App",
        description: "Full-stack rental marketplace web application with product listings, dynamic routing, and responsive dashboard workflows.",
        tech: ["React.js", "Node.js", "REST APIs", "TailwindCSS"],
        liveUrl: "https://rentit-web-app.vercel.app",
        githubUrl: "https://github.com/gowtham2005balu/Rentit-web-App",
        stats: "Full-Stack Web App"
      },
      {
        title: "AttendX Web",
        category: "Web App",
        description: "Automated attendance tracking and analytics dashboard with clean path-based navigation, reporting, and session management.",
        tech: ["React.js", "TypeScript", "TailwindCSS", "REST APIs"],
        liveUrl: "https://attend-x-web.vercel.app",
        githubUrl: "https://github.com/gowtham2005balu/AttendX-web",
        stats: "Smart Attendance Dashboard"
      },
      {
        title: "Huzzler Mobile App",
        category: "Mobile App",
        description: "Cross-platform mobile application engineered with Flutter for seamless on-demand services, user profile discovery, and real-time feeds.",
        tech: ["Flutter", "Dart", "REST APIs", "State Management"],
        githubUrl: "https://github.com/gowtham2005balu/Huzzler-main",
        stats: "Production Flutter Mobile App"
      },
      {
        title: "Rentit Mobile App",
        category: "Mobile App",
        description: "High-performance Flutter mobile application featuring catalog browsing, booking flows, push notifications, and fast UI transitions.",
        tech: ["Flutter", "Dart", "Firebase", "REST APIs"],
        stats: "Rental Marketplace Mobile App"
      },
      {
        title: "AttendX Mobile",
        category: "Mobile App",
        description: "Instant mobile attendance check-in app with geolocation validation, QR code scanning, and offline-first data sync.",
        tech: ["Flutter", "Dart", "Geolocator", "Local Database"],
        stats: "Mobile Attendance App"
      },
      {
        title: "Huzzler Web Platform",
        category: "Web Site",
        description: "Official web platform with SEO metadata, module slugs, alt tags, and responsive high-conversion landing sections.",
        tech: ["React", "Vite", "TailwindCSS", "SEO"],
        liveUrl: "https://huzzler-web.vercel.app",
        githubUrl: "https://github.com/gowtham2005balu/huzzler-web",
        stats: "Platform Website"
      },
      {
        title: "Entwy Web",
        category: "Web Site",
        description: "Interactive brand platform featuring custom bridge layout styles, smooth animations, and optimized asset delivery.",
        tech: ["React", "TailwindCSS", "Framer Motion"],
        liveUrl: "https://entwy-web.vercel.app",
        githubUrl: "https://github.com/gowtham2005balu/Entwy-web",
        stats: "Modern Brand Portal"
      },
      {
        title: "Pawzy Web",
        category: "Web Site",
        description: "Dedicated pet care and adoption discovery platform with responsive design, product catalog, and interactive UI.",
        tech: ["React", "Vite", "TailwindCSS"],
        liveUrl: "https://pawzy-web.vercel.app",
        githubUrl: "https://github.com/gowtham2005balu/-Pawzy-web",
        stats: "Pet Care Platform"
      },
      {
        title: "Zuca Web",
        category: "Web Site",
        description: "Modern product showcase web application featuring clean URL path routing, sleek aesthetics, and micro-interactions.",
        tech: ["React", "TailwindCSS", "Vite"],
        liveUrl: "https://zuca-web.vercel.app",
        githubUrl: "https://github.com/gowtham2005balu/Zuca-web",
        stats: "Product Showcase"
      },
      {
        title: "Hiremind Web",
        category: "Web Site",
        description: "AI-powered talent recruitment platform landing experience designed and optimized for mobile screens.",
        tech: ["React", "Responsive UI", "TailwindCSS"],
        liveUrl: "https://hiremind-web-two.vercel.app",
        githubUrl: "https://github.com/gowtham2005balu/Hiremind-web",
        stats: "AI Hiring Portal"
      },
      {
        title: "Wiviy Web",
        category: "Web Site",
        description: "Digital experience website with high aesthetic fidelity, fluid layout responsiveness, and modern web design standards.",
        tech: ["React", "Vite", "CSS3"],
        liveUrl: "https://wiviy-web.vercel.app",
        githubUrl: "https://github.com/gowtham2005balu/wiviy-web",
        stats: "Digital Experience Site"
      },
      {
        title: "Rentit Blog",
        category: "Web Site",
        description: "Content & editorial hub for rental guides, category insights, and equipment tips integrated with Vercel deployment.",
        tech: ["React", "Markdown", "TailwindCSS"],
        liveUrl: "https://rentit-blog.vercel.app",
        githubUrl: "https://github.com/gowtham2005balu/rentit-blog",
        stats: "Content & Publishing Hub"
      },
      {
        title: "Huzzler Blog",
        category: "Web Site",
        description: "Tech and community blogging platform featuring native anchor links, fast article routing, and social share features.",
        tech: ["React", "TailwindCSS", "Vercel"],
        liveUrl: "https://huzzler-blog.vercel.app",
        githubUrl: "https://github.com/gowtham2005balu/huzzler-blog",
        stats: "Community Blog Engine"
      }
    ]
  },
  {
    id: "mentarro-fullstack",
    company: "Mentarro",
    location: "Remote",
    role: "FullStack Developer",
    period: "Past",
    description: [
      "Learn the fullstack development process and work in real time projects.",
      "Contributed to the development of dynamic web using modern frameworks and technologies like React, Node.js, and Express.",
    ],
    overview: "Gained hands-on experience in full-stack web development by building responsive and dynamic web applications.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB / Database", "HTML, CSS, JavaScript"],
    contributions: [
      "Developed responsive front-end interfaces using React.",
      "Built backend APIs using Node.js and Express.",
      "Connected frontend with backend using REST APIs.",
      "Worked on real-time project modules."
    ],
    responsibilities: [
      "Designed and developed full-stack features.",
      "Managed database operations and data flow.",
      "Collaborated with team members on development tasks.",
      "Used Git for version control and project management."
    ],
    achievements: [
      "Completed full-stack project modules successfully.",
      "Improved application performance and UI responsiveness.",
      "Strengthened understanding of end-to-end development."
    ],
    skillsGained: [
      "Full Stack Development",
      "API Integration",
      "Database Management",
      "Debugging & Optimization"
    ],
    detailedDescription: "Worked on real-time web development projects involving both frontend and backend. Built user interfaces with React and handled server-side logic with Node.js and Express, gaining complete knowledge of full-stack development workflows."
  }
];
