// Senkrechte Skala wie ein Tacho: ein Strich pro Minute, die Marke steht bei der Restzeit
export function Ruler({ totalMin, leftMin }: { totalMin: number; leftMin: number }) {
  const scaleMax = Math.max(5, Math.ceil(totalMin / 5) * 5);
  const step = scaleMax <= 30 ? 1 : scaleMax <= 60 ? 2 : 5;
  const labelEvery = scaleMax <= 30 ? 5 : scaleMax <= 60 ? 10 : 30;
  const height = 156;
  const pad = 9;
  const y = (minute: number) => pad + (1 - minute / scaleMax) * (height - pad * 2);
  const warnBelow = Math.min(2, scaleMax);

  const ticks: number[] = [];
  for (let minute = 0; minute <= scaleMax; minute += step) ticks.push(minute);

  return (
    <svg className="ruler" viewBox={`0 0 54 ${height}`} width="54" height={height} aria-hidden="true">
      <line className="ruler__spine" x1="0.5" x2="0.5" y1={pad} y2={height - pad} />
      {ticks.map((minute) => {
        const major = minute % labelEvery === 0;
        const state = minute > leftMin ? 'off' : minute < warnBelow ? 'warn' : 'on';
        return (
          <g key={minute}>
            <line className={`ruler__tick is-${state}`} x1="1" x2={major ? 13 : 7} y1={y(minute)} y2={y(minute)} />
            {major && (
              <text className="ruler__num" x="22" y={y(minute)}>
                {minute}
              </text>
            )}
          </g>
        );
      })}
      <g className="ruler__marker" transform={`translate(0 ${y(Math.min(leftMin, scaleMax))})`}>
        <line x1="1" x2="17" y1="0" y2="0" />
        <rect x="18" y="-10" width="32" height="20" rx="6" />
        <text x="34" y="0">
          {Math.ceil(leftMin)}
        </text>
      </g>
    </svg>
  );
}
