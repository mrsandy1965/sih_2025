export type Terminology = {
  code: string;
  display: string;
  system: string;
};

export const namasteTerms: Terminology[] = [
  { code: 'N01.0', display: 'Vataja Jwara (Fever due to Vata)', system: 'NAMASTE' },
  { code: 'N01.1', display: 'Pittaja Jwara (Fever due to Pitta)', system: 'NAMASTE' },
  { code: 'N02.3', display: 'Kaphaja Kasa (Cough due to Kapha)', system: 'NAMASTE' },
  { code: 'N10.1', display: 'Amlapitta (Acid Dyspepsia)', system: 'NAMASTE' },
  { code: 'N15.0', display: 'Amavata (Rheumatoid Arthritis)', system: 'NAMASTE' },
];

export const tm2Terms: Terminology[] = [
  { code: 'TK80', display: 'Fever pattern', system: 'ICD-11-TM2' },
  { code: 'TK81.0', display: 'Exterior pattern', system: 'ICD-11-TM2' },
  { code: 'TM01.2', display: 'Phlegm pattern cough', system: 'ICD-11-TM2' },
  { code: 'TD00.1', display: 'Stomach qi counterflow', system: 'ICD-11-TM2' },
  { code: 'TE21.1', display: 'Wind-damp-heat impediment', system: 'ICD-11-TM2' },
];

export const biomedicineTerms: Terminology[] = [
  { code: 'MG41', display: 'Fever of unknown origin', system: 'ICD-11-Biomedicine' },
  { code: 'CA01', display: 'Common cold', system: 'ICD-11-Biomedicine' },
  { code: 'CB02.1', display: 'Acute bronchitis', system: 'ICD-11-Biomedicine' },
  { code: 'DD90.0', display: 'Gastro-oesophageal reflux disease', system: 'ICD-11-Biomedicine' },
  { code: 'FA20.0', display: 'Rheumatoid arthritis', system: 'ICD-11-Biomedicine' },
];

export const allTerms: Terminology[] = [...namasteTerms, ...tm2Terms, ...biomedicineTerms];

export type ConceptMap = {
  sourceCode: string;
  sourceSystem: string;
  targetCode: string;
  targetSystem: string;
  equivalence: 'equivalent' | 'relatedto' | 'wider' | 'narrower';
};

export const conceptMapData: ConceptMap[] = [
  { sourceCode: 'N01.0', sourceSystem: 'NAMASTE', targetCode: 'TK80', targetSystem: 'ICD-11-TM2', equivalence: 'relatedto' },
  { sourceCode: 'TK80', sourceSystem: 'ICD-11-TM2', targetCode: 'MG41', targetSystem: 'ICD-11-Biomedicine', equivalence: 'equivalent' },
  { sourceCode: 'N02.3', sourceSystem: 'NAMASTE', targetCode: 'TM01.2', targetSystem: 'ICD-11-TM2', equivalence: 'equivalent' },
  { sourceCode: 'TM01.2', sourceSystem: 'ICD-11-TM2', targetCode: 'CB02.1', targetSystem: 'ICD-11-Biomedicine', equivalence: 'wider' },
  { sourceCode: 'N10.1', sourceSystem: 'NAMASTE', targetCode: 'TD00.1', targetSystem: 'ICD-11-TM2', equivalence: 'relatedto' },
  { sourceCode: 'TD00.1', sourceSystem: 'ICD-11-TM2', targetCode: 'DD90.0', targetSystem: 'ICD-11-Biomedicine', equivalence: 'equivalent' },
  { sourceCode: 'N15.0', sourceSystem: 'NAMASTE', targetCode: 'TE21.1', targetSystem: 'ICD-11-TM2', equivalence: 'equivalent' },
  { sourceCode: 'TE21.1', sourceSystem: 'ICD-11-TM2', targetCode: 'FA20.0', targetSystem: 'ICD-11-Biomedicine', equivalence: 'equivalent' },
];

export const fhirCodeSystem = {
  "resourceType": "CodeSystem",
  "id": "namaste",
  "url": "https://namsterms.in/fhir/CodeSystem/namaste",
  "version": "1.0.0",
  "name": "NAMASTE",
  "title": "National AYUSH Morbidity and Standardized Terminologies Electronic Portal",
  "status": "active",
  "experimental": false,
  "date": new Date().toISOString(),
  "publisher": "Ministry of Ayush, Government of India",
  "contact": [{
    "name": "Ministry of Ayush",
    "telecom": [{
      "system": "url",
      "value": "https://www.ayush.gov.in/"
    }]
  }],
  "description": "This code system provides standardized terminologies for Ayurveda, Siddha, and Unani systems of medicine.",
  "caseSensitive": true,
  "content": "complete",
  "concept": namasteTerms.map(term => ({
    "code": term.code,
    "display": term.display
  }))
};
