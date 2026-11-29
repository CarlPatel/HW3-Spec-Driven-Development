// CR-4: presentation-only labels for Open repairs rows.
// Repair status and handover state are derived elsewhere (app.js status(), domain.js handover());
// this helper only decides the text shown, so domain rules and strings stay unchanged.
const VARIANTS = {'Locked out': 'locked', 'Open': 'open', 'Awaiting closeout': 'closeout'};

export function rowLabels(status, handover) {
  return {
    status: {text: status, variant: VARIANTS[status] || 'open'},
    handover: {
      text: handover.overdue ? `Handover overdue · ${handover.label}` : `Handover: ${handover.label}`,
      overdue: Boolean(handover.overdue)
    }
  };
}
