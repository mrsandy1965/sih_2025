'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import React from 'react';

import PageHeader from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { conceptMapData, namasteTerms, tm2Terms, biomedicineTerms } from '@/lib/data';

const systems = {
  NAMASTE: namasteTerms,
  'ICD-11-TM2': tm2Terms,
  'ICD-11-Biomedicine': biomedicineTerms,
};

const systemNames = Object.keys(systems);

const getEquivalenceStyle = (equivalence: string) => {
    switch (equivalence) {
        case 'equivalent': return 'border-green-500 text-green-700';
        case 'relatedto': return 'border-blue-500 text-blue-700';
        case 'wider': return 'border-orange-500 text-orange-700';
        case 'narrower': return 'border-purple-500 text-purple-700';
        default: return 'border-gray-400 text-gray-700';
    }
}

export default function ConceptMapPage() {
  const [activeCode, setActiveCode] = useState<string | null>(null);

  const renderColumn = (systemName: keyof typeof systems) => {
    const terms = systems[systemName];
    const mappings = conceptMapData.filter(m => 
        (m.sourceSystem === systemName && m.sourceCode === activeCode) ||
        (m.targetSystem === systemName && m.targetCode === activeCode)
    );
    const isRelated = (code: string) => activeCode === code || mappings.some(m => m.sourceCode === code || m.targetCode === code);

    return (
      <div className="flex-1" key={systemName}>
        <h3 className="mb-4 text-center text-lg font-semibold">{systemName}</h3>
        <div className="space-y-2">
          {terms.map((term) => (
            <div
              key={term.code}
              onClick={() => setActiveCode(term.code)}
              className={`cursor-pointer rounded-lg border-2 p-3 text-center transition-all duration-200 ${
                activeCode === term.code
                  ? 'border-primary bg-primary/10 shadow-lg'
                  : isRelated(term.code) ? 'border-dashed border-primary/50 bg-primary/5' : 'bg-card hover:bg-muted'
              }`}
            >
              <p className="font-bold">{term.code}</p>
              <p className="text-sm text-muted-foreground">{term.display}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  const getMappingsForActiveCode = () => {
      if (!activeCode) return [];
      return conceptMapData.filter(m => m.sourceCode === activeCode || m.targetCode === activeCode);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Concept Map Visualizer"
        description="Click on a code to see its relationships across terminologies."
      />
      
      <div className="flex w-full items-start justify-between gap-4 md:gap-8">
        {systemNames.map((name, index) => (
          <React.Fragment key={name}>
            {renderColumn(name as keyof typeof systems)}
            {index < systemNames.length - 1 && (
              <div className="hidden pt-20 md:block">
                <ArrowRight className="size-8 text-muted-foreground" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      
      {activeCode && getMappingsForActiveCode().length > 0 && (
          <Card className="mt-8">
              <CardHeader>
                  <CardTitle>Relationships for {activeCode}</CardTitle>
              </CardHeader>
              <CardContent>
                  <ul className="space-y-2">
                      {getMappingsForActiveCode().map((m, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm">
                              <span>{m.sourceSystem}: <strong>{m.sourceCode}</strong></span>
                              <ArrowRight className="size-4 shrink-0" />
                              <span>{m.targetSystem}: <strong>{m.targetCode}</strong></span>
                              <span className={`ml-auto rounded-full border px-2 py-0.5 text-xs ${getEquivalenceStyle(m.equivalence)}`}>
                                {m.equivalence}
                              </span>
                          </li>
                      ))}
                  </ul>
              </CardContent>
          </Card>
      )}
    </div>
  );
}
