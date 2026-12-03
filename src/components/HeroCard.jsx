// ✅ Este componente ya está terminado. No necesitas tocarlo.
// Recibe un héroe por props y lo pinta.

function HeroCard({ hero }) {
  return (
    <article className={`hero-card hero-card--${hero.universe.toLowerCase()}`}>
      <div className="hero-card__emoji">{hero.emoji}</div>
      <h3 className="hero-card__name">{hero.name}</h3>
      <p className="hero-card__real-name">{hero.realName}</p>
      <p className="hero-card__power">{hero.power}</p>
      <div className="hero-card__footer">
        <span className="hero-card__universe">{hero.universe}</span>
        <span className="hero-card__rating">⭐ {hero.rating}/10</span>
      </div>
    </article>
  );
}

export default HeroCard;
