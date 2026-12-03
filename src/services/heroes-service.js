// ⚠️ No necesitas modificar este archivo salvo para cambiar SIMULATE_ERRORS
// en la Iteración 3.
//
// Este "service" simula una llamada a una API REST de superhéroes.
// En una app real aquí haríamos un fetch(...) o usaríamos axios, pero
// para centrarnos en useEffect + promesas devolvemos una promesa
// que se resuelve (o se rechaza) pasado un tiempo.

import heroes from '../data/heroes';

// Tiempo (en ms) que tarda la "API" en responder.
const NETWORK_DELAY = 1500;

// Cámbialo a `true` en la Iteración 3 para que la API falle de vez en cuando.
const SIMULATE_ERRORS = false;

// Probabilidad de fallo cuando SIMULATE_ERRORS está activado (0.5 = 50%).
const ERROR_RATE = 0.5;

/**
 * Obtiene el listado de superhéroes.
 *
 * @returns {Promise<Array>} Una promesa que se resuelve con un array de héroes.
 */
export function getHeroes() {
  console.log('📡 [heroes-service] GET /api/heroes ...');

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SIMULATE_ERRORS && Math.random() < ERROR_RATE) {
        console.log('💥 [heroes-service] 500 Internal Server Error');
        reject(new Error('No se han podido cargar los héroes. Inténtalo de nuevo.'));
        return;
      }

      console.log('✅ [heroes-service] 200 OK');
      // Devolvemos una copia para que nadie mute los datos originales.
      resolve(heroes.map((hero) => ({ ...hero })));
    }, NETWORK_DELAY);
  });
}
