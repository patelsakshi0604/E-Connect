import { useState } from 'react';
import PropTypes from 'prop-types';

const GRADIENTS = [
  'from-indigo-400 to-purple-500',
  'from-emerald-400 to-teal-500',
  'from-amber-400 to-orange-500',
  'from-sky-400 to-indigo-500',
  'from-rose-400 to-pink-500',
];

function initials(text = '') {
  const words = text.replace(/^(Photo of|Profile of)\s+/i, '').trim().split(/\s+/);
  return words.slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('');
}

/**
 * <img> that never shows a broken-image icon: if the photo fails to load,
 * it renders a coloured tile with the person's / item's initials instead.
 */
export function SmartImage({ src, alt = '', className = '', ...props }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    const gradient = GRADIENTS[(alt.length || 0) % GRADIENTS.length];
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-semibold`}
      >
        <span className="text-[clamp(0.75rem,30%,2.5rem)]">{initials(alt)}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}

SmartImage.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string,
  className: PropTypes.string,
};
