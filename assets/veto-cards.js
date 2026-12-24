export function arrangeCards(board, order, format) {
  // mapBoard starts in pool order. Stable sorting preserves unplayed maps.
  const cards = [...board].sort((a, b) => (order.get(a.map) ?? 100) - (order.get(b.map) ?? 100));
  const picks = cards.filter(card => card.status === 'pick');
  const rest = cards.filter(card => card.status !== 'pick');
  rest.splice({ BO2: 3, BO3: 2, BO5: 1 }[format] ?? 0, 0, ...picks);
  return rest;
}

export function adminReport(raw, stage, format) {
  if (!raw) return '';
  const english = (stage || '').replace(/\s+/g, ' ').trim()
    .replace(/^Группа /i, 'Group ').replace(/^Четвертьфинал/i, 'Quarterfinal')
    .replace(/^Полуфинал/i, 'Semifinal').replace(/^Матч за 3 место/i, 'Third Place Match')
    .replace(/^Гранд[- ]финал/i, 'Grand Final').replace(/^Финал/i, 'Final')
    .replace(/^Плей-офф/i, 'Playoffs').replace(/^Групповой этап/i, 'Group Stage');
  // vetoText already includes the matchup on its first line.
  return ['Map Veto', english, raw.replace('\n', ' · ' + format + '\n')].filter(Boolean).join('\n');
}
