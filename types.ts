import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  specs: string[];
  image: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}