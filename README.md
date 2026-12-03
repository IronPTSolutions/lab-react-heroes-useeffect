![logo_ironhack_blue 7](https://user-images.githubusercontent.com/23629340/40541063-a07a0a8a-601a-11e8-91b5-2f13e4e6b441.png)

# LAB | React Iron Heroes – useEffect & Promises

<br>

## Introducción

En Ironhack hemos montado un directorio oficial de superhéroes: **Iron Heroes**. El equipo de backend ya tiene la API lista y el equipo de diseño ha dejado los componentes visuales terminados... pero la página sale **vacía**. Nadie ha conectado el frontend con la API.

Tu misión es conseguir que el componente `HeroesList`, **en cuanto se monte**, pida los héroes a la API, espere a que la **promesa** se resuelva, guarde el resultado en el **estado** y los pinte en pantalla.

En este lab vas a practicar:

- El hook **`useEffect`** para ejecutar código cuando un componente se monta.
- El **dependency array** (`[]`) y por qué es importante.
- Cómo consumir una **promesa** (con `.then()` / `.catch()` o con `async/await`).
- Cómo combinar `useEffect` + `useState` para pintar datos asíncronos.
- Cómo gestionar los estados de **carga** y **error**.

<br>

## Requisitos

- Haz Fork de este repo
- Clona este repo

<br>

## Submission

Una vez completado, ejecuta los siguientes comandos:

```bash
git add .
git commit -m "Solved lab"
git push origin main
```

Crea un Pull Request para que tus profesores puedan revisar tu trabajo.

<br>

## Getting Started

Instala las dependencias y arranca el servidor de desarrollo:

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (por defecto [http://localhost:5173](http://localhost:5173)) en el navegador. Abre también la **consola de las DevTools**: el service escribe un log cada vez que se hace una petición y te será muy útil.

<br>

## Estructura del proyecto

```
src/
├── App.jsx                     <- listo: renderiza <HeroesList />
├── main.jsx
├── index.css                   <- todos los estilos (no hace falta tocarlos)
├── data/
│   └── heroes.js               <- los datos "de la base de datos" (no los importes en tus componentes)
├── services/
│   └── heroes-service.js       <- API simulada: getHeroes() devuelve una promesa
└── components/
    ├── HeroCard.jsx            <- listo: pinta un héroe
    ├── Loading.jsx             <- listo: spinner de carga
    ├── ErrorMessage.jsx        <- listo: caja de error
    └── HeroesList.jsx          <- 🛠️ AQUÍ ES DONDE TRABAJAS
```

> 💡 Solo necesitas modificar **`src/components/HeroesList.jsx`** (y, en la Iteración 3, cambiar un flag en el service).

<br>

## Conoce la "API"

Antes de escribir código, abre `src/services/heroes-service.js` y léelo con calma. Exporta una única función:

```js
getHeroes() // => Promise<Array<Hero>>
```

- **No recibe argumentos.**
- Devuelve una **promesa**. No devuelve los héroes directamente.
- La promesa se **resuelve** pasados ~1.5 segundos con un array de objetos con esta forma:

```js
{
  id: 1,
  name: 'Spider-Man',
  realName: 'Peter Parker',
  emoji: '🕷️',
  power: 'Sentido arácnido y lanzatelarañas',
  universe: 'Marvel',
  rating: 9,
}
```

- Si se activa `SIMULATE_ERRORS`, la promesa puede **rechazarse** con un `Error`.

> ⚠️ **Importante:** en tus componentes **no importes** `src/data/heroes.js`. Imagina que esos datos están en un servidor remoto: la única forma de obtenerlos es a través del service.

<br>

---

### Iteración 0: Calentamiento – ¿qué devuelve una promesa?

Antes de meter React en la ecuación, asegúrate de que entiendes qué devuelve `getHeroes()`.

1. Importa `getHeroes` en `HeroesList.jsx`.
2. Llámala **una vez** directamente en el cuerpo del componente y haz un `console.log` de lo que devuelve.
3. Mira la consola. ¿Ves un array de héroes o ves otra cosa?

**Preguntas para reflexionar:**

- ¿Por qué no puedes hacer `const heroes = getHeroes()` y pintar el resultado?
- ¿Cuántas veces aparece el log `📡 GET /api/heroes` en la consola? ¿Por qué crees que pasa?
- ¿Qué pasaría si, cuando la promesa se resuelva, actualizases un estado desde el cuerpo del componente? (Pista: estado cambia → el componente se vuelve a renderizar → ...)

Cuando tengas claras las respuestas, **borra este código de prueba**: llamar a una API directamente en el cuerpo del componente no es buena idea. Para eso existe `useEffect`.

<br>

---

### Iteración 1: Pedir los héroes al montar el componente

Ahora sí, vamos a hacerlo bien.

#### 1.1 - Convierte `heroes` en estado

Ahora mismo `heroes` es una constante con un array vacío. Conviértelo en **estado** con `useState`.

- ¿Cuál debería ser el **valor inicial**? Piensa que el componente se va a renderizar **antes** de tener los datos y que en el JSX se hace `heroes.map(...)` y `heroes.length`.

#### 1.2 - Crea un `useEffect`

Añade un `useEffect` a `HeroesList` que se ejecute **una sola vez, cuando el componente se monta**.

- Repasa la lección: ¿qué segundo argumento le tienes que pasar a `useEffect` para conseguirlo?
- Pon un `console.log('HeroesList montado')` dentro del efecto y comprueba en la consola cuántas veces se ejecuta.

> 💡 Si el log aparece una y otra vez sin parar, revisa tu dependency array.

#### 1.3 - Llama al service y guarda el resultado

Dentro del efecto:

1. Llama a `getHeroes()`.
2. Cuando la promesa se **resuelva**, guarda los héroes en el estado usando el setter de tu `useState`.

Puedes resolverlo de dos formas. **Haz primero una y luego intenta la otra:**

- **Opción A – `.then()`**: encadena un `.then()` a la promesa y usa el valor que recibe el callback.
- **Opción B – `async/await`**: ⚠️ el callback de `useEffect` **no puede ser `async`** (React espera que devuelva nada o una función de limpieza, no una promesa). Pista: define una función `async` **dentro** del efecto y llámala justo después.

#### ✅ Resultado esperado

Al recargar la página:

- Durante ~1.5 segundos se ve el título `Héroes disponibles (0)` y ninguna tarjeta.
- Después aparecen las **8 tarjetas** de héroes y el contador pasa a `(8)`.
- En la consola aparece **una sola** petición `📡 GET /api/heroes`.

**Pregunta para reflexionar:** quita temporalmente el dependency array del `useEffect`. ¿Qué pasa en la consola? ¿Por qué? Vuelve a ponerlo antes de continuar.

<br>

---

### Iteración 2: Estado de carga

Esos 1.5 segundos de "0 héroes" no quedan bien: el usuario puede pensar que no hay ningún héroe. Vamos a mostrar un spinner mientras se cargan los datos.

#### 2.1 - Nuevo estado `loading`

Crea un nuevo estado (por ejemplo `loading`) que indique si estamos esperando la respuesta de la API.

- ¿Con qué valor debería empezar? Recuerda que **la petición se lanza nada más montarse** el componente.
- ¿En qué momento exacto tienes que cambiarlo? Piensa en **todos** los caminos que puede tomar la promesa (resuelta o rechazada). Investiga qué hace `.finally()`, o cuál es su equivalente con `try/catch`.

#### 2.2 - Renderizado condicional

Mientras `loading` sea verdadero, renderiza el componente `<Loading />` (ya está hecho en `src/components/Loading.jsx`) **en lugar de** la lista.

- Pista: puedes usar un **early return** antes del `return` principal, o un ternario dentro del JSX. Elige el que te resulte más legible.

#### ✅ Resultado esperado

- Al cargar la página se ve el spinner `Cargando héroes...`.
- Cuando llegan los datos, el spinner desaparece y se ven las 8 tarjetas.

> 💡 Si quieres ver mejor el spinner, sube temporalmente `NETWORK_DELAY` en el service.

<br>

---

### Iteración 3: Gestión de errores

Las APIs reales fallan. Vamos a simularlo.

#### 3.1 - Activa los errores

En `src/services/heroes-service.js` cambia:

```js
const SIMULATE_ERRORS = false;
```

a `true`. A partir de ahora, la petición fallará aproximadamente la mitad de las veces. Recarga varias veces y fíjate en la consola.

- ¿Qué pasa con tu app cuando la promesa se **rechaza**? ¿Se queda el spinner girando para siempre? ¿Ves un `Uncaught (in promise)` en la consola?

#### 3.2 - Captura el error

1. Crea un nuevo estado para guardar el error (por ejemplo `error`). ¿Cuál es un buen valor inicial para "no hay error"?
2. Captura el rechazo de la promesa (`.catch()` si usaste `.then()`, o `try/catch` si usaste `async/await`) y guarda el **mensaje** del error en el estado.
3. Asegúrate de que el spinner desaparece **también** cuando hay error.

#### 3.3 - Muestra el error

Si hay un error, renderiza `<ErrorMessage />` (ya está hecho en `src/components/ErrorMessage.jsx`). Échale un vistazo para ver qué **prop** espera.

#### ✅ Resultado esperado

Recargando varias veces la página, a veces verás:

- spinner → 8 tarjetas de héroes ✅
- spinner → caja roja con `💥 No se han podido cargar los héroes. Inténtalo de nuevo.` 💥

Y en ningún caso deberías ver un error `Uncaught (in promise)` en la consola.

<br>

---

### Bonus: Botón de reintentar

Cuando falla la API, obligar al usuario a recargar la página entera no es muy elegante.

Añade un botón **"Reintentar"** junto al mensaje de error que vuelva a lanzar la petición **sin recargar la página**.

Pistas:

- La lógica de "pedir los héroes" ahora mismo vive dentro del `useEffect`. ¿Cómo podrías reutilizarla desde el `onClick` del botón?
- Otra alternativa: crea un estado (por ejemplo un contador de intentos) que cambie al pulsar el botón y añádelo al **dependency array** del `useEffect`. ¿Qué ocurre entonces cada vez que ese estado cambia?
- No olvides **resetear** el error y volver a poner el `loading` al reintentar.

<br>

---

### Preguntas finales

Contesta brevemente estas preguntas en un archivo `ANSWERS.md` en la raíz del proyecto:

1. ¿Por qué hacemos la petición dentro de un `useEffect` y no directamente en el cuerpo del componente?
2. ¿Qué diferencia hay entre `useEffect(fn)`, `useEffect(fn, [])` y `useEffect(fn, [algo])`?
3. ¿Por qué el callback de `useEffect` no puede ser una función `async`?
4. En el primer render, ¿qué valor tiene `heroes`? ¿Y en el segundo? ¿Qué provoca ese segundo render?

<br>

**Happy coding!** :heart:
