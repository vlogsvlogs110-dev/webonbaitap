import React, { useState } from 'react';
import { isImageAvatar } from '../utils/avatarHelper.js';

export default function UserAvatar({ 
  avatar = '🦁', 
  size = 'md', 
  className = '', 
  alt = 'Avatar',
  fallback = '🦁'
}) {
  const [imageError, setImageError] = useState(false);
  const isImg = isImageAvatar(avatar) && !imageError;

  const sizeMap = {
    xs: { box: 'w-4 h-4 min-w-4', text: 'text-[10px]' },
    sm: { box: 'w-6 h-6 min-w-6', text: 'text-xs' },
    md: { box: 'w-8 h-8 min-w-8', text: 'text-sm' },
    lg: { box: 'w-10 h-10 min-w-10', text: 'text-lg' },
    xl: { box: 'w-12 h-12 min-w-12', text: 'text-xl' },
    '2xl': { box: 'w-16 h-16 min-w-16', text: 'text-3xl' },
    '3xl': { box: 'w-20 h-20 min-w-20', text: 'text-4xl' },
  };

  const selectedSize = sizeMap[size] || sizeMap.md;

  if (isImg) {
    return (
      <img
        src={avatar}
        alt={alt}
        onError={() => setImageError(true)}
        className={`${selectedSize.box} rounded-full object-cover shrink-0 border border-slate-200/80 dark:border-slate-700/80 shadow-xs select-none ${className}`}
      />
    );
  }

  return (
    <span 
      className={`${selectedSize.box} ${selectedSize.text} inline-flex items-center justify-center shrink-0 leading-none select-none ${className}`}
      role="img"
      aria-label={alt}
    >
      {avatar || fallback}
    </span>
  );
}
