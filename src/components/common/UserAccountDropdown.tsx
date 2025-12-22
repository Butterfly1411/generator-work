'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface UserAccountDropdownProps {
  isMobile?: boolean;
  onItemClick?: () => void;
}

const UserAccountDropdown = ({ isMobile = false, onItemClick }: UserAccountDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const userData = {
    name: 'John Smith',
    email: 'john.smith@example.com',
    avatar: '/assets/images/avatar-placeholder.png',
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const handleItemClick = () => {
    closeDropdown();
    if (onItemClick) {
      onItemClick();
    }
  };

  const handleLogout = () => {
    handleItemClick();
    console.log('Logout clicked');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        closeDropdown();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDropdown();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  if (isMobile) {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-md">
          <AppImage
            src={userData.avatar}
            alt={userData.name}
            width={40}
            height={40}
            className="rounded-full"
          />
          <div className="flex-1 min-w-0">
            <p className="font-body text-sm font-medium text-primary truncate">
              {userData.name}
            </p>
            <p className="font-caption text-xs text-muted-foreground truncate">
              {userData.email}
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          <Link
            href="/profile"
            onClick={handleItemClick}
            className="flex items-center gap-3 px-4 py-3 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            <Icon name="UserCircleIcon" size={20} className="text-secondary" />
            <span className="font-body text-sm text-primary">Profile</span>
          </Link>

          <Link
            href="/settings"
            onClick={handleItemClick}
            className="flex items-center gap-3 px-4 py-3 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            <Icon name="Cog6ToothIcon" size={20} className="text-secondary" />
            <span className="font-body text-sm text-primary">Settings</span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth text-left focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            <Icon name="ArrowRightOnRectangleIcon" size={20} className="text-secondary" />
            <span className="font-body text-sm text-primary">Logout</span>
          </button>
        </nav>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        aria-label="User account menu"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <AppImage
          src={userData.avatar}
          alt={userData.name}
          width={32}
          height={32}
          className="rounded-full"
        />
        <Icon 
          name="ChevronDownIcon" 
          size={16} 
          className={`text-secondary transition-transform duration-250 ease-smooth ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-popover rounded-md shadow-warm-lg border border-border z-[200]">
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <AppImage
                src={userData.avatar}
                alt={userData.name}
                width={40}
                height={40}
                className="rounded-full"
              />
              <div className="flex-1 min-w-0">
                <p className="font-body text-sm font-medium text-primary truncate">
                  {userData.name}
                </p>
                <p className="font-caption text-xs text-muted-foreground truncate">
                  {userData.email}
                </p>
              </div>
            </div>
          </div>

          <nav className="p-2">
            <Link
              href="/profile"
              onClick={handleItemClick}
              className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <Icon name="UserCircleIcon" size={20} className="text-secondary" />
              <span className="font-body text-sm text-primary">Profile</span>
            </Link>

            <Link
              href="/settings"
              onClick={handleItemClick}
              className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <Icon name="Cog6ToothIcon" size={20} className="text-secondary" />
              <span className="font-body text-sm text-primary">Settings</span>
            </Link>
          </nav>

          <div className="p-2 border-t border-border">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted transition-colors duration-250 ease-smooth text-left focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <Icon name="ArrowRightOnRectangleIcon" size={20} className="text-secondary" />
              <span className="font-body text-sm text-primary">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserAccountDropdown;