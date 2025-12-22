'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import UserAccountDropdown from '@/components/common/UserAccountDropdown';

interface HeaderProps {
  currentPath?: string;
}

const Header = ({ currentPath = '/landing-page-builder' }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-card shadow-warm-sm z-[100]">
      <div className="h-full px-4 sm:px-6 flex items-center justify-between max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-3 sm:gap-4 md:gap-6 flex-1 min-w-0">
          <Link 
            href="/workspace-dashboard" 
            className="flex items-center gap-2 sm:gap-3 transition-opacity duration-250 ease-smooth hover:opacity-80 flex-shrink-0"
            aria-label="Landing Page Generator Home"
          >
            <svg 
              width="32" 
              height="32" 
              viewBox="0 0 40 40" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="flex-shrink-0 sm:w-10 sm:h-10"
            >
              <rect width="40" height="40" rx="8" fill="var(--color-primary)"/>
              <path 
                d="M12 14C12 12.8954 12.8954 12 14 12H26C27.1046 12 28 12.8954 28 14V20C28 21.1046 27.1046 22 26 22H14C12.8954 22 12 21.1046 12 20V14Z" 
                fill="var(--color-accent)"
              />
              <path 
                d="M12 25C12 24.4477 12.4477 24 13 24H27C27.5523 24 28 24.4477 28 25V27C28 27.5523 27.5523 28 27 28H13C12.4477 28 12 27.5523 12 27V25Z" 
                fill="white"
                fillOpacity="0.6"
              />
              <circle cx="16" cy="17" r="1.5" fill="white"/>
              <circle cx="20" cy="17" r="1.5" fill="white"/>
              <circle cx="24" cy="17" r="1.5" fill="white"/>
            </svg>
            <span className="font-heading text-base sm:text-lg md:text-xl font-semibold text-primary hidden xs:block truncate">
              Landing Page Generator
            </span>
          </Link>

          <div className="hidden lg:flex items-center flex-shrink-0">
            <span className="font-caption text-xs sm:text-sm text-muted-foreground px-3 py-1.5 rounded-md bg-muted whitespace-nowrap">
              Landing Page Builder
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
          <div className="hidden md:block">
            <UserAccountDropdown />
          </div>

          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Icon 
              name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} 
              size={24} 
              className="text-primary"
            />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <>
          <div 
            className="md:hidden fixed inset-0 bg-black/50 z-[150]"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
          <div className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-card z-[200] overflow-y-auto">
            <nav className="flex flex-col p-4 sm:p-6 gap-3 sm:gap-4 h-full">
              <div className="pb-3 sm:pb-4 border-b border-border flex flex-col gap-2">
                <Link
                  href="/workspace-dashboard"
                  onClick={closeMobileMenu}
                  className={`font-caption text-sm px-3 sm:px-4 py-2 rounded-md transition-colors duration-250 ${
                    currentPath === '/workspace-dashboard' ?'text-accent bg-accent/10 font-medium' :'text-muted-foreground hover:text-primary hover:bg-muted'
                  }`}
                >
                  Workspace
                </Link>
                <Link
                  href="/professional-tools"
                  onClick={closeMobileMenu}
                  className={`font-caption text-sm px-3 sm:px-4 py-2 rounded-md transition-colors duration-250 ${
                    currentPath === '/professional-tools' ?'text-accent bg-accent/10 font-medium' :'text-muted-foreground hover:text-primary hover:bg-muted'
                  }`}
                >
                  Professional Tools
                </Link>
                <Link
                  href="/template-gallery"
                  onClick={closeMobileMenu}
                  className={`font-caption text-sm px-3 sm:px-4 py-2 rounded-md transition-colors duration-250 ${
                    currentPath === '/template-gallery' ?'text-accent bg-accent/10 font-medium' :'text-muted-foreground hover:text-primary hover:bg-muted'
                  }`}
                >
                  Templates
                </Link>
                <Link
                  href="/template-customization-hub"
                  onClick={closeMobileMenu}
                  className={`font-caption text-sm px-3 sm:px-4 py-2 rounded-md transition-colors duration-250 ${
                    currentPath === '/template-customization-hub' ?'text-accent bg-accent/10 font-medium' :'text-muted-foreground hover:text-primary hover:bg-muted'
                  }`}
                >
                  Customize Template
                </Link>
                <Link
                  href="/landing-page-builder"
                  onClick={closeMobileMenu}
                  className={`font-caption text-sm px-3 sm:px-4 py-2 rounded-md transition-colors duration-250 ${
                    currentPath === '/landing-page-builder' ?'text-accent bg-accent/10 font-medium' :'text-muted-foreground hover:text-primary hover:bg-muted'
                  }`}
                >
                  Builder
                </Link>
              </div>

              <div className="pt-3 sm:pt-4">
                <UserAccountDropdown isMobile onItemClick={closeMobileMenu} />
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;