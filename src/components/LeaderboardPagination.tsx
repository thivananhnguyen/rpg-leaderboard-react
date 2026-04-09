type Props = {
  page:       number;
  totalPages: number;
  onPage:     (p: number) => void;
};

function LeaderboardPagination({ page, totalPages, onPage }: Props) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pagination du classement">
      <button
        type="button"
        className="pagination-btn"
        onClick={() => onPage(page - 1)}
        disabled={page <= 1}
        aria-label="Page précédente"
      >
        ← Précédent
      </button>
      <span className="pagination-info" aria-current="page">
        Page {page} / {totalPages}
      </span>
      <button
        type="button"
        className="pagination-btn"
        onClick={() => onPage(page + 1)}
        disabled={page >= totalPages}
        aria-label="Page suivante"
      >
        Suivant →
      </button>
    </nav>
  );
}

export default LeaderboardPagination;
