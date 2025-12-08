import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { serialize } from 'next-mdx-remote/serialize';

// Custom components for MDX
const components = {
  h1: (props: any) => <h1 className="text-3xl font-bold mt-6 mb-4 text-gray-900 dark:text-white" {...props} />,
  h2: (props: any) => <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-800 dark:text-gray-200" {...props} />,
  h3: (props: any) => <h3 className="text-xl font-medium mt-4 mb-2 text-gray-800 dark:text-gray-200" {...props} />,
  p: (props: any) => <p className="mb-4 text-gray-700 dark:text-gray-300" {...props} />,
  ul: (props: any) => <ul className="list-disc pl-6 mb-4 space-y-2" {...props} />,
  ol: (props: any) => <ol className="list-decimal pl-6 mb-4 space-y-2" {...props} />,
  li: (props: any) => <li className="text-gray-700 dark:text-gray-300" {...props} />,
  code: (props: any) => <code className="bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-sm font-mono" {...props} />,
  pre: (props: any) => <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto my-4" {...props} />,
  a: (props: any) => <a className="text-blue-600 hover:underline dark:text-blue-400" {...props} />,
};

export default async function ChapterPage({ params }: { params: { slug: string } }) {
  const { slug } = params;

  // Read the markdown file from the content directory
  const contentDirectory = path.join(process.cwd(), 'content', 'chapters', slug);
  const indexPath = path.join(contentDirectory, 'index.md');

  let filePath;
  let content = '';

  // Check if index.md exists for the chapter
  if (fs.existsSync(indexPath)) {
    filePath = indexPath;
  } else {
    // If not, look for a file with the same name as the slug
    const slugPath = path.join(contentDirectory, `${slug}.md`);
    if (fs.existsSync(slugPath)) {
      filePath = slugPath;
    } else {
      // If neither exists, return an error page
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Chapter Not Found</h1>
            <p className="text-gray-600 dark:text-gray-300">The chapter "{slug}" does not exist or has no content yet.</p>
          </div>
        </div>
      );
    }
  }

  try {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { content: fileContent, data } = matter(fileContents);

    // Serialize the markdown content to MDX
    const mdxSource = await serialize(fileContent);

    return (
      <div className="prose dark:prose-invert max-w-none">
        <MDXRemote source={mdxSource} components={components} />
      </div>
    );
  } catch (error) {
    console.error(`Error reading chapter ${slug}:`, error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Error Loading Chapter</h1>
          <p className="text-gray-600 dark:text-gray-300">There was an error loading the chapter "{slug}".</p>
        </div>
      </div>
    );
  }
}