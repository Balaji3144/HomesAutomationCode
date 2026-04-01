export class HelpdeskticktesData {
  static readonly helpdeskTickets = {
    // Initialize test data
    moduleName: 'Helpdesk Tickets',
    addRaiseTicketInputs: {
      residentflat: ' A-G01 ',
      category: 'Test Category',
      subcategory: 'Test',
      description: 'Automation Testing',
      assignto: 'Utkarsh Sharma (Administrator)',
      transferCategory: 'Access Card ',
      treansferStaff: 'Ashutosh (Administrator)',
      downloadSubject: 'seems switch connection is loose'
    },

    placeholders: {
      raisedcategorysubject: ' Test Category (test) '
    },
    searchTickets: {
      ticketId: '0046',
      category: 'Test Category',
      flat: 'G01',
      dummyName: 'demo'
    },
    ticketsFilter: {
      Flatdropdown: {
        flatNo: 'A-G01'
      },

      ticketPlacefolder: {
        flat1: 'A-G01',
        flat2: ' A-G02 ',
        flat3: ' D-J10 '
      },
      catDropdown: {
        catName: 'Application test'
      }
    },

    Datepicker: {
      fromDate: '10 Jul 2025',
      toDate: '31 Jul 2025',
      year: '2025',
      month: 'nov'
    },
    editTicket: {
      editeAssignTo: 'Pallavi Mohini (Administrator)'
    },

    updateStatus: {
      reason: 'Materials Required',
      comment: 'work in progress'
    },

    comments: {
      comment: 'adding comment'
    },
    viewTicketDetaisData: {
      ticketSubject1: ' Test Category ',
      ticketSubject2: ' (test) ',
      ticketDescription: 'Automation Testing',
      ticketResidentFlat: 'A-G01',
      ticketRaisedBy: 'Uday (Dev Support)',
      supervisor: ' Tester ( Helpdesk Automation ) ',
      ticketAssignedTo: 'Pallavi Mohini (Administrator)'
    }
  }
}
