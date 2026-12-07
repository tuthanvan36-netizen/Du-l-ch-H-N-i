import React from 'react';

export function LandmarkMotifSvg({
  motif,
  className = 'w-full h-full',
}: {
  motif: 'hoan-kiem' | 'van-mieu' | 'chua-mot-cot' | 'pho-co' | 'long-bien' | 'tran-quoc';
  className?: string;
}) {
  if (motif === 'pho-co') {
    return (
      <svg viewBox="0 0 400 300" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="skyPhoCo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBE9D7" />
            <stop offset="100%" stopColor="#F4D3B8" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#skyPhoCo)" />
        <circle cx="320" cy="70" r="32" fill="#F59E0B" opacity="0.35" />
        {/* Old East Gate O Quan Chuong */}
        <rect x="80" y="135" width="240" height="125" fill="#E8D8C3" stroke="#5C4033" strokeWidth="2.5" />
        <path d="M168 260 L168 192 Q200 164 232 192 L232 260 Z" fill="#4A352E" />
        <path d="M105 260 L105 210 Q125 192 145 210 L145 260 Z" fill="#6D4C41" />
        <path d="M255 260 L255 210 Q275 192 295 210 L295 260 Z" fill="#6D4C41" />
        {/* Watchtower pavilion */}
        <rect x="155" y="92" width="90" height="43" fill="#F2E4D2" stroke="#5C4033" strokeWidth="2" />
        <path d="M140 96 Q200 62 260 96 L248 106 L152 106 Z" fill="#B44632" stroke="#5C4033" strokeWidth="2" />
        <path d="M160 72 Q200 45 240 72 L232 82 L168 82 Z" fill="#C9523C" stroke="#5C4033" strokeWidth="2" />
        {/* Lanterns & tube houses */}
        <rect x="18" y="155" width="62" height="105" fill="#DFC7A7" stroke="#5C4033" strokeWidth="2" />
        <polygon points="12,155 49,128 86,155" fill="#9E3B2B" stroke="#5C4033" strokeWidth="2" />
        <rect x="320" y="148" width="64" height="112" fill="#EAD6BA" stroke="#5C4033" strokeWidth="2" />
        <polygon points="315,148 352,122 389,148" fill="#A6402E" stroke="#5C4033" strokeWidth="2" />
        {/* Warm lanterns */}
        <circle cx="150" cy="158" r="7" fill="#E11D48" />
        <circle cx="250" cy="158" r="7" fill="#E11D48" />
        <rect x="0" y="260" width="400" height="40" fill="#D5C2AA" />
      </svg>
    );
  }

  if (motif === 'long-bien') {
    return (
      <svg viewBox="0 0 400 300" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="skyLongBien" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FCD9B8" />
            <stop offset="60%" stopColor="#F9B596" />
            <stop offset="100%" stopColor="#E69A8D" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#skyLongBien)" />
        <circle cx="205" cy="120" r="46" fill="#FFF3D6" opacity="0.7" />
        {/* Red River water */}
        <rect x="0" y="205" width="400" height="95" fill="#6B98A2" />
        <path d="M0 232 Q100 224 200 234 T400 230" stroke="#9AC2CB" strokeWidth="2" fill="none" />
        <path d="M20 262 Q140 254 260 264 T390 258" stroke="#9AC2CB" strokeWidth="2" fill="none" />
        {/* Green banana island */}
        <ellipse cx="210" cy="212" rx="110" ry="16" fill="#6B8F4E" />
        {/* Bridge piers */}
        <rect x="65" y="168" width="18" height="48" fill="#7E6B62" />
        <rect x="191" y="168" width="18" height="48" fill="#7E6B62" />
        <rect x="317" y="168" width="18" height="48" fill="#7E6B62" />
        {/* Cantilever steel trusses */}
        <path
          d="M0 168 L74 112 L138 148 L200 112 L262 148 L326 112 L400 168"
          fill="none"
          stroke="#5C3A2E"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M0 168 L400 168 M35 168 L74 112 L110 168 M138 148 L168 168 L200 112 L232 168 L262 148 M290 168 L326 112 L365 168"
          fill="none"
          stroke="#6E473B"
          strokeWidth="2.5"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="skyTranQuoc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE2C8" />
          <stop offset="100%" stopColor="#F6B89E" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#skyTranQuoc)" />
      <circle cx="115" cy="115" r="38" fill="#FFF2CE" opacity="0.8" />
      {/* West Lake */}
      <rect x="0" y="202" width="400" height="98" fill="#5B9AA9" />
      <ellipse cx="220" cy="210" rx="135" ry="18" fill="#638748" />
      {/* 11-tier crimson pagoda */}
      <rect x="206" y="76" width="28" height="128" fill="#9E2A2B" stroke="#4A1C1C" strokeWidth="2" />
      {[84, 102, 120, 138, 156, 174].map((y, idx) => (
        <polygon
          key={y}
          points={`${194 - idx * 2},${y} 220,${y - 10} ${246 + idx * 2},${y}`}
          fill="#B83B2E"
          stroke="#4A1C1C"
          strokeWidth="1.5"
        />
      ))}
      <line x1="220" y1="54" x2="220" y2="76" stroke="#D97706" strokeWidth="2.5" />
      <circle cx="220" cy="54" r="4" fill="#F59E0B" />
      {/* Willow foliage */}
      <circle cx="145" cy="175" r="24" fill="#4D7C42" />
      <circle cx="288" cy="178" r="22" fill="#4D7C42" />
      {/* Reflection */}
      <rect x="211" y="222" width="18" height="58" fill="#9E2A2B" opacity="0.28" />
    </svg>
  );
}

export function CuisinePlateSvg({
  motif,
  className = 'w-24 h-24',
}: {
  motif: 'pho' | 'bun-cha' | 'ca-phe-trung' | 'cha-ca' | 'banh-cuon' | 'com-vong';
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Outer illustrated porcelain plate */}
      <circle cx="60" cy="60" r="54" fill="#FFFDF9" stroke="#D7C8B6" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="46" fill="#F6EFE6" stroke="#E5D7C6" strokeWidth="1.5" />

      {motif === 'pho' && (
        <>
          <circle cx="60" cy="60" r="39" fill="#E8BA7A" />
          <path d="M35 55 Q60 40 85 55 Q60 75 35 55" fill="#FFF8EB" />
          <path d="M32 63 Q58 80 86 60" stroke="#FFF8EB" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="48" cy="52" rx="10" ry="6" fill="#A45A49" />
          <ellipse cx="68" cy="56" rx="10" ry="6" fill="#92493A" />
          <circle cx="58" cy="68" r="4" fill="#4E8B45" />
          <circle cx="72" cy="46" r="3.5" fill="#DC2626" />
          <line x1="72" y1="30" x2="98" y2="86" stroke="#6D4C41" strokeWidth="3" strokeLinecap="round" />
          <line x1="79" y1="28" x2="104" y2="84" stroke="#6D4C41" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {motif === 'bun-cha' && (
        <>
          <circle cx="46" cy="52" r="16" fill="#FFFDF9" />
          <path d="M36 52 Q46 44 56 52" stroke="#E6DDD0" strokeWidth="2.5" fill="none" />
          <circle cx="74" cy="48" r="15" fill="#DF9A57" stroke="#A65E2E" strokeWidth="1.5" />
          <circle cx="70" cy="46" r="5" fill="#7D3C24" />
          <circle cx="79" cy="51" r="5" fill="#8C4327" />
          <circle cx="48" cy="76" r="8" fill="#5D9249" />
          <circle cx="58" cy="78" r="7" fill="#73A85A" />
          <rect x="68" y="68" width="22" height="9" rx="4" transform="rotate(-18 68 68)" fill="#D98A3C" />
        </>
      )}

      {motif === 'ca-phe-trung' && (
        <>
          <circle cx="60" cy="60" r="32" fill="#E8DCCB" />
          <circle cx="60" cy="58" r="24" fill="#4A2C20" />
          <circle cx="60" cy="58" r="21" fill="#F8E2A6" />
          <ellipse cx="55" cy="53" rx="8" ry="4" fill="#FFFDF5" opacity="0.8" />
          <circle cx="62" cy="60" r="1.5" fill="#5B3728" />
          <circle cx="67" cy="56" r="1.3" fill="#5B3728" />
          <circle cx="54" cy="63" r="1.4" fill="#5B3728" />
          <path d="M84 52 Q95 52 95 60 Q95 68 84 68" fill="none" stroke="#8C6D5A" strokeWidth="3.5" />
        </>
      )}

      {motif === 'cha-ca' && (
        <>
          <circle cx="60" cy="60" r="36" fill="#3D3532" />
          <circle cx="60" cy="60" r="31" fill="#E5A93B" />
          <rect x="44" y="46" width="14" height="10" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
          <rect x="63" y="54" width="14" height="10" rx="3" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />
          <path d="M40 66 Q58 52 78 68" stroke="#3F7D3A" strokeWidth="3.5" fill="none" />
          <path d="M46 42 Q64 56 76 42" stroke="#4D8F44" strokeWidth="3" fill="none" />
          <circle cx="56" cy="72" r="3" fill="#D9B99B" />
        </>
      )}

      {motif === 'banh-cuon' && (
        <>
          <rect x="34" y="42" width="52" height="12" rx="6" fill="#FFFDF8" stroke="#D9CFC1" strokeWidth="1.5" />
          <rect x="36" y="56" width="48" height="12" rx="6" fill="#FFFDF8" stroke="#D9CFC1" strokeWidth="1.5" />
          <rect x="38" y="70" width="44" height="11" rx="5.5" fill="#FFFDF8" stroke="#D9CFC1" strokeWidth="1.5" />
          <circle cx="56" cy="48" r="2.2" fill="#B45309" />
          <circle cx="64" cy="62" r="2.2" fill="#B45309" />
          <circle cx="50" cy="60" r="2.2" fill="#B45309" />
          <circle cx="78" cy="46" r="8" fill="#E59866" stroke="#A04000" strokeWidth="1.2" />
        </>
      )}

      {motif === 'com-vong' && (
        <>
          <path d="M32 62 Q60 32 88 62 Q60 92 32 62" fill="#5D8C49" stroke="#3E6330" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="18" fill="#A3C962" />
          <circle cx="55" cy="56" r="2.5" fill="#7CB342" />
          <circle cx="65" cy="58" r="2.5" fill="#7CB342" />
          <circle cx="60" cy="66" r="2.5" fill="#7CB342" />
          <path d="M40 80 L80 40" stroke="#D97706" strokeWidth="2" strokeDasharray="3 3" />
        </>
      )}
    </svg>
  );
}
