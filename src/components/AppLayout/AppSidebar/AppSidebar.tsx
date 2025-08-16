import { User } from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import TEAM from '@/const/team';

// Menu items.
const items = [
  {
    title: 'Shivam Patel',
    url: `/portfolio/${TEAM.SHIVAM}`,
    icon: User,
  },
  {
    title: 'Yash Khokhar',
    url: `/portfolio/${TEAM.YASH}`,
    icon: User,
  },
  {
    title: 'Jexa Patel',
    url: `/portfolio/${TEAM.JEXA}`,
    icon: User,
  },
  {
    title: 'Ayushriba Jadeja',
    url: `/portfolio/${TEAM.AYUSHRIBA}`,
    icon: User,
  },
];

export function AppSidebar({
  onToggle,
  isOpen,
}: {
  onToggle: () => void;
  isOpen: boolean;
}) {
  return (
    <Sidebar
      className={`h-[calc(100vh-3.5rem)] top-14 ${isOpen ? 'w-50' : 'w-0'}`}
      onToggle={onToggle}
    >
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Team</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
