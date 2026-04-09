import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts';
import type { Hero } from '../types';

const CLASS_COLORS: Record<string, string> = {
  'Archère':        '#2dd4bf',
  'Paladin':        '#f59e0b',
  'Nécromancienne': '#ec4899',
  'Guerrier':       '#ef4444',
  'Druide':         '#10b981',
};

type Props = {
  heroes: Hero[];
};

function HeroStatsChart({ heroes }: Props) {
  const data = useMemo(() =>
    heroes.slice(0, 10).map(h => ({
      name: h.name,
      niveau: h.level,
      pv: h.hp,
      classe: h.classe,
    })),
  [heroes]);

  if (data.length === 0) return null;

  return (
    <section className="stats-chart-section" aria-label="Graphique des statistiques des héros">
      <h3 className="section-title">
        <span aria-hidden="true"> </span>Statistiques des Héros
      </h3>
      <div className="chart-container" role="img" aria-label={`Graphique en barres montrant le niveau et les points de vie des ${data.length} meilleurs héros`}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d2d44" />
            <XAxis
              dataKey="name"
              tick={{ fill: '#aaa', fontSize: 12 }}
              axisLine={{ stroke: '#2d2d44' }}
            />
            <YAxis
              tick={{ fill: '#aaa', fontSize: 12 }}
              axisLine={{ stroke: '#2d2d44' }}
            />
            <Tooltip
              contentStyle={{
                background: '#1e1e2e',
                border: '1px solid #2d2d44',
                borderRadius: 8,
                color: '#ddd',
              }}
              formatter={(value, name) => [
                value,
                name === 'niveau' ? 'Niveau' : 'PV',
              ]}
            />
            <Bar dataKey="niveau" name="niveau" radius={[4, 4, 0, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={CLASS_COLORS[entry.classe] ?? '#c0922a'} fillOpacity={0.85} />
              ))}
            </Bar>
            <Bar dataKey="pv" name="pv" radius={[4, 4, 0, 0]} fillOpacity={0.5}>
              {data.map((entry, i) => (
                <Cell key={i} fill={CLASS_COLORS[entry.classe] ?? '#c0922a'} fillOpacity={0.4} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="chart-legend">
        <span className="chart-legend-item"><span className="legend-swatch" style={{ opacity: 0.85 }} /> Niveau</span>
        <span className="chart-legend-item"><span className="legend-swatch" style={{ opacity: 0.4 }} /> PV</span>
      </p>
    </section>
  );
}

export default HeroStatsChart;
