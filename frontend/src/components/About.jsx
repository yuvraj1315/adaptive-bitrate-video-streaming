import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Cloud,
  Zap,
  Shield,
  Database,
  Globe,
  Server,
  Video,
  ChevronDown,
  Lock,
} from "lucide-react";

export default function About() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredTech, setHoveredTech] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const features = [
    { icon: Cloud, text: "Uploads videos to Amazon S3" },
    {
      icon: Zap,
      text: "Triggers AWS Lambda to transcode videos into multiple bitrates",
    },
    { icon: Video, text: "Generates HLS playlists (.m3u8)" },
    { icon: Database, text: "Stores metadata in DynamoDB" },
    { icon: Globe, text: "Serves optimized content via CloudFront CDN" },
    { icon: Shield, text: "Implements secure user auth with AWS Cognito" },
    { icon: Lock, text: "Follows the principle of least privilege in IAM" },
    { icon: Server, text: "Supports scaling through ECS Fargate tasks" },
  ];

  const techDetails = {
  S3: {
    title: "Amazon S3",
    description:
      "Scalable object storage for video uploads and processed content. Stores raw videos and transcoded outputs with high durability.",
    gradient: "from-blue-400 to-blue-600",
  },

  Lambda: {
    title: "AWS Lambda",
    description:
      "Serverless compute service that triggers video transcoding automatically on upload. Converts videos into multiple bitrate versions.",
    gradient: "from-blue-700 to-blue-400",
  },

  "API Gateway": {
    title: "API Gateway + Lambda",
    description:
      "RESTful API endpoints for CRUD operations on video metadata. Handles user requests and routes them to appropriate Lambda functions.",
    gradient: "from-blue-700 to-blue-400",
  },

  VPC: {
    title: "VPC + Subnets + NAT",
    description:
      "Secure network infrastructure with isolated subnets. Ensures private communication between services with controlled internet access.",
    gradient: "from-blue-700 to-blue-400",
  },

  SQS: {
    title: "Amazon SQS",
    description:
      "Fully managed message queue used to decouple video processing workflows. Ensures reliable delivery of encoding tasks and enables scalable, fault-tolerant event-driven pipelines.",
    gradient: "from-blue-700 to-blue-400",
  },

  EKS: {
    title: "Amazon EKS",
    description:
      "Managed Kubernetes service used to run containerized workloads at scale. Offers high availability, automated node management, and seamless orchestration for distributed processing.",
    gradient: "from-blue-700 to-blue-400",
  },

  "ECS Fargate": {
    title: "ECS Fargate",
    description:
      "Serverless container orchestration for isolated distributed processing. Runs containerized transcoding tasks without managing servers.",
    gradient: "from-blue-700 to-blue-400",
  },
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-indigo-50 to-purple-50 py-16 px-6">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-5xl mx-auto"
      >
        {/* Animated Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-block p-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-lg mb-4"
          >
            <Code2 className="w-12 h-12 text-white" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            About Me & The Project
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
        </motion.div>

        {/* About Me Card */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-10 mb-8 transform transition-all duration-300 hover:shadow-2xl"
        >
          {/* <div className="flex items-center gap-3 mb-6 justify-center"> */}
            {/* <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">👨‍💻</span>
            </div> */}
            {/* <h2 className="text-3xl font-bold text-gray-800">About Me</h2> */}
          {/* </div> */}

          <p className="text-gray-700 leading-relaxed text-lg mb-4 text-center">
            Hi, I'm{" "}
            <span className="font-bold text-xl ">Shivam Thapliyal</span>, a
            passionate{" "}
            <span className="font-bold ">
              Full-Stack Developer
            </span>{" "}
            {/* with strong expertise in React.js, Node.js, Express, MongoDB, AWS,
            and modern UI frameworks like Tailwind CSS and Framer Motion. */}
          </p>

          <p className="text-gray-700 leading-relaxed text-lg mb-4 text-center">
            I enjoy solving real-world engineering problems, working on
            cloud-native architectures, optimizing backend systems, and creating
            smooth, visually appealing frontend experiences.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg">
            {/* I've built several production-ready apps, including secure
            authentication systems (JWT + Bcrypt), generative UI animations,
            scalable backend APIs, and complex AWS deployments involving VPCs,
            Load Balancers, Fargate containers, Lambda functions, and CI/CD. */}
          </p>
        </motion.div>

        {/* Project Overview Card */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-10 mb-8 transform transition-all duration-300 hover:shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-6 justify-center">
            {/* <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🎥</span>
            </div> */}
            <h5 className="text-2xl font-bold text-gray-800 text-center">
              Adaptive Bitrate Video Streaming
            </h5>
          </div>

          <p className="text-gray-700 leading-relaxed text-lg mb-6 text-center">
            This project implements a full cloud-based video streaming workflow
            using{" "}
            <span className=" ">
              Adaptive Bitrate Streaming (ABR)
            </span>
            . The goal is to ensure that users always receive the highest
            possible video quality based on their network speed — automatically
            switching between 480p, 360p or 144p  streams without
            buffering.
          </p>

        
          {/* <div className="flex items-center gap-2 mb-4 ">
            <Zap className="w-6 h-6 text-yellow-500" />
            <h3 className="text-2xl font-bold text-gray-800">Key Features</h3>
          </div>

        
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border-2 border-blue-200 rounded-xl p-4 mb-4 flex items-center justify-between transition-all duration-300 shadow-md hover:shadow-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-gray-800 text-lg font-semibold">
              {isOpen ? "Hide Features" : "Show All Features"}
            </span>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-6 h-6 text-blue-600" />
            </motion.div>
          </motion.button>

          
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden mb-8"
              >
                <div className="grid gap-4">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 group border border-blue-100 shadow-sm hover:shadow-md"
                    >
                      <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg group-hover:scale-110 transition-transform shadow-md">
                        <feature.icon className="w-5 h-5 text-white" />
                      </div>
                      <p className="text-gray-700 text-lg flex-1">
                        {feature.text}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence> */}

          {/* Architecture Summary */}
          <div className="flex items-center gap-2 mb-4 justify-center">
            {/* <Server className="w-6 h-6 text-blue-600" /> */}
            <h3 className="text-2xl text-center font-bold text-gray-800">
              Architecture Summary
            </h3>
          </div>

          <p className="text-gray-700 leading-relaxed text-lg mb-6 text-center">
            The entire workflow is deployed in AWS using a serverless,
            auto-scaling, and cost-efficient architecture that ensures high
            performance and reliability.
          </p>

          {/* Tech Stack Pills with Hover Details */}
          <div className="flex flex-wrap justify-evenly gap-3 mb-8">
            {Object.keys(techDetails).map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, type: "spring" }}
                onMouseEnter={() => setHoveredTech(tech)}
                onMouseLeave={() => setHoveredTech(null)}
                className="relative"
              >
                <div
                  className={`px-6 py-3 bg-gradient-to-r ${techDetails[tech].gradient} rounded-xl text-white font-semibold shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 cursor-pointer`}
                >
                  {tech}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Hover Details Card */}
          <AnimatePresence mode="wait">
            {hoveredTech && (
              <motion.div
                key={hoveredTech}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6 shadow-xl"
              >
                <h4
                  className={`text-2xl font-bold mb-3 bg-gradient-to-r ${techDetails[hoveredTech].gradient} bg-clip-text text-transparent`}
                >
                  {techDetails[hoveredTech].title}
                </h4>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {techDetails[hoveredTech].description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <motion.div
          variants={itemVariants}
          className="text-center bg-white rounded-2xl p-8 shadow-xl"
        >
          <p className="text-gray-700 text-xl mb-2 font-semibold">
            Thanks for checking out my work! ✨
          </p>
          <p className="text-gray-600">
            Feel free to explore the rest of the project.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
