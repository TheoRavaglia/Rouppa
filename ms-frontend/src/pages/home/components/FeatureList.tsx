interface Feature {
  color: string;
  text: string;
}

interface FeatureListProps {
  features: Feature[];
}

export function FeatureList({ features }: FeatureListProps) {
  return (
    <ul className="space-y-3 mb-8">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center gap-3">
          <div 
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: feature.color }}
          />
          <span className="text-gray-700">{feature.text}</span>
        </li>
      ))}
    </ul>
  );
}