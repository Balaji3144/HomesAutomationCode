import test, { Page } from '@playwright/test'
import {
  LOGIN_DATA,
  MODULES,
  PROJECTS,
  TOASTS,
  VALIDATIONS_ERROR_MESSAGES
} from '@constants'
import { HelpdeskticktesData } from '@ui/helpdesk-tickets/helpdesk-tickets.data'
import { HelpdeskticketsPage } from '@ui/helpdesk-tickets/helpdesk-tickets.page'

let previousTicketCount: string
let newTicketCount: string

test.describe('Helpdesk Tickets', () => {
  let page: Page
  let helpdeskTickets: HelpdeskticketsPage

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()
    helpdeskTickets = new HelpdeskticketsPage(page, context)
    await helpdeskTickets.login(
      page,
      PROJECTS.SPRINGS,
      LOGIN_DATA.STAFF_UPDATE_NUMBER
    )
  })

  test('[HELPDESK-TICKETS-001] Go to Helpdesk Setup from navbar', async () => {
    await helpdeskTickets.clicknavbarItem(page, MODULES.HELPDESK_TICKETS)
    previousTicketCount = await helpdeskTickets.getHeaderCount()
  })
  test('[HELPDESK-TICKETS-002] Click on Raise Ticket', async () => {
    await helpdeskTickets.clickRaiseTicketButton()
    await helpdeskTickets.assertDialogTitle('Raise Ticket')
    await helpdeskTickets.selectResidentFlat(
      HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs.residentflat
    )
    await helpdeskTickets.selectcategoryAndSubcategory(
      HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs.category,
      HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs.subcategory
    )
    await helpdeskTickets.enterDiscription(
      HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs.description
    )
    await helpdeskTickets.clickOnNextButton()
    await helpdeskTickets.addAttachment('Aadhaar-Card.pdf')
    await helpdeskTickets.selectassignto(
      HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs.assignto
    )
  })

  test('[HELPDESK-TICKETS-003] validate created ticket', async () => {
    await helpdeskTickets.verifyRaisedTicketDialog()
    await helpdeskTickets.verifyCreatedTicketCategoryAndSubcategory(
      HelpdeskticktesData.helpdeskTickets.placeholders.raisedcategorysubject
    )
  })

  test('[HELPDESK-TICKETS-004] Total number of tickets in the project', async () => {
    const ticketCountNumber = parseInt(previousTicketCount) + 1
    newTicketCount = await helpdeskTickets.getHeaderCount()
    await helpdeskTickets.verfiyTicketsCount(newTicketCount, ticketCountNumber)
  })

  test.describe('Search Tickets Using Searchbar and Validation', () => {
    test('[HELPDESK-TICKETS-005] Search by tickets and check the count', async () => {
      await helpdeskTickets.searchFilter(
        HelpdeskticktesData.helpdeskTickets.searchTickets.ticketId
      )
      await helpdeskTickets.verifySearchCount(1, newTicketCount)
    })

    test('[HELPDESK-TICKETS-006] Search by category and check the count', async () => {
      await helpdeskTickets.searchFilter(
        HelpdeskticktesData.helpdeskTickets.searchTickets.category
      )
      await helpdeskTickets.verifySearchCount(1, newTicketCount)
    })

    test('[HELPDESK-TICKETS-007] Search by flat and check the count', async () => {
      await helpdeskTickets.searchFilter(
        HelpdeskticktesData.helpdeskTickets.searchTickets.flat
      )
      await helpdeskTickets.verifySearchCount(3, newTicketCount)
    })

    test('[HELPDESK-TICKETS-008] Search by dummyname and check the count', async () => {
      await helpdeskTickets.searchFilter(
        HelpdeskticktesData.helpdeskTickets.searchTickets.dummyName
      )
      await helpdeskTickets.verifySearchCount(0, newTicketCount)
      await helpdeskTickets.clickCloseIcon()
    })
  })

  test.describe('Search with Filters and Validation', () => {
    test('[HELPDESK-TICKETS-009] Search with flats filter and check the count', async () => {
      await helpdeskTickets.filterforflats(
        [HelpdeskticktesData.helpdeskTickets.ticketsFilter.Flatdropdown.flatNo],
        newTicketCount
      )
      await helpdeskTickets.resetfilter()
    })

    test('[HELPDESK-TICKETS-010] Search by category and check the count', async () => {
      await helpdeskTickets.filterforcategory(
        HelpdeskticktesData.helpdeskTickets.ticketsFilter.catDropdown.catName,
        newTicketCount
      )
    })

    test('[HELPDESK-TICKETS-011] Apply checkbox filter', async () => {
      await helpdeskTickets.filterforstatus()
      await helpdeskTickets.resetfilter()
    })
    test('[HELPDESK-TICKETS-012] Applying Multiple filter', async () => {
      await helpdeskTickets.applyingmultiplefilters(
        [HelpdeskticktesData.helpdeskTickets.ticketsFilter.Flatdropdown.flatNo],
        HelpdeskticktesData.helpdeskTickets.ticketsFilter.catDropdown.catName
      )
      await helpdeskTickets.applyingoverallreset()
    })
  })

  test('[HELPDESK-TICKETS-013] Apply quick filter for oprn status', async () => {
    await helpdeskTickets.filterByOpenStatus(newTicketCount)
  })

  test.describe('Calendar Filter', () => {
    test('[HELPDESK-TICKETS-014] Quick Select Date filter', async () => {
      await helpdeskTickets.openCalendarFilter()
      await helpdeskTickets.selectDateUsingQuickSelect(
        HelpdeskticktesData.helpdeskTickets.Datepicker.fromDate,
        HelpdeskticktesData.helpdeskTickets.Datepicker.toDate
      )
      await helpdeskTickets.openCalendarFilter()
      await helpdeskTickets.selectDateUsingSepcificRange(
        HelpdeskticktesData.helpdeskTickets.Datepicker.fromDate,
        HelpdeskticktesData.helpdeskTickets.Datepicker.toDate
      )
      await helpdeskTickets.openCalendarFilter()
      await helpdeskTickets.selectDateUsingMonthYear(
        HelpdeskticktesData.helpdeskTickets.Datepicker.year,
        HelpdeskticktesData.helpdeskTickets.Datepicker.month
      )
    })
  })

  test.describe('Transfer Tickets', () => {
    test('[HELPDESK-TICKETS-015] click on tansfer button', async () => {
      await helpdeskTickets.clickOnTransferButton()
      await helpdeskTickets.clickOnTransferCheckbox()
      await helpdeskTickets.transfercategoryAndstaff(
        HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs
          .transferCategory,
        HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs.treansferStaff
      )
    })
  })

  test.describe('Downloads and Validation', () => {
    test('[HELPDESK-TICKETS-016] Verify Default Selection', async () => {
      await helpdeskTickets.Opendownload()
      // await issuesPage.verifyListAndDefaultSelection()
    })

    test('[HELPDESK-TICKETS-017] Verify File type and download', async () => {
      const filename = await helpdeskTickets.getFileName()
      await helpdeskTickets.downloadPrintableFile(filename)
    })
  })

  test.describe('Downloads and Validation', () => {
    test('[HELPDESK-TICKETS-018] Verify Default Selection', async () => {
      await helpdeskTickets.Opendownloadtab()
      await helpdeskTickets.verifyListAndDefaultSelection()
    })

    test('[HELPDESK-TICKETS-019] Verify File type and download', async () => {
      const filename = await helpdeskTickets.getFileName()
      await helpdeskTickets.downloadTableDataFile(filename)
    })
  })

  test('[HELPDESK-TICKETS-020] download particular ticket from table', async () => {
    await helpdeskTickets.clickDownloadFromTable()
    await helpdeskTickets.waitForContentLoad(page)
    await helpdeskTickets.assertToastMsg(TOASTS.DOWNLOAD_STARTED)
  })

  test.describe('View And Edit Details', () => {
    test('[HELPDESK-TICKETS-021] view details', async () => {
      await helpdeskTickets.clickOnViewDetails()
    })

    test('[HELPDESK-TICKETS-022] Click On Edit ticket and Click On Cancel', async () => {
      await helpdeskTickets.clickOnEditTicket()
      await helpdeskTickets.clickOnCancel()
    })

    test('[HELPDESK-TICKETS-023] Click on View Details and Edit ticket Details ', async () => {
      await helpdeskTickets.clickOnEditTicket()
      await helpdeskTickets.editTicketDetails(
        HelpdeskticktesData.helpdeskTickets.editTicket.editeAssignTo
      )
      await helpdeskTickets.assertToastMsg(TOASTS.TICKET_UPDATED)
    })

    test('[HELPDESK-TICKETS-024] Click On Update Status and Click On Cancel', async () => {
      await helpdeskTickets.clickOnUpdateStatus()
      await helpdeskTickets.assertDialogTitle('Update Status')
      await helpdeskTickets.clickOnCancel()
    })

    test('[HELPDESK-TICKETS-025] Click On Update Status and update the status', async () => {
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.clickOnUpdateStatus()
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.assertDialogTitle('Update Status')
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.updateReasonAndCommentsInUpdateStatus(
        HelpdeskticktesData.helpdeskTickets.updateStatus.reason,
        HelpdeskticktesData.helpdeskTickets.updateStatus.comment
      )
      await helpdeskTickets.assertToastMsg(TOASTS.STATUS_UPDATED)
    })

    test('[HELPDESK-TICKETS-026] Click On Comment and Cancel', async () => {
      await helpdeskTickets.clickOnCommentIcon()
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.assertDialogTitle('Comment')
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.clickOnCancel()
    })

    test('[HELPDESK-TICKETS-027] Add a Comment and Save', async () => {
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.clickOnCommentIcon()
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.assertDialogTitle('Comment')
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.addComments(
        HelpdeskticktesData.helpdeskTickets.comments.comment
      )
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.clickOnCommentsButton()
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.assertToastMsg(TOASTS.COMMENT_UPDATED)
    })

    test('[HELPDESK-TICKETS-028] Click On Close ticket and Cancel', async () => {
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.clickOnCloseTicket()
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.assertDialogTitle('Close Ticket')
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.clickOnCancel()
    })

    test('[HELPDESK-TICKETS-029] verfiry Updated and default Details for ticket timeline', async () => {
      await helpdeskTickets.assertVerifyDetailsInTimeline(
        HelpdeskticktesData.helpdeskTickets.updateStatus.comment,
        HelpdeskticktesData.helpdeskTickets.comments.comment
      )
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.assertSubjectAndDiscriptionInViewDetails(
        `${HelpdeskticktesData.helpdeskTickets.viewTicketDetaisData.ticketSubject1} ${HelpdeskticktesData.helpdeskTickets.viewTicketDetaisData.ticketSubject2}`,
        HelpdeskticktesData.helpdeskTickets.viewTicketDetaisData
          .ticketDescription
      )
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.assertVerifyTicketDetails(
        HelpdeskticktesData.helpdeskTickets.viewTicketDetaisData
          .ticketResidentFlat,
        HelpdeskticktesData.helpdeskTickets.viewTicketDetaisData.ticketRaisedBy,
        HelpdeskticktesData.helpdeskTickets.viewTicketDetaisData.supervisor,
        HelpdeskticktesData.helpdeskTickets.viewTicketDetaisData
          .ticketAssignedTo
      )
    })
  })

  test.describe('Error Validations', () => {
    test('[HELPDESK-tickets-030] Error validation for resident flat field ticket', async () => {
      await helpdeskTickets.clickRaiseTicketButton()
      await helpdeskTickets.openDropdownInHelpDesk(
        helpdeskTickets.residentFlatDropdown
      )
      await helpdeskTickets.closeDropdownInHelpDesk(
        helpdeskTickets.residentFlatDropdown
      )
      await helpdeskTickets.ErrorMessage(
        VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY
      )
    })

    test('[HELPDESK-SETUP-031] Error Validation for category field', async () => {
      await helpdeskTickets.selectResidentFlat(
        HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs.residentflat
      )
      await helpdeskTickets.waitForContentLoad(page)
      await helpdeskTickets.openDropdownInHelpDesk(
        helpdeskTickets.categoryDropdown
      )
      await helpdeskTickets.closeDropdownInHelpDesk(
        helpdeskTickets.categoryDropdown
      )
      await helpdeskTickets.ErrorMessage(
        VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY
      )
    })

    test('[HELPDESK-tickets-032] Error validation for description field ticket', async () => {
      await helpdeskTickets.selectcategoryAndSubcategory(
        HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs.category,
        HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs.subcategory
      )
      await helpdeskTickets.clickOnNextButton()
      await helpdeskTickets.ErrorMessage(
        VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY
      )
    })
  })
})
