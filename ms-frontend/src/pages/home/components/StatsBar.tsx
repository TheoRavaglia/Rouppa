interface StatItem {
  value: string;
  label: string;
  color: string;
}

interface StatsBarProps {
  stats: StatItem[];
}

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6 p-4 rounded-lg" style={{ backgroundColor: 'var(--rouppa-background-beige)' }}>
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className={`text-center ${index === 1 ? 'border-x border-gray-300' : ''}`}
        >
          <div className="text-2xl font-bold" style={{ color: stat.color }}>
            {stat.value}
          </div>
          <div className="text-xs text-gray-600">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}