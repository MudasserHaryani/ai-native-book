'use client';

import { usePathname } from 'next/navigation';
import SidebarContent from './SidebarContent';

export default function SidebarWrapper() {
  const pathname = usePathname();

  return <SidebarContent pathname={pathname} />;
}