import { useHeroes }       from '../hooks/useHeroes';
import { useLeaderboard } from '../hooks/useLeaderboard';
import { LoadingState, ErrorState, EmptyState } from '../components/StateComponents';
import HeroStatsChart      from '../components/HeroStatsChart';
import LeaderboardControls from '../components/LeaderboardControls';
import LeaderboardTable    from '../components/LeaderboardTable';
import LeaderboardPagination from '../components/LeaderboardPagination';

function LeaderboardPage() {
  const { heroes, loading, error, refetch } = useHeroes();
  const {
    sorted, paged, sortBy, classFilter, search,
    availableClasses, page, totalPages,
    setSortBy, setClassFilter, setSearch, setPage, resetFilters,
  } = useLeaderboard(heroes);

  if (loading) return <LoadingState message="Chargement du classement..." />;
  if (error)   return <ErrorState message={error} onRetry={refetch} />;

  const hasFilters = search !== '' || classFilter !== 'Tous' || sortBy !== 'level';

  return (
    <div className="page leaderboard-page">
      <h2 className="page-title">
        <span aria-hidden="true">🏆 </span>Classement des Héros
      </h2>
      <p className="page-subtitle">{heroes.length} héros enregistrés</p>

      <HeroStatsChart heroes={sorted} />

      <LeaderboardControls
        search={search}
        sortBy={sortBy}
        classFilter={classFilter}
        availableClasses={availableClasses}
        hasFilters={hasFilters}
        onSearch={setSearch}
        onSortBy={setSortBy}
        onClassFilter={setClassFilter}
        onReset={resetFilters}
      />

      <div aria-live="polite" aria-atomic="true">
        {(search || classFilter !== 'Tous') && (
          <p className="filter-count">
            {sorted.length} héros trouvé{sorted.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          emoji="🔍"
          title="Aucun héros trouvé"
          subtitle="Essayez d'autres filtres ou termes de recherche."
        />
      ) : (
        <>
          <LeaderboardTable
            paged={paged}
            sortBy={sortBy}
            classFilter={classFilter}
            search={search}
            page={page}
            totalPages={totalPages}
            onSortBy={setSortBy}
          />
          <LeaderboardPagination page={page} totalPages={totalPages} onPage={setPage} />
        </>
      )}
    </div>
  );
}

export default LeaderboardPage;
