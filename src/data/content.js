export const content = {
  name: "NAJIMI Mimoune ",
  title: "AI || Data Engineer || Data Analyst",
  location: "Paris, France",
  email: "mimoune.najimi@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/mimoune-najimi-22253819b",
  },
  hero:
    "Industrial Engineering graduate specialized in Artificial Intelligence & Data Science from ENSAM, and holder of a Master’s degree from Centrale Lille in Artificial Intelligence Management. With two years of experience through internships and apprenticeship, I am currently seeking a full-time position in Data Engineering, Data Analysis or Artificial Intelligence.",
  skills: ["React", "Vite", "Tailwind", "JavaScript", "API Integration"],
  projects: [
    {
      name: "Real-Time Data Pipeline (Kafka-Spark-Dashboard)",
      description: "Built a real-time data pipeline that ingests streaming data using Kafka, processes it with Spark Structured Streaming, and stores aggregated metrics in PostgreSQL for visualization through Grafana dashboards.",
      tags: ["Python", "Kafka", "Spark", "Airflow", "PostgreSQL", "Grafana"],
    },
    
    {
      name: "Business Intelligence Dashboard for Sales Analytics",
      description: "Analyzed sales and customer data to uncover trends and business insights. Cleaned and transformed datasets using Python and SQL, and built interactive dashboards in Power BI to monitor revenue, customer segments, and product performance.",
      tags: ["Python", "Pandas", "SQL", "Power BI", "Data Visualization"],

    },

    {
      name: "Smart Irrigation System with Deep Learning",
      description: "Developed an intelligent irrigation system that uses deep learning models to analyze environmental and soil conditions and automatically control plant watering. The system predicts irrigation needs based on sensor data, helping optimize water usage and improve plant health in agricultural environments.",
      tags: ["Python", "Deep Learning", "TensorFlow", "IoT", "Smart Agriculture"],
    },

    {
      name: "Ergonomic Posture Evaluation System (METEO Method)",
      description: "Designed and implemented a workplace posture evaluation system based on the METEO ergonomic assessment method. The system analyzes work postures to detect ergonomic risks and support workplace safety improvements. The research outcomes were published in a peer-reviewed scientific article.",
      tags: ["Python", "Ergonomics", "Computer Vision", "Data Analysis", "Occupational Safety", "Research"],
      article: "https://link.springer.com/chapter/10.1007/978-3-031-43524-9_13",
    },

  ],
experiences: [
  {
    role: "Data Engineer",
    company: "Sopra Steria",
    location: "Nantes, France",
    period: "09/2024 — 10/2025",
    description:
      "Built scalable, automated data pipelines from streaming ingestion to analytics-ready storage for business consumption.",
    highlights: [
      "Extracted and ingested data using Apache NiFi from Kafka message streams",
      "Processed large-scale data using Apache Spark",
      "Stored curated datasets in Hive tables for analytics and business teams",
      "Orchestrated workflows and automated tasks using Apache Airflow",
      "Managed deployment and configuration using Ansible",
    ],
    result:
      "Implemented a scalable and automated data pipeline, significantly improving data availability.",
    skills: ["Kafka", "Apache NiFi", "Spark", "Hive", "Airflow", "Ansible"],
  },
  {
    role: "Data Analyst",
    company: "Gael Systems",
    location: "Champs-sur-Marne (Paris region), France",
    period: "03/2024 — 08/2024",
    description:
      "Delivered automated KPI dashboards and improved data flows to support decision-making and performance monitoring.",
    highlights: [
      "Extracted raw data from OVHcloud",
      "Processed, cleaned, and transformed data using Python",
      "Wrote and optimized SQL queries based on business needs",
      "Developed dashboards using Grafana",
      "Contributed to continuous improvement of data flows and performance indicators",
    ],
    result:
      "Delivered reliable and automated dashboards, facilitating KPI monitoring and decision-making.",
    skills: ["Python", "SQL", "Grafana", "OVHcloud", "Data Cleaning"],
  },
  {
    role: "AI Engineer (Final-Year Internship)",
    company: "Capgemini Engineering",
    location: "Casablanca, Morocco",
    period: "02/2023 — 08/2023",
    description:
      "Developed an intelligent system to detect and monitor driver distractions with simulation support.",
    highlights: [
      "Identify the different types of driver distractions (visual, cognitive, and manual) and their impact on road safety",
      "Study existing ADAS (Advanced Driver Assistance Systems) solutions used in the automotive industry",
      "Define the system objectives: distraction detection, real-time alerting, and driver behavior monitoring",
      "Collect a dataset of images or videos of drivers in different situations and start the labeling",
      "Perform data preprocessing: resizing, normalization, and data augmentation",
      "Develop detection algorithms (face, eyes, and gaze detection) using OpenCV and pre-trained models",
      "Simulate the proposed solution in a virtual environment",
    ],
    result:
      "Built an AI-driven distraction monitoring prototype with simulation environment for testing scenarios.",
    skills: ["Computer Vision", "AI", "Unity", "Python"],
  },
],
technicalSkills: {
  ai: [
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Generative AI",
    "NLP",
  ],
  databases: ["MySQL", "SQLite", "PostgreSQL", "NoSQL"],
  bigdata: ["Spark", "Apache NiFi", "Kafka", "Airflow", "Hadoop"],
  web: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP"],
  visualization: ["Grafana", "Power BI", "Tableau"],
  languages: ["Python", "Java", "R"],
  cloud: ["Microsoft Azure (VM, Storage, Monitoring)"],
  tools: ["Docker", "Ansible", "Git", "GitHub"],
},

languages: [
  "Tamazight — Native",
  "Arabic — Native",
  "French — Fluent",
  "English — Fluent",
  "Spanish — Intermediate",
],

certifications: [
  "Advanced SQL for Data Engineering",
  "Git and GitHub",
  "Machine Learning in Python",
  "Introduction to Data and Data Science",
  "Intro to Generative AI"
],

education: [
  {
    degree: "Master’s Degree – Artificial Intelligence Management",
    school: "Centrale Lille",
    period: "2023 — 2025",
    honors: "Merit"
  },
  {
    degree: "Engineering Degree – Industrial Engineering (AI & Data Science)",
    school: "ENSAM – National Higher School of Arts and Crafts",
    period: "2019 — 2023",
    honors: "Merit"
  }
]
};


