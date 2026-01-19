import { Game } from '@/types';
import Link from 'next/link';

interface GameCardProps {
  game: Game;
}

export default function GameCard({ game }: GameCardProps) {
  return (
    <Link href={`/games/${game.slug}`}>
      <div className="group relative block overflow-hidden rounded-lg border border-gray-800 bg-gray-900">
        <img
          src={game.image}
          alt={game.name}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 group-hover:bg-opacity-70"></div>
        <div className="absolute inset-0 flex items-end p-4">
          <h3 className="text-lg font-bold text-white">{game.name}</h3>
        </div>
      </div>
    </Link>
  );
}
