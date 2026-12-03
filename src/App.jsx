import HeroesList from './components/HeroesList';

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1>🦸 Iron Heroes</h1>
        <p>El directorio oficial de superhéroes de Ironhack</p>
      </header>
      <main className="app__main">
        <HeroesList />
      </main>
    </div>
  );
}

export default App;
