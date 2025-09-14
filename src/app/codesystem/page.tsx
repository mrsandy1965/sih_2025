import PageHeader from '@/components/page-header';
import { fhirCodeSystem } from '@/lib/data';

export default function CodeSystemPage() {
  const codeSystemString = JSON.stringify(fhirCodeSystem, null, 2);

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="FHIR CodeSystem: NAMASTE"
        description="The NAMASTE terminology exposed as a FHIR R4-compliant CodeSystem resource."
      />
      <div className="max-h-[70vh] overflow-auto rounded-lg bg-gray-900 p-4">
        <pre className="font-code text-sm text-white">
          <code>{codeSystemString}</code>
        </pre>
      </div>
    </div>
  );
}
