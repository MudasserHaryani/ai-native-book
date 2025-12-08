'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Define the sidebar structure based on the content
const sidebarItems = [
  {
    title: 'ROS 2 - Robotic Nervous System',
    items: [
      { title: 'Introduction', href: '/chapters/ros2-nervous-system' },
      { title: 'Nodes, Topics, Services', href: '/chapters/ros2-nervous-system/nodes-topics-services' },
      { title: 'Services & Actions', href: '/chapters/ros2-nervous-system/services-actions' },
    ]
  }
];

export default function Sidebar() {
  const pathname = usePathname();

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