export class GatesData {
  static readonly selectors = {
    gatesTable: '.gates-table',
    gateName: '.gate-name-cell',
    gateStatus: '.gate-status',
    viewDetails: '.gates-tabel .button-base',
    gateCompleteDialog: '.gate-complete-wrapper .gate-dialog-success-msg',
    addGateDialog: '.add-gate-dialog',
    switchesListItem: '.switches-list-item'
  }

  // Gates data with better organization
  static readonly Gates = {
    gateMain: 'Main Gate 2',
    gateService: 'Service Gate',
    gateEmergency: 'Emergency Gate',
    gateVisitor: 'Visitor Gate',
    gateStaff: 'Staff Gate'
  }
}
