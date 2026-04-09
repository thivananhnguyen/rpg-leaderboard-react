import type { SortCriteria } from '../hooks/useLeaderboard';

const CLASS_EMOJI: Record<string, string> = {
  'Archère':        '🏹',
  'Paladin':        '🛡️',
  'Nécromancienne': '💀',
  'Guerrier':       '⚔️',
  'Druide':         '🌿',
};

const SORT_OPTIONS: { key: SortCriteria; label: string; ariaLabel: string }[] = [
  { key: 'level',  label: 'Niveau ↓',     ariaLabel: 'Trier par niveau décroissant' },
  { key: 'hp',     label: 'HP ↓',         ariaLabel: 'Trier par points de vie décroissants' },
  { key: 'classe', label: 'Classe (A-Z)', ariaLabel: 'Trier par classe alphabétique' },
];

type Props = {
  search:           string;
  sortBy:           SortCriteria;
  classFilter:      string;
  availableClasses: string[];
  hasFilters:       boolean;
  onSearch:         (s: string) => void;
  onSortBy:         (s: SortCriteria) => void;
  onClassFilter:    (c: string) => void;
  onReset:          () => void;
};

function LeaderboardControls({
  search, sortBy, classFilter, availableClasses,
  hasFilters, onSearch, onSortBy, onClassFilter, onReset,
}: Props) {
  return (
    <section className="leaderboard-controls" aria-label="Filtres et recherche du classement">
      <div className="leaderboard-search">
        <label htmlFor="lb-search" className="sr-only">Rechercher un héros par nom</label>
        <input
          id="lb-search"
          type="search"
          className="search-input"
          placeholder="🔍 Rechercher un héros..."
          value={search}
          onChange={e => onSearch(e.target.value)}
        />
      </div>

      <fieldset className="leaderboard-sort" aria-label="Options de tri">
        <legend className="control-label">Trier par :</legend>
        {SORT_OPTIONS.map(opt => (
          <button
            key={opt.key}
            type="button"
            className={`sort-btn ${sortBy === opt.key ? 'active' : ''}`}
            onClick={() => onSortBy(opt.key)}
            aria-pressed={sortBy === opt.key}
            aria-label={opt.ariaLabel}
          >
            {opt.label}
          </button>
        ))}
      </fieldset>

      <fieldset className="leaderboard-class-filter" aria-label="Filtrer par classe de héros">
        <legend className="control-label">Classe :</legend>
        {availableClasses.map(cls => (
          <button
            key={cls}
            type="button"
            className={`class-btn ${classFilter === cls ? 'active' : ''}`}
            onClick={() => onClassFilter(cls)}
            aria-pressed={classFilter === cls}
            aria-label={cls === 'Tous' ? 'Afficher toutes les classes' : `Filtrer par classe ${cls}`}
          >
            {cls !== 'Tous' && <span aria-hidden="true">{CLASS_EMOJI[cls] ?? '🧙'} </span>}{cls}
          </button>
        ))}
      </fieldset>

      {hasFilters && (
        <button type="button" className="btn-outline btn-sm" onClick={onReset} aria-label="Réinitialiser tous les filtres et le tri">
          <span aria-hidden="true">✕ </span>Reset filters
        </button>
      )}
    </section>
  );
}

export default LeaderboardControls;
