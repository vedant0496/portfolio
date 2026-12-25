export default function Label({ n, children, className = '' }) {
  return (
    <p className={`label text-muted ${className}`}>
      <span className="text-gold">{n}</span>
      <span aria-hidden="true"> — </span>
      {children}
    </p>
  );
}
