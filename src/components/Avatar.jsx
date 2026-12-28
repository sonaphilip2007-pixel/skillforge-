export default function Avatar({ src, name, className = '' }) {
  return <img className={`avatar ${className}`} src={src} alt={name}
    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.alt = `Placeholder: ${name}`; }} />;
}
