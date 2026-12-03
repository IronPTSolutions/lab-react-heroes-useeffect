// 🛠️ Aquí es donde vas a trabajar.
//
// Ahora mismo este componente pinta un array vacío, así que no se ve ningún héroe.
// Sigue las iteraciones del README para que, al montarse, pida los héroes
// a la API (a través de `getHeroes` en src/services/heroes-service.js)
// y los pinte cuando la promesa se resuelva.

import { useState, useEffect } from 'react'
import { getHeroes } from '../services/heroes-service'
import HeroCard from './HeroCard'
import Loading from './Loading'
import ErrorMessage from './ErrorMessage'

function HeroesList() {
  const [heroes, setHeroes] = useState(undefined)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadHeroes = () => {
    setLoading(true)
    setError(null)
    getHeroes()
      .then((data) => {
        setHeroes(data)
      })
      .catch((error) => {
        setError(error.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }

  useEffect(() => {
    loadHeroes()
  }, [])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadHeroes} />
  }

  return (
    <section>
       <h2 className="heroes-list__title">Héroes disponibles: {heroes.length}</h2>
       <div className="heroes-list">
         {heroes.map((hero) => (
           <HeroCard key={hero.id} hero={hero} />
         ))}
       </div>
    </section>
  );
}

export default HeroesList;
