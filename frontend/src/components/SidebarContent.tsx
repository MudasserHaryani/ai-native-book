import fs from 'fs';
import path from 'path';
import Link from 'next/link';

type SidebarItem = {
  title: string;
  href: string;
};

type SidebarSection = {
  title: string;
  items: SidebarItem[];
};

async function getSidebarItems() {
  const contentDir = path.join(process.cwd(), 'content', 'chapters');

  if (!fs.existsSync(contentDir)) {
    return [];
  }

  const chapterDirs = fs.readdirSync(contentDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  const sidebarItems: SidebarSection[] = [];

  for (const chapterDir of chapterDirs) {
    const chapterPath = path.join(contentDir, chapterDir);
    const files = fs.readdirSync(chapterPath)
      .filter(file => file.endsWith('.md'));

    const chapterItems: SidebarItem[] = [];

    // Add the main chapter index page
    if (files.includes('index.md')) {
      chapterItems.push({
        title: 'Introduction',
        href: `/chapters/${chapterDir}`
      });
    }

    // Add other markdown files as sections
    for (const file of files) {
      if (file !== 'index.md' && file.endsWith('.md')) {
        const fileNameWithoutExt = file.replace('.md', '');
        const title = fileNameWithoutExt
          .split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');

        chapterItems.push({
          title: title,
          href: `/chapters/${chapterDir}/${fileNameWithoutExt}`
        });
      }
    }

    if (chapterItems.length > 0) {
      const chapterTitle = chapterDir
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      sidebarItems.push({
        title: chapterTitle,
        items: chapterItems
      });
    }
  }

  return sidebarItems;
}

export default async function SidebarContent({ pathname }: { pathname: string }) {
  const sidebarItems = await getSidebarItems();

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex-shrink-0 hidden md:block">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Chapters</h2>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          {sidebarItems.map((section, sectionIndex) => (
            <li key={sectionIndex}>
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                {section.title}
              </h3>
              <ul className="space-y-1">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <Link
                      href={item.href}
                      className={`block px-3 py-2 rounded-md text-sm ${
                        pathname === item.href
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100'
                          : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                      }`}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}