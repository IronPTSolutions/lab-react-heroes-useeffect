// 🛠️ Aquí es donde vas a trabajar.
//
// Ahora mismo este componente pinta un array vacío, así que no se ve ningún héroe.
// Sigue las iteraciones del README para que, al montarse, pida los héroes
// a la API (a través de `getHeroes` en src/services/heroes-service.js)
// y los pinte cuando la promesa se resuelva.

// 🛠️ Aquí es donde vas a trabajar.
//
// Ahora mismo este componente pinta un array vacío, así que no se ve ningún héroe.
// Sigue las iteraciones del README para que, al montarse, pida los héroes
// a la API (a través de `getHeroes` en src/services/heroes-service.js)
// y los pinte cuando la promesa se resuelva.

import HeroCard from './HeroCard';
import {getHeroes} from "../services/heroes-service.js"
import { useEffect, useState } from 'react';
import Loading from "./Loading.jsx"
import ErrorMessage from "./ErrorMessage.jsx"

function HeroesList() {
  const [heroes, setHeroes] = useState(undefined)
  const [error, setError] = useState("")

  const loadHeroes = () => {
    setError("")
    setHeroes(undefined)
    getHeroes().then((heroes) => {
      setHeroes(heroes)
    }).catch((error) => {
      setError(error)
    })
  }

  useEffect(() => {
    console.log("HeroeList montado")
    loadHeroes()
  }, [])
  
  if(error) {
    return(
      <div>
        <ErrorMessage message={error.message} />
        <button onClick={loadHeroes} className='button'>Reintentar</button>
      </div>
    )
  }

  if(heroes === undefined){
    return (
      <Loading />
    )
  }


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