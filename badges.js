export const LEVELS = [
  { level: 1, category: 'clients-marche', title: 'Connaître son marché', badge: { id: 'amethyste', label: 'Améthyste', emoji: '🟣' } },
  { level: 2, category: 'construire-offre', title: 'Construire son offre', badge: { id: 'saphir', label: 'Saphir', emoji: '🔵' } },
  { level: 3, category: 'strategie-croissance', title: 'Stratégie & croissance', badge: { id: 'emeraude', label: 'Émeraude', emoji: '🟢' } },
  { level: 4, category: 'finances-resilience', title: 'Finances & résilience', badge: { id: 'topaze', label: 'Topaze', emoji: '🟠' } },
  { level: 5, category: 'grand-live-final', title: 'Grand Live Final', badge: { id: 'or', label: 'Or', emoji: '🟡' } },
];

export function getLevelInfo(level) {
  return LEVELS.find((l) => l.level === level) || null;
}

export function getBadgeById(id) {
  if (!id) return null;
  const found = LEVELS.find((l) => l.badge.id === id);
  return found ? found.badge : null;
}
