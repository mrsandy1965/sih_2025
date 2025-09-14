'use client';

import {
  BookText,
  Bot,
  ArrowRight,
  Route,
  Search,
} from 'lucide-react';
import Link from 'next/link';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

const features = [
  {
    title: 'Terminology Lookup',
    description: 'Search NAMASTE, TM2, and Biomedicine terms instantly.',
    href: '/lookup',
    icon: <Search className="size-8 text-primary" />,
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Smart Translation & Mapping',
    description: 'Translate between terminologies with AI-powered suggestions.',
    href: '/translate',
    icon: <Bot className="size-8 text-primary" />,
    bgColor: 'bg-orange-50',
  },
  {
    title: 'Concept Map Visualizer',
    description: 'Explore the relationships between different coding systems.',
    href: '/concept-map',
    icon: <Route className="size-8 text-primary" />,
    bgColor: 'bg-green-50',
  },
  {
    title: 'FHIR CodeSystem',
    description: 'Access the NAMASTE terminology in a standardized FHIR format.',
    href: '/codesystem',
    icon: <BookText className="size-8 text-primary" />,
    bgColor: 'bg-purple-50',
  },
];

export function DashboardCards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((feature) => (
        <Link href={feature.href} key={feature.title} className="group">
          <Card className="flex h-full transform flex-col transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
            <CardHeader>
              <div className="mb-4 flex items-center justify-between">
                <div className={cn('rounded-lg p-3', feature.bgColor)}>
                  {feature.icon}
                </div>
                 <ArrowRight className="size-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1" />
              </div>
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
