import { useState, useMemo } from 'react';
import type { Hero } from '../types';

export type SortCriteria = 'level' | 'hp' | 'classe';

export const PAGE_SIZE = 5;

type UseLeaderboardReturn = {
  sorted:           Hero[];
  paged:            Hero[];
  sortBy:           SortCriteria;
  classFilter:      string;
  search:           string;
  availableClasses: string[];
  page:             number;
  totalPages:       number;
  setSortBy:        (s: SortCriteria) => void;
  setClassFilter:   (c: string) => void;
  setSearch:        (s: string) => void;
  setPage:          (p: number) => void;
  resetFilters:     () => void;
};

export function useLeaderboard(heroes: Hero[]): UseLeaderboardReturn {
  const [sortBy, setSortBy]           = useState<SortCriteria>('level');
  const [classFilter, setClassFilter] = useState<string>('Tous');
  const [search, setSearch]           = useState('');
  const [page, setPage]               = useState(1);

  const availableClasses = useMemo(() => {
    const classes = new Set(heroes.map(h => h.classe));
    return ['Tous', ...Array.from(classes).sort()];
  }, [heroes]);

  const sorted = useMemo(() => {
    let filtered = heroes;

    // Filter by class
    if (classFilter !== 'Tous') {
      filtered = filtered.filter(h => h.classe === classFilter);
    }

    // Filter by name (case-insensitive)
    if (search.trim()) {
      const term = search.toLowerCase().trim();
      filtered = filtered.filter(h => h.name.toLowerCase().includes(term));
    }

    // Sort with multi-criteria
    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'level':
          return b.level - a.level || b.hp - a.hp;
        case 'hp':
          return b.hp - a.hp || b.level - a.level;
        case 'classe':
          return a.classe.localeCompare(b.classe) || b.level - a.level;
        default:
          return 0;
      }
    });
  }, [heroes, sortBy, classFilter, search]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));

  const safePage = Math.min(page, totalPages);

  const paged = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return sorted.slice(start, start + PAGE_SIZE);
  }, [sorted, safePage]);

  // Reset page when filters change
  const handleSetSearch = (s: string) => { setSearch(s); setPage(1); };
  const handleSetClassFilter = (c: string) => { setClassFilter(c); setPage(1); };
  const handleSetSortBy = (s: SortCriteria) => { setSortBy(s); setPage(1); };

  const resetFilters = () => {
    setSortBy('level');
    setClassFilter('Tous');
    setSearch('');
    setPage(1);
  };

  return {
    sorted,
    paged,
    sortBy,
    classFilter,
    search,
    availableClasses,
    page: safePage,
    totalPages,
    setSortBy: handleSetSortBy,
    setClassFilter: handleSetClassFilter,
    setSearch: handleSetSearch,
    setPage,
    resetFilters,
  };
}
