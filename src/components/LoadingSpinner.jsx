export default function LoadingSpinner({ message = 'Loading products...' }) {
  return (
    <div className="loading-spinner" role="status">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}
