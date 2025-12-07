import Link from "next/link";

export default function ChaptersIndex() {
  const chapters = [
    {
      id: "ros2-nervous-system",
      title: "ROS 2 – Robotic Nervous System",
      description: "Learn the Robot Operating System 2, the communication backbone for robotic applications."
    },
    {
      id: "gazebo-unity",
      title: "Gazebo & Unity – Digital Twin",
      description: "Master simulation environments for testing and validating robotic systems."
    },
    {
      id: "nvidia-isaac",
      title: "NVIDIA Isaac – AI Robot Brain",
      description: "Explore NVIDIA's platform for developing AI-powered robotic applications."
    },
    {
      id: "vla",
      title: "Vision-Language-Action (VLA)",
      description: "Understand multimodal AI systems that combine vision, language, and action."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Book Chapters
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Explore the complete course on Physical AI & Humanoid Robotics
        </p>
      </header>

      <div className="space-y-6">
        {chapters.map((chapter) => (
          <div
            key={chapter.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {chapter.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {chapter.description}
            </p>
            <Link
              href={`/chapters/${chapter.id}`}
              className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
            >
              Read Chapter
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}