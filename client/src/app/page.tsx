import GameCard from '@/components/GameCard';
import { Game } from '@/types';

async function getGames(): Promise<Game[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/games`);
    if (!res.ok) {
      throw new Error('Failed to fetch games');
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function Home() {
  const games = await getGames();

  return (
    <main className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-purple-400">Top Up Game Online</h1>
        <p className="text-gray-400 mt-2">Cepat, Aman, dan Terpercaya</p>
      </header>

      <section>
        <h2 className="text-2xl font-semibold mb-6 text-cyan-400">Game Populer</h2>
        {games.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">Gagal memuat game. Coba lagi nanti.</p>
        )}
      </section>
    </main>
  );
}
