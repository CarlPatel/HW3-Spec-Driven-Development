# V2 UI/domain contract

activeFor(s,machine): only event without first good part. openRecords(s,machine): all
unclosed events; openFor prioritizes active then newest pending closeout.
isolationMissing(s,e,phase): enumerates missing applicable sources, historical lock
identity/time/verification and chronology; release also needs all removals.
setSourceApplicable: supervisor-only, nonempty exclusion reason, no lock history.
handover: closed records excluded; otherwise dated obligation independent of notes.
verificationEvidence: full operating-shift scan; unknown reason holds classification.
UI: machine list, independent Pending closeout records, active-stop selector, source
applicability form, historical lock evidence, phase-specific missing messages,
verification evidence and retained stamps. Validation errors remain readable.

A4-CR-4 (REQ-10, FR-010/011/017/028): repairStatus(e) → Running | Open | Locked out |
Awaiting closeout | Handled, shared by the list and machine view. handover(s,e).label uses
"Handover overdue" when overdue (the overdue flag is unchanged). Each Open repairs / All machines
row is one select button containing .row-status.is-<status> and .row-handover.is-<state|overdue>
text labels, with visually hidden "Repair status:" / "Handover:" prefixes. The labels paint opaque
fills from :root --label-* tokens at 16 px. Pending closeout overdue text: "Closeout · Handover overdue".
