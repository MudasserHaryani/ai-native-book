import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Physical AI & Humanoid Robotics
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A Complete Course on Building Intelligent Physical Systems
          </p>
        </header>

        <main className="max-w-4xl mx-auto">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
              About This Book
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              This comprehensive textbook covers the essential concepts and practical applications
              needed to build intelligent humanoid robots and physical AI systems. The course is
              structured around four core modules that form the foundation of modern robotics.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
              Course Modules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  1. ROS 2 – Robotic Nervous System
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Learn the Robot Operating System 2, the communication backbone for robotic applications.
                </p>
                <Link
                  href="/chapters/ros2-nervous-system"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  Read Chapter →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  2. Gazebo & Unity – Digital Twin
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Master simulation environments for testing and validating robotic systems.
                </p>
                <Link
                  href="/chapters/gazebo-unity"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  Read Chapter →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  3. NVIDIA Isaac – AI Robot Brain
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Explore NVIDIA's platform for developing AI-powered robotic applications.
                </p>
                <Link
                  href="/chapters/nvidia-isaac"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  Read Chapter →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  4. Vision-Language-Action (VLA)
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Understand multimodal AI systems that combine vision, language, and action.
                </p>
                <Link
                  href="/chapters/vla"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  Read Chapter →
                </Link>
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Getting Started
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              This book is designed for engineers, researchers, and students interested in
              physical AI and humanoid robotics. Each chapter builds upon the previous ones,
              providing both theoretical foundations and practical implementation guidance.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Start with the first chapter to begin your journey into the fascinating world
              of intelligent physical systems.
            </p>
          </section>
        </main>

        <footer className="mt-16 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} AI-NATIVE BOOK - Physical AI & Humanoid Robotics</p>
        </footer>
      </div>
    </div>
  );
}
