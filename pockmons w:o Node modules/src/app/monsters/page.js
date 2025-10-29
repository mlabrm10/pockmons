async function getMonsters() {
    const numOfPms = 1000;
    const monsters = [];

    for (let i = 1; i <= numOfPms; i++) {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
        if (res.ok) {
            monsters.push(await res.json());
        }
    }

    return monsters;
}

export default async function MonstersPage() {
    const monsters = await getMonsters();

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
            {monsters.map((monster) => (
                <a
                    key={monster.id}
                    href={`/monster-details/${monster.id}`}
                    className="bg-[#333333] rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                    <div className="p-4 flex flex-col items-center">
                        <img
                            src={monster.sprites.other?.['official-artwork']?.front_default ||
                                monster.sprites.front_default}
                            alt={monster.name}
                            className="w-24 h-24 object-contain"
                            loading="lazy"
                        />
                        <h3 className="mt-2 text-lg font-semibold capitalize text-white p-5">{monster.name}</h3>
                        <p className="text-white">ID #: {monster.id.toString().padStart(3, '0')}</p>
                    </div>
                </a>
            ))}
        </div>
    );
}