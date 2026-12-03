// 🛠️ Aquí es donde vas a trabajar.
//
// Ahora mismo este componente pinta un array vacío, así que no se ve ningún héroe.
// Sigue las iteraciones del README para que, al montarse, pida los héroes
// a la API (a través de `getHeroes` en src/services/heroes-service.js)
// y los pinte cuando la promesa se resuelva.

import HeroCard from './HeroCard';
import { getHeroes } from "../services/heroes-service.js"
import { useState } from 'react';
import { useEffect } from 'react';
import Loading from './Loading.jsx';
import ErrorMessage from './ErrorMessage.jsx';

function HeroesList() {
  const [heroes, setHeroes] = useState([]);
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  
  useEffect(() => {
    getHeroes()
    .then((heroes) => {
      setLoading(false)
      setHeroes(heroes)
    }).catch((error) => {
        setLoading(false)
        setError(error)
      })
  }, [])

  if (loading === true) {
    return <Loading />
  }

  if (loading === false && error !== "") {
    return <>
    <ErrorMessage message={error.toString()} />
    <button style={{width: 100, padding: 10,}} onClick={() => window.location.reload()}> 🔄 </button>

    </>
  }

  return (
    <section>
      <h2 className="heroes-list__title"> Héroes disponibles ({heroes.length})</h2>
      <div className="heroes-list">
        {heroes.map((hero) => (
          <HeroCard key={hero.id} hero={hero} />
        ))}
      </div>
    </section>
  );
}

export default HeroesList;
