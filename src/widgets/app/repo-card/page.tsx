'use client';

import { useTheme, useWidgetSDK } from '@nitrostack/widgets';

interface RepoData {
  full_name: string;
  description: string;
  stars: number;
  forks: number;
  open_issues: number;
  language: string;
  owner_avatar: string | null;
  url: string;
  updated_at: string;
}

const fmt = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1)}k`.replace('.0k', 'k') : `${n}`;

const langColor = (lang: string) => {
  const map: Record<string, string> = {
    TypeScript: '#3178c6',
    JavaScript: '#f1e05a',
    Python: '#3572A5',
    Go: '#00ADD8',
    Rust: '#dea584',
    Java: '#b07219',
    Ruby: '#701516',
    'C++': '#f34b7d',
  };
  return map[lang] || '#8b949e';
};

export default function RepoCard() {
  const theme = useTheme();
  const { getToolOutput } = useWidgetSDK();
  const data = getToolOutput<RepoData>();

  const isDark = theme === 'dark';
  const bg = isDark ? '#0d1117' : '#ffffff';
  const border = isDark ? '#30363d' : '#d0d7de';
  const text = isDark ? '#e6edf3' : '#1f2328';
  const muted = isDark ? '#8b949e' : '#59636e';

  if (!data) {
    return <div style={{ padding: 24, color: muted, fontFamily: 'system-ui' }}>Loading…</div>;
  }

  const Stat = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <span style={{ fontSize: 18, fontWeight: 700, color: text }}>
        {icon} {value}
      </span>
      <span style={{ fontSize: 12, color: muted }}>{label}</span>
    </div>
  );

  return (
    <div
      style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        maxWidth: 440,
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: 14,
        padding: 20,
        color: text,
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        {data.owner_avatar && (
          <img
            src={data.owner_avatar}
            alt=""
            width={40}
            height={40}
            style={{ borderRadius: 8, border: `1px solid ${border}` }}
          />
        )}
        <a
          href={data.url}
          target="_blank"
          rel="noreferrer"
          style={{ fontSize: 17, fontWeight: 700, color: '#2f81f7', textDecoration: 'none' }}
        >
          {data.full_name}
        </a>
      </div>

      <p style={{ fontSize: 14, lineHeight: 1.5, color: muted, margin: '0 0 18px 0' }}>
        {data.description}
      </p>

      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-end' }}>
        <Stat icon="★" label="Stars" value={fmt(data.stars)} />
        <Stat icon="⑂" label="Forks" value={fmt(data.forks)} />
        <Stat icon="⊙" label="Open issues" value={fmt(data.open_issues)} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto' }}>
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: langColor(data.language),
              display: 'inline-block',
            }}
          />
          <span style={{ fontSize: 13, color: text }}>{data.language}</span>
        </div>
      </div>

      <div
        style={{
          marginTop: 16,
          paddingTop: 12,
          borderTop: `1px solid ${border}`,
          fontSize: 11,
          color: muted,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>⚡ Rendered by NitroStack</span>
        <span>updated {new Date(data.updated_at).toLocaleDateString()}</span>
      </div>
    </div>
  );
}
