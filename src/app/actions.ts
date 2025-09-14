'use server';

import {
  suggestMapping,
  type SuggestMappingInput,
  type SuggestMappingOutput,
} from '@/ai/flows/smart-mapping-suggestions';

type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

export async function getSmartMappingSuggestions(
  input: SuggestMappingInput
): Promise<ActionResult<SuggestMappingOutput>> {
  try {
    const suggestions = await suggestMapping(input);
    return { success: true, data: suggestions };
  } catch (error) {
    console.error('Error getting smart mapping suggestions:', error);
    return {
      success: false,
      error: 'Failed to retrieve mapping suggestions. Please try again.',
    };
  }
}
