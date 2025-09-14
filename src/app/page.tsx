import { DashboardCards } from '@/components/dashboard-cards';
import PageHeader from '@/components/page-header';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Welcome to AyushLink"
        description="Your unified terminology service for Ayush and modern medicine."
      />
      <DashboardCards />
    </div>
  );
}
