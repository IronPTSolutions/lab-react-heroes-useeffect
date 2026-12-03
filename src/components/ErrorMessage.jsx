// ✅ Este componente ya está terminado. Lo usarás en la Iteración 3.

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message">
      <p>💥 {message}</p>

      <button onClick={onRetry}>Reintentar</button>
    </div>
  );
}

export default ErrorMessage;
