function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function Avatar({ name, color = '#0f766e', size = 44 }) {
  return (
    <div
      className="avatar"
      style={{
        backgroundColor: color,
        width: `${size}px`,
        height: `${size}px`,
        fontSize: `${Math.round(size * 0.36)}px`,
      }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  );
}

export default Avatar;
