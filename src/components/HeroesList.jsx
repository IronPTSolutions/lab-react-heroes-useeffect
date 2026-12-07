// 🛠️ Aquí es donde vas a trabajar.
//
// Ahora mismo este componente pinta un array vacío, así que no se ve ningún héroe.
// Sigue las iteraciones del README para que, al montarse, pida los héroes
// a la API (a través de `getHeroes` en src/services/heroes-service.js)
// y los pinte cuando la promesa se resuelva.

import HeroCard from './HeroCard';
import { getHeroes } from "../services/heroes-service";
import { useState, useEffect } from "react";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

function HeroesList() {

  const [heroes, setHeroes] = useState([])

  const [isLoading, setIsLoading] = useState(true)

  const [error, setError] = useState(false)

  const fetchHeroes = ()=>{

      setIsLoading(true)

      setError(null)

      getHeroes().then((data)=>{
        setHeroes(data)
      }).catch((err)=>{ console.log(err);
        setError(err.message)
      }).finally(
        ()=>{setIsLoading(false)}
      )
  }


  useEffect(
    ()=> {
      console.log('Heroes-List montado')

      fetchHeroes()
    }
    ,[])

    if(isLoading){
      return(
        <Loading/>
      )
    }

    if(error){
      return (
        <>
          <ErrorMessage message = {error}/>
          <button className="retry-button" onClick = {()=>{fetchHeroes()}}>Reintentar</button>
        </>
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
