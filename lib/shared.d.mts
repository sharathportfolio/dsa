export const groups: [string, string, string, string][];
export function slug(s: string): string;
export function rankSearch<
  T extends {
    title: string;
    description?: string;
    tags?: string[];
    search?: string;
  },
>(items: T[], q: string): T[];
export function validSlug(s: string): boolean;
