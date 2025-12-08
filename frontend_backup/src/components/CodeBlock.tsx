'use client';

import { ReactNode } from 'react';

interface CodeBlockProps {
  children: ReactNode;
  language?: string;
  className?: string;
}

export function CodeBlock({ children, language = '', className = '' }: CodeBlockProps) {
  return (
    <pre className={`bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto ${className}`}>
      <code className={`language-${language}`}>
        {children}
      </code>
    </pre>
  );
}