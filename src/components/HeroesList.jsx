// 🛠️ Aquí es donde vas a trabajar.
//
// Ahora mismo este componente pinta un array vacío, así que no se ve ningún héroe.
// Sigue las iteraciones del README para que, al montarse, pida los héroes
// a la API (a través de `getHeroes` en src/services/heroes-service.js)
// y los pinte cuando la promesa se resuelva.

import HeroCard from './HeroCard';

function HeroesList() {
  const heroes = [];

  return (
    <section>
      <h2 className="heroes-list__title">Héroes disponibles ({heroes.length})</h2>
      <div className="heroes-list">
        {heroes.map((hero) => (
          <HeroCard key={hero.id} hero={hero} />
        ))}
      </div>
    </section>
  );
}

export default HeroesList;
