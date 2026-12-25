export default function Em({ children, className = '' }) {
  return (
    <em className={`font-serif font-normal italic tracking-[-0.01em] text-gold ${className}`}>
      {children}
    </em>
  );
}
