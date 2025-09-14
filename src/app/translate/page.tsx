import PageHeader from '@/components/page-header';
import { SmartMapper } from '@/components/smart-mapper';

export default function TranslatePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Smart Translation & Mapping"
        description="Get AI-powered mapping suggestions between terminology systems."
      />
      <SmartMapper />
    </div>
  );
}
