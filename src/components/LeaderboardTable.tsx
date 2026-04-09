import type { Hero } from '../types';
import type { SortCriteria } from '../hooks/useLeaderboard';
import { PAGE_SIZE } from '../hooks/useLeaderboard';
import { useGuild } from '../context/GuildContext';

const CLASS_EMOJI: Record<string, string> = {
  'Archère':        '🏹',
  'Paladin':        '🛡️',
  'Nécromancienne': '💀',
  'Guerrier':       '⚔️',
  'Druide':         '🌿',
};

type Props = {
  paged:       Hero[];
  sortBy:      SortCriteria;
  classFilter: string;
  search:      string;
  page:        number;
  totalPages:  number;
  onSortBy:    (s: SortCriteria) => void;
};

function LeaderboardTable({ paged, sortBy, classFilter, search, page, totalPages, onSortBy }: Props) {
  const { completedQuests } = useGuild();

  return (
    <div className="leaderboard-table-wrapper" role="region" aria-label="Tableau de classement des héros" tabIndex={0}>
      <table className="leaderboard-table">
        <caption className="sr-only">
          Classement des héros trié par {sortBy === 'level' ? 'niveau' : sortBy === 'hp' ? 'points de vie' : 'classe'}
          {classFilter !== 'Tous' ? `, filtré par classe ${classFilter}` : ''}
          {search ? `, recherche : ${search}` : ''}
          , page {page} sur {totalPages}
        </caption>
        <thead>
          <tr>
            <th scope="col">Rang</th>
            <th scope="col">Nom</th>
            <th scope="col" aria-sort={sortBy === 'classe' ? 'ascending' : 'none'}>
              <button type="button" className="th-sort-btn" onClick={() => onSortBy('classe')}
                aria-label={`Trier par classe${sortBy === 'classe' ? ', tri actif croissant' : ''}`}>
                Classe {sortBy === 'classe' && <span aria-hidden="true">↓</span>}
              </button>
            </th>
            <th scope="col" aria-sort={sortBy === 'level' ? 'descending' : 'none'}>
              <button type="button" className="th-sort-btn" onClick={() => onSortBy('level')}
                aria-label={`Trier par niveau${sortBy === 'level' ? ', tri actif décroissant' : ''}`}>
                Niveau {sortBy === 'level' && <span aria-hidden="true">↓</span>}
              </button>
            </th>
            <th scope="col" aria-sort={sortBy === 'hp' ? 'descending' : 'none'}>
              <button type="button" className="th-sort-btn" onClick={() => onSortBy('hp')}
                aria-label={`Trier par points de vie${sortBy === 'hp' ? ', tri actif décroissant' : ''}`}>
                PV {sortBy === 'hp' && <span aria-hidden="true">↓</span>}
              </button>
            </th>
            <th scope="col">Quêtes</th>
            <th scope="col">Statut</th>
          </tr>
        </thead>
        <tbody>
          {paged.map((hero, i) => {
            const globalIndex = (page - 1) * PAGE_SIZE + i;
            const sessionQuests = completedQuests[hero.id] ?? 0;
            const questCount = (hero.questsCompleted ?? 0) + sessionQuests;
            return (
              <tr
                key={hero.id}
                className={`hero-row ${globalIndex === 0 ? 'first-place' : ''} ${!hero.isAlive ? 'dead-row' : ''}`}
                aria-label={`Rang ${globalIndex + 1}, ${hero.name}, ${hero.classe}, niveau ${hero.level}, ${hero.hp} PV, ${questCount} quêtes, ${hero.isAlive ? 'vivant' : 'mort'}`}
              >
                <td className="rank-cell">
                  {globalIndex === 0 ? (
                    <span className="rank-badge rank-1">
                      <span aria-hidden="true">👑 </span>
                      <span className="sr-only">Premier du classement, rang </span>1
                    </span>
                  ) : globalIndex === 1 ? (
                    <span className="rank-badge rank-2">
                      <span aria-hidden="true">🥈 </span>
                      <span className="sr-only">Deuxième du classement, rang </span>{globalIndex + 1}
                    </span>
                  ) : globalIndex === 2 ? (
                    <span className="rank-badge rank-3">
                      <span aria-hidden="true">🥉 </span>
                      <span className="sr-only">Troisième du classement, rang </span>{globalIndex + 1}
                    </span>
                  ) : (
                    <span className="rank-badge">{globalIndex + 1}</span>
                  )}
                </td>
                <td className="name-cell">
                  <span className="hero-table-emoji" aria-hidden="true">{CLASS_EMOJI[hero.classe] ?? '🧙'}</span>
                  {hero.name}
                </td>
                <td className="class-cell">{hero.classe}</td>
                <td className="level-cell">{hero.level}</td>
                <td className="hp-cell">{hero.hp} <abbr title="Points de vie">PV</abbr></td>
                <td className="quest-cell">
                  <span className="quest-count" aria-label={`${questCount} quête${questCount !== 1 ? 's' : ''} complétée${questCount !== 1 ? 's' : ''}`}>
                    {questCount > 0 ? `🏅 ${questCount}` : '—'}
                  </span>
                </td>
                <td className="status-cell">
                  <span className={`status-badge-leaderboard ${hero.isAlive ? 'badge-alive' : 'badge-dead'}`}>
                    <span aria-hidden="true">{hero.isAlive ? '✅ ' : '💀 '}</span>
                    {hero.isAlive ? 'Vivant' : 'Mort'}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default LeaderboardTable;
