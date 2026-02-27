interface CategoryCardProps {
  name: string;
  image: string;
  onClick: () => void;
}

export function CategoryCard({ name, image, onClick }: CategoryCardProps) {
  return (
    <div
      onClick={onClick}
      className="relative h-48 rounded-lg overflow-hidden cursor-pointer group"
    >
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
        <h3 className="text-white font-semibold text-lg p-4 w-full text-center">
          {name}
        </h3>
      </div>
    </div>
  );
}
