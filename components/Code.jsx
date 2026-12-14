import { codeHtml } from '@/app/lib/highlight';

export default function Code({ code, tabs = ['Hero.jsx'], active = 0, className = '' }) {
  return (
    <div className={className}>
      <div className="win-tabs">
        {tabs.map((tab, i) => (
          <span key={tab} className={`win-tab${i === active ? ' active' : ''}`}>{tab}</span>
        ))}
      </div>
      <pre className="code" dangerouslySetInnerHTML={{ __html: codeHtml(code) }} />
    </div>
  );
}
