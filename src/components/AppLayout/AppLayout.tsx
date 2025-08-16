import { useEffect, useState } from 'react';
import { PanelRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SidebarProvider } from '../ui/sidebar';
import { AppSidebar } from './AppSidebar/AppSidebar';
import { Outlet, useNavigate, useParams } from 'react-router';
import type { Config } from '@/types/portfolio';
import ScrollToTop from '../util/ScrollToTop';

const AppLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { teamMemberName } = useParams<{ teamMemberName: string }>();
  const [config, setConfig] = useState<Config | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadConfig = async () => {
      try {
        if (!teamMemberName) return;

        const configModule = await import(
          `../../config/${teamMemberName}.config.json`
        );
        setConfig(configModule.default);
      } catch (err) {
        console.error('Failed to load config:', err);
      }
    };

    loadConfig();
  }, [teamMemberName]);

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
      });
    }
  };

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About Me', id: 'about' },
    { label: 'Experience', id: 'experience' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact Me', id: 'contact' },
  ];

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col relative">
        <nav className="h-14 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
          <div className="flex items-center justify-between h-full px-4">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="h-8 w-8"
              >
                <PanelRight className="h-4 w-4" />
              </Button>
              <h2 className="font-semibold text-lg">
                {config?.fullName || 'Team Portfolio'}
              </h2>
            </div>

            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {item.label}
                </Button>
              ))}
              <Button
                variant="destructive"
                onClick={() => navigate('/')}
              >
                Exit
              </Button>
            </div>

            <div className="md:hidden">
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(!isOpen)}
                  className="h-8 w-8"
                >
                  <PanelRight className="h-4 w-4" />
                </Button>

                {isOpen && (
                  <div className="absolute right-0 top-full mt-1 w-48 bg-background border rounded-md shadow-lg py-1 z-50">
                    {navItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          scrollToSection(item.id);
                          setIsOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                    <Button
                      variant="destructive"
                      onClick={() => navigate('/')}
                    >
                      Exit
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        <div className="flex flex-1 relative">
          <SidebarProvider>
            <AppSidebar
              isOpen={isOpen}
              onToggle={toggleSidebar}
            />
          </SidebarProvider>

          <main className="flex-1 p-2">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};

export default AppLayout;
