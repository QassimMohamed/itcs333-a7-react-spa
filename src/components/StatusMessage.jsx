// Shows the loading indicator or an error message (with a retry button).
export default function StatusMessage({ loading, error, onRetry }) {
  if (loading) {
    return (
      <p role="status" data-testid="loading" className="status">
        Loading items…
      </p>
    );
  }
  if (error) {
    return (
      <div className="error-box">
        <p role="alert" className="error">Error: failed to load items ({error}).</p>
        {onRetry && (
          <button type="button" onClick={onRetry}>Try again</button>
        )}
      </div>
    );
  }
  return null;
}
