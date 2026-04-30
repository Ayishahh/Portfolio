import dentassist from "../assets/dentassistai.png";
import recipehub from "../assets/recipehub.png";
import ipfs from "../assets/ipfs.png";

const projects = [
  {
    id: 1,
    title: "DentAssistAI - AI-Powered Dental Assistance Platform",
    category: "AI & Full-Stack",
    image: dentassist,
    featured: true,
    objective:
      "Build a multi-portal dental assistance web app with role-based workflows for dentists, patients, and admins, using deep learning models to help with clinical diagnostics and treatment planning.",
    strategy:
      "(FYP: Team Project) Built a React frontend with distinct portals for each user role, focusing on clear UI/UX for medical use. Four custom YOLOv8 AI modules were trained using PyTorch for Teeth Segmentation, Treatment Detection, Apicoectomy Prediction, and Implant Classification. A FastAPI backend serves the models and handles business logic, with Supabase (PostgreSQL) managing authentication, patient records, and appointment data.",
    results: [
      "4 YOLOv8 AI modules trained for real-time dental analysis",
      "Multi-role portal system with secure, role-based access control",
      "Streamlined diagnostic workflow for dental professionals",
    ],
    technologies: ["React", "Supabase", "PyTorch", "FastAPI", "YOLOv8"],
    github: null,
  },
  {
    id: 2,
    title: "RecipeHub - Recipe Sharing Community",
    category: "Full-Stack Web App",
    image: recipehub,
    featured: true,
    objective:
      "Build a community-driven recipe sharing platform where users can browse, share, comment on, and rate recipes, creating an engaging and interactive experience.",
    strategy:
      "Frontend in React with a responsive, card-based layout for recipe browsing and detail views. The backend uses Express.js with Mongoose for data modeling on MongoDB. Features include user authentication, recipe CRUD operations, a comment and rating system with average score calculations, and search with category filtering.",
    results: [
      "Full CRUD recipe management with image uploads",
      "Interactive comment and 5-star rating system",
      "Category-based filtering and search functionality",
    ],
    technologies: ["React", "Express.js", "MongoDB", "Mongoose", "Node.js"],
    github: null,
  },
  {
    id: 3,
    title: "Parallel SSSP - Shortest Path Algorithm on Dynamic Graphs",
    category: "High-Performance Computing",
    image: null,
    featured: false,
    objective:
      "Parallelize the Single-Source Shortest Path (SSSP) updating algorithm on large-scale dynamic graphs to measure scalability and performance gains across different parallel computing approaches.",
    strategy:
      "I implemented the SSSP updating algorithm in C++ and parallelized it using MPI for distributed computing, OpenMP for shared-memory parallelism, and a hybrid MPI+OpenMP approach. Graph partitioning was optimized using Metis. Performance benchmarks were run across varying graph sizes and processor configurations to measure speedup, efficiency, and communication overhead.",
    results: [
      "Achieved significant speedup on large dynamic graphs vs. sequential baseline",
      "Benchmarked MPI, OpenMP, and hybrid approaches for scalability analysis",
      "Optimized graph partitioning with Metis to reduce inter-process communication",
    ],
    technologies: ["C++", "MPI", "OpenMP", "Metis"],
    github: "https://github.com/Ayishahh/Parallelized-SSSP-Algorithm",
  },
  {
    id: 4,
    title: "FlexTrainer - Gym Management System",
    category: "Desktop Application",
    image: null,
    featured: false,
    objective:
      "Build a gym management desktop application to handle member and trainer management, workout and diet planning, appointment scheduling, and administrative analytics.",
    strategy:
      "I developed a Windows Forms application in C# with a SQL Server backend. The system features modules for member registration, trainer assignment, personalized workout and diet plan creation, appointment scheduling with conflict detection, and an admin dashboard with analytics on membership trends and revenue. The UI was designed for fast, easy navigation by gym staff.",
    results: [
      "Centralized member and trainer management across multiple modules",
      "Automated workout and diet plan generation for gym members",
      "Admin analytics dashboard for tracking membership and revenue trends",
    ],
    technologies: ["C#", "Windows Forms", "SQL Server"],
    github: "https://github.com/Ayishahh/FlexTrainer-dbms",
  },
  {
    id: 5,
    title: "Interplanetary File System - Distributed File Storage",
    category: "Systems & Data Structures",
    image: ipfs,
    featured: false,
    objective:
      "Design and implement a file storage system in C++ that simulates distributed file management using data structures for efficient storage, retrieval, and organization.",
    strategy:
      "The system is built around three core data structures: distributed hash tables for content-addressable storage and fast file lookups, B-trees for indexed file metadata management, and circular linked lists for managing node connections in the distributed network. The system supports file chunking, hash-based deduplication, and simulated multi-node storage.",
    results: [
      "Efficient file retrieval via content-addressable hashing",
      "B-tree indexing enabled fast metadata queries on large file sets",
      "Simulated distributed storage across multiple virtual nodes",
    ],
    technologies: ["C++", "Data Structures", "Hash Tables", "B-Trees"],
    github: "https://github.com/Ayishahh/IPFS-chord-ring-dht",
  },
  {
    id: 6,
    title: "English to Urdu - Neural Machine Translation (Vanilla RNN Research)",
    category: "AI & Machine Learning",
    image: null,
    featured: false,
    objective:
      "Implement a neural machine translation system using a vanilla RNN architecture to translate English sentences into Urdu, showing what basic sequence-to-sequence models can and cannot do in language translation tasks.",
    strategy:
      "Sequence-to-sequence model with an encoder-decoder architecture using vanilla RNNs. The model was trained on a parallel corpus of English-Urdu sentences, with preprocessing steps including tokenization and padding. The training process involved optimizing the model to minimize translation errors, and evaluation was done using BLEU scores to measure translation quality.",
    results: [
      "Translated English sentences into Urdu with reasonable accuracy",
      "Showed the strengths and limits of vanilla RNNs in sequence-to-sequence tasks",
      "BLEU score evaluation provided insights into translation quality and areas for improvement",
    ],
    technologies: ["Python", "TensorFlow/PyTorch", "RNNs", "NLP", "BLEU Evaluation", "Sequence-to-Sequence Models"],
    github: "https://github.com/Ayishahh/English-Urdu-Machine-Translation",
  },
  {
    id: 7,
    title: "Generative Variational Autoencoder (VAE) for Image Generation",
    category: "AI & Machine Learning",
    image: null,
    featured: true,
    objective:
      "Design and implement a Variational Autoencoder (VAE) to generate realistic images from a learned latent space.",
    strategy:
      "The VAE architecture consists of an encoder that maps input images to a latent space and a decoder that reconstructs images from this space. The model was trained on a dataset of images, optimizing the reconstruction loss and KL divergence to ensure meaningful latent representations. After training, the model can generate new images by sampling from the latent space.",
    results: [
      "Generated new images by sampling from the learned latent space",
      "Showed how VAEs can capture complex data patterns for image generation",
      "Explored latent space manipulation to create variations of generated images",
    ],
    technologies: ["Python", "TensorFlow/PyTorch", "VAEs", "Image Generation", "Latent Space Manipulation"],
    github: "https://github.com/Ayishahh/Generative-VAE",
  },
];

export default projects;
