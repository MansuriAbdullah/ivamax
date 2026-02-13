import React from 'react';

export default function Logo({ color = '#fff', accent = '#FFD700', size = '40' }) {
    const gradientId = React.useId();
    return (
        <div className="logo-container flex-center" style={{ gap: '12px' }}>
            <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 4L4 32H36L20 4Z" stroke={accent} strokeWidth="3" fill="none" />
                <path d="M20 14L10 32H30L20 14Z" fill={`url(#${gradientId})`} />
                <defs>
                    <linearGradient id={gradientId} x1="20" y1="14" x2="20" y2="32" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#333333" />
                        <stop offset="1" stopColor="#000000" />
                    </linearGradient>
                </defs>
            </svg>
            <span style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '24px',
                fontWeight: '800',
                color: color,
                letterSpacing: '1px'
            }}>
                IVAMAX
            </span>
        </div>
    );
}
