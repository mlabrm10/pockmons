
import { notFound } from 'next/navigation';

//used generateStaticParams since it was reccomended with Next.js 15 and the App Router
export async function generateStaticParams() {
    return Array.from({ length: 1000 }, (_, i) => ({
        id: (i + 1).toString(),
    }));
}


async function getMonsterData(id) {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) notFound();
    return res.json();
}

export default async function MonsterDetailsPage({ params }) {
    const monster = await getMonsterData(params.id);
    console.log(monster);

    return (
        <div className="p-8 flex flex-col items-center">
            <h1 className="text-3xl font-bold capitalize mb-8">{monster.name}</h1>
            <div
                className="mt-2 flex gap-20 rounded-lg backdrop-blur-sm p-6 relative overflow-hidden"
                style={{
                    backgroundImage: `url(${monster.sprites.other?.['official-artwork']?.front_default || monster.sprites.front_default})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    width: '1200px',
                    height: '800px'
                }}
            >
                <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>

                <div className="relative z-10 flex flex-col md:flex-row gap-20 items-center w-full">
                    <img
                        src={monster.sprites.other?.['official-artwork']?.front_default ||
                            monster.sprites.front_default}
                        alt={monster.name}
                        className="w-96 h-96 object-contain"
                    />
                    <div className="text-white font-medium text-xl p-6">
                        <div className="mt-6">
                            <h3 className="font-semibold text-2xl mb-2">Stats</h3>
                            <p className="text-base mb-2 font-semibold">❤️ HP: {monster.stats[0].base_stat}  </p>
                            <p className="text-base mb-2 font-semibold">⚔️ Attack: {monster.stats[1].base_stat} </p>
                            <p className="text-base mb-2 font-semibold">🛡️ Defense: {monster.stats[2].base_stat} </p>
                            <p className="text-base mb-2 font-semibold">📏 Height: {monster.height / 10}m</p>
                            <p className="text-base mb-2 font-semibold">⚖️ Weight: {monster.weight / 10}kg</p>
                            <p className="text-base mb-2 font-semibold">ID: {monster.id}</p>
                        </div>
                        <div className="mt-6">
                            <h3 className="font-semibold text-2xl mb-2">Abilties</h3>
                        <div className="flex flex-col">
                            <ul className="list-disc">
                                {monster.abilities.map((ability) => (
                                    <li
                                        key={ability.ability.name}
                                        className="text-x1 font-semibold"
                                    >{ability.ability.name}</li>
                                ))}
                            </ul>
                        </div>
                        </div>
                        <div className="mt-6">
                            <h3 className="font-semibold text-2xl mb-2">Type</h3>
                            <div className="flex gap-4 mt-2">
                                {monster.types.map((type) => (
                                    <span
                                        key={type.type.name}
                                        className="px-4 py-2 bg-gray-600 text-white rounded-lg text-xl capitalize"
                                    >
                                {type.type.name}
                            </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}