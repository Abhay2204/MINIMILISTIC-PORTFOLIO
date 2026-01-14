import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  icon: React.ReactNode;
  href: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description?: string;
}

export interface Service {
  id: number;
  title: string;
  isActive?: boolean;
}