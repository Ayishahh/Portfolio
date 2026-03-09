import dentassist from "../assets/dentassistai.png";

const projects = [
  {
    id: 1,
    title: "DentAssistAI — AI-Powered Dental Assistance Platform",
    category: "AI & Full-Stack",
    image: dentassist,
    objective:
      "Develop a comprehensive multi-portal dental assistance web app with role-based workflows for dentists, patients, and admins — integrating deep learning models to assist in clinical diagnostics and treatment planning.",
    strategy:
      "I built a React frontend with distinct portals for each user role, focusing on intuitive UI/UX and medical-grade clarity. Four custom YOLOv8 AI modules were trained using PyTorch for Teeth Segmentation, Treatment Detection, Apicoectomy Prediction, and Implant Classification. A FastAPI backend serves the models and handles business logic, with Supabase (PostgreSQL) managing authentication, patient records, and appointment data.",
    results: [
      "4 YOLOv8 AI modules trained and deployed for real-time dental analysis",
      "Multi-role portal system with secure, role-based access control",
      "Streamlined diagnostic workflow for dental professionals",
    ],
    technologies: ["React", "Supabase", "PyTorch", "FastAPI", "YOLOv8"],
  },
  {
    id: 2,
    title: "Parallel SSSP — Shortest Path Algorithm on Dynamic Graphs",
    category: "High-Performance Computing",
    image: null,
    objective:
      "Parallelize and analyze the Single-Source Shortest Path (SSSP) updating algorithm on large-scale dynamic graphs to evaluate scalability and performance gains across different parallel computing paradigms.",
    strategy:
      "I implemented the SSSP updating algorithm in C++ and parallelized it using MPI for distributed computing, OpenMP for shared-memory parallelism, and a hybrid MPI+OpenMP approach. Graph partitioning was optimized using Metis. Performance benchmarks were conducted across varying graph sizes and processor configurations to measure speedup, efficiency, and communication overhead.",
    results: [
      "Achieved significant speedup on large dynamic graphs vs. sequential baseline",
      "Benchmarked MPI, OpenMP, and hybrid approaches for scalability analysis",
      "Optimized graph partitioning with Metis to reduce inter-process communication",
    ],
    technologies: ["C++", "MPI", "OpenMP", "Metis"],
  },
  {
    id: 3,
    title: "FlexTrainer — Gym Management System",
    category: "Desktop Application",
    image: null,
    objective:
      "Build a comprehensive gym management desktop application to handle member and trainer management, workout and diet planning, appointment scheduling, and administrative analytics.",
    strategy:
      "I developed a Windows Forms application in C# with a SQL Server backend. The system features modules for member registration, trainer assignment, personalized workout and diet plan creation, appointment scheduling with conflict detection, and an admin dashboard with analytics on membership trends and revenue. The UI was designed for fast, intuitive navigation by gym staff.",
    results: [
      "Centralized member and trainer management across multiple modules",
      "Automated workout and diet plan generation for gym members",
      "Admin analytics dashboard for tracking membership and revenue trends",
    ],
    technologies: ["C#", "Windows Forms", "SQL Server"],
  },
  {
    id: 4,
    title: "RecipeHub — Recipe Sharing Community",
    category: "Full-Stack Web App",
    image: null,
    objective:
      "Create a community-driven recipe sharing platform where users can browse, share, comment on, and rate recipes — fostering engagement through a clean, interactive experience.",
    strategy:
      "I built the frontend in React with a responsive, card-based layout for recipe browsing and detail views. The backend uses Express.js with Mongoose for data modeling on MongoDB. Features include user authentication, recipe CRUD operations, a comment and rating system with average score calculations, and search with category filtering.",
    results: [
      "Full CRUD recipe management with image uploads",
      "Interactive comment and 5-star rating system",
      "Category-based filtering and search functionality",
    ],
    technologies: ["React", "Express.js", "MongoDB", "Mongoose", "Node.js"],
  },
  {
    id: 5,
    title: "Interplanetary File System — Distributed File Storage",
    category: "Systems & Data Structures",
    image: null,
    objective:
      "Design and implement a file storage system in C++ that simulates distributed file management using advanced data structures for efficient storage, retrieval, and organization.",
    strategy:
      "I architected the system around three core data structures: distributed hash tables for content-addressable storage and fast file lookups, B-trees for efficient indexed file metadata management, and circular linked lists for managing node connections in the distributed network. The system supports file chunking, hash-based deduplication, and simulated multi-node storage.",
    results: [
      "Efficient file retrieval via content-addressable hashing",
      "B-tree indexing enabled fast metadata queries on large file sets",
      "Simulated distributed storage across multiple virtual nodes",
    ],
    technologies: ["C++", "Data Structures", "Hash Tables", "B-Trees"],
  },
];

export default projects;
