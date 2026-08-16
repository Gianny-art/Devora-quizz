export const LEVELS = [
  { level: 1, category: 'decouverte', title: 'Découverte de DEVora', badge: { id: 'amethyste', label: 'Améthyste', emoji: '🟣' } },
  { level: 2, category: 'business-scanner', title: 'Business Scanner', badge: { id: 'saphir', label: 'Saphir', emoji: '🔵' } },
  { level: 3, category: 'ia', title: 'Intelligence Artificielle', badge: { id: 'emeraude', label: 'Émeraude', emoji: '🟢' } },
  { level: 4, category: 'differenciation', title: 'Différenciation', badge: { id: 'topaze', label: 'Topaze', emoji: '🟠' } },
  { level: 5, category: 'concours', title: "Concours & Maison de l'Étudiant", badge: { id: 'or', label: 'Or', emoji: '🟡' } },
];

export function getLevelInfo(level) {
  return LEVELS.find((l) => l.level === level) || null;
}

export function getBadgeById(id) {
  if (!id) return null;
  const found = LEVELS.find((l) => l.badge.id === id);
  return found ? found.badge : null;
}
