export default function Progress({ step, total, go }: { step: number; total: number; go: (n: number) => void }) {
  return (
    <nav className="line" aria-label="Progresso">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="seg">
          {i > 0 && <i className={i <= step ? 'bar on' : 'bar'} />}
          <button className={'stn' + (i === step ? ' cur' : i < step ? ' done' : '')} disabled={i > step}
            onClick={() => go(i)} aria-label={`Estação ${i}`} aria-current={i === step}>{String(i).padStart(2, '0')}</button>
        </span>
      ))}
    </nav>
  )
}
