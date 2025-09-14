'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';

import PageHeader from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { allTerms, type Terminology } from '@/lib/data';

export default function LookupPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTerms = useMemo(() => {
    if (!searchQuery) {
      return allTerms;
    }
    return allTerms.filter(
      (term) =>
        term.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        term.display.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const getBadgeVariant = (system: string) => {
    switch (system) {
      case 'NAMASTE':
        return 'default';
      case 'ICD-11-TM2':
        return 'secondary';
      case 'ICD-11-Biomedicine':
        return 'outline';
      default:
        return 'default';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Terminology Lookup"
        description="Search for codes and terms across NAMASTE, TM2, and Biomedicine systems."
      />
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by code or display name..."
            className="w-full rounded-lg pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-1/4">Code</TableHead>
              <TableHead className="w-1/2">Display Name</TableHead>
              <TableHead className="w-1/4">System</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTerms.length > 0 ? (
              filteredTerms.map((term) => (
                <TableRow key={`${term.system}-${term.code}`}>
                  <TableCell className="font-medium">{term.code}</TableCell>
                  <TableCell>{term.display}</TableCell>
                  <TableCell>
                    <Badge variant={getBadgeVariant(term.system)}>
                      {term.system}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
