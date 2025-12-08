import { ReactNode } from "react";
import Sidebar from '@/components/Sidebar';

export default function ChaptersLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex">
      <Sidebar />
      <div className="flex-1">
        <header className="bg-white dark:bg-gray-800 shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <a
                href="/"
                className="text-xl font-bold text-gray-900 dark:text-white"
              >
                Physical AI & Humanoid Robotics
              </a>
              <nav>
                <ul className="flex space-x-6">
                  <li>
                    <a
                      href="/"
                      className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href="/chapters"
                      className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
                    >
                      Chapters
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <article className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 border border-gray-200 dark:border-gray-700">
            {children}
          </article>
        </main>

        <footer className="mt-16 py-8 border-t border-gray-200 dark:border-gray-700">
          <div className="container mx-auto px-4 text-center text-gray-500 dark:text-gray-400">
            <p>© {new Date().getFullYear()} AI-NATIVE BOOK - Physical AI & Humanoid Robotics</p>
          </div>
        </footer>
      </div>
    </div>
  );
}