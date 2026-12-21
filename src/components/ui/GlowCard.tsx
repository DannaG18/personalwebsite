import React from 'react';

/** Tarjeta de vidrio con un brillo que sigue al mouse */
export const GlowCard: React.FC<React.HTMLAttributes<HTMLDivElement> & { as?: 'div' | 'li' | 'article' }> = ({
  as: Tag = 'div',
  className = '',
  children,
  ...rest
}) => {
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--gy', `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      onMouseMove={onMove}
      className={`group/glow glass relative overflow-hidden rounded-4xl ${className}`}
      {...(rest as React.HTMLAttributes<HTMLElement>)}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/glow:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--gx, 50%) var(--gy, 50%), rgba(74,116,255,0.18), transparent 60%)' }}
        aria-hidden="true"
      />
      <div className="relative h-full">{children}</div>
    </Tag>
  );
};
