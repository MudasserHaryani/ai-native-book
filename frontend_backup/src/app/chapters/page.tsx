import fs from 'fs';
import path from 'path';
import Link from 'next/link';

async function getChapters() {
  const contentDir = path.join(process.cwd(), 'content', 'chapters');

  if (!fs.existsSync(contentDir)) {
    return [];
  }

  const chapterDirs = fs.readdirSync(contentDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  const chapters = [];

  for (const chapterDir of chapterDirs) {
    const chapterPath = path.join(contentDir, chapterDir);
    const indexPath = path.join(chapterPath, 'index.md');

    if (fs.existsSync(indexPath)) {
      const fileContent = fs.readFileSync(indexPath, 'utf8');
      // Extract frontmatter if available
      const frontmatterMatch = fileContent.match(/^---\n([\s\S]*?)\n---/);
      let description = 'Learn more about this topic.';

      if (frontmatterMatch) {
        const frontmatter = frontmatterMatch[1];
        const descriptionMatch = frontmatter.match(/description:\s*["'](.*)["']/);
        if (descriptionMatch) {
          description = descriptionMatch[1];
        }
      }

      const files = fs.readdirSync(chapterPath)
        .filter(file => file.endsWith('.md'));

      const sections = [];

      // Add other markdown files as sections
      for (const file of files) {
        if (file !== 'index.md' && file.endsWith('.md')) {
          const fileNameWithoutExt = file.replace('.md', '');
          const title = fileNameWithoutExt
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');

          sections.push({
            title: title,
            path: `/chapters/${chapterDir}/${fileNameWithoutExt}`
          });
        }
      }

      const title = chapterDir
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      chapters.push({
        id: chapterDir,
        title: title,
        description: description,
        sections: sections
      });
    }
  }

  return chapters;
}

export default async function ChaptersIndex() {
  const chapters = await getChapters();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="text-xl font-bold text-gray-900 dark:text-white"
            >
              Physical AI & Humanoid Robotics
            </Link>
            <nav>
              <ul className="flex space-x-6">
                <li>
                  <Link
                    href="/"
                    className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/chapters"
                    className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
                  >
                    Chapters
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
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

              {chapter.sections.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Sections:</h3>
                  <ul className="space-y-1">
                    {chapter.sections.map((section, idx) => (
                      <li key={idx} className="ml-2">
                        <Link
                          href={section.path}
                          className="text-blue-600 hover:underline dark:text-blue-400 text-sm"
                        >
                          • {section.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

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
      </main>

      <footer className="mt-16 py-8 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 text-center text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} AI-NATIVE BOOK - Physical AI & Humanoid Robotics</p>
        </div>
      </footer>
    </div>
  );
}