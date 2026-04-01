import { BUTTON_TEXT } from '@constants'
import { Page, BrowserContext, Locator } from '@playwright/test'
import { MainPage } from '@utils/common-utils'
import { HelpdeskticktesData } from '@ui/helpdesk-tickets/helpdesk-tickets.data'

export class HelpdeskticketsPage extends MainPage {
  readonly context: BrowserContext
  readonly navbarItem: Locator
  readonly raiseTicketButton: Locator
  readonly residentFlatDropdown: Locator
  readonly categoryDropdown: Locator
  readonly subcategoryDropdown: Locator
  readonly helpdeskDescription: Locator
  readonly NextButton: Locator
  readonly buttonInRaiseTicket: Locator
  readonly successIcon: Locator
  readonly categoryInRaisedTicket: Locator
  readonly ticketTable: Locator
  readonly ticketsSearchBar: Locator
  readonly ticketFilterIcon: Locator
  readonly applyButton: Locator
  readonly ticketsFilterIcon: Locator
  readonly resetButton: Locator
  readonly filterCatDropdown: Locator
  readonly filterCheckBox: Locator
  readonly openQuickFilter: Locator
  readonly openStatus: Locator
  readonly calenderIcon: Locator
  readonly QuickSelect: Locator
  readonly monthDrop: Locator
  readonly calendarResetButton: Locator
  readonly specificRange: Locator
  readonly fromDateInput: Locator
  readonly toDateInput: Locator
  readonly monthYear: Locator
  readonly yearDropdown: Locator
  readonly monthDropdown: Locator
  readonly ticketTransferButton: Locator
  readonly transferCheckBox: Locator
  readonly transferSelected: Locator
  readonly transferCategory: Locator
  readonly tranferticketSaveButton: Locator
  readonly transferTicketsConfirmbtn: Locator
  readonly downloadIcon: Locator
  readonly printableTicketIcon: Locator
  readonly tableDataIcon: Locator
  readonly fileName: Locator
  readonly pdfFile: Locator
  readonly downloadCheckBox: Locator
  readonly checkBoxInDownloads: Locator
  readonly xlsFile: Locator
  readonly csvFile: Locator
  readonly roleRow: Locator
  readonly viewDetailsbutton: Locator
  readonly SaveButton: Locator
  readonly CancelButton: Locator
  readonly updateStatusButton: Locator
  readonly chatComment: Locator
  readonly updateStatausBtnInPopup: Locator
  readonly commentIcon: Locator
  readonly commentsBtnInPopup: Locator
  readonly closeButton: Locator
  readonly viewDetailsHeader: Locator
  readonly viewDetailsDescription: Locator
  readonly ticketOpenStatus: Locator

  constructor(page: Page, context: BrowserContext) {
    super(page)
    this.page = page
    this.context = context

    // Initialize locators
    this.navbarItem = page.locator('.nav-route', {
      hasText: HelpdeskticktesData.helpdeskTickets.moduleName
    })
    this.raiseTicketButton = page.getByText(BUTTON_TEXT.RAISE_TICKETS)
    this.residentFlatDropdown = page.locator('.select-value', {
      hasText: ' Resident Flat '
    })
    this.categoryDropdown = page.locator('.select-value', {
      hasText: 'Category*'
    })

    this.subcategoryDropdown = page.locator('.select-value', {
      hasText: ' Sub Category '
    })

    this.helpdeskDescription = page.getByPlaceholder('Enter a description...')

    this.NextButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.NEXT
    })

    this.buttonInRaiseTicket = page.locator('.btns-flex .button-content', {
      hasText: BUTTON_TEXT.RAISE_TICKETS
    })
    this.successIcon = page.locator('.check-circle')
    this.categoryInRaisedTicket = page.locator('.category-flex .category-text')

    this.ticketTable = page.locator('.table-section .ticket-cell-wrapper')
    this.ticketsSearchBar = page.locator(this.searchBar)
    this.ticketFilterIcon = page.locator(this.filterIcon)
    this.applyButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.APPLY
    })
    this.ticketsFilterIcon = page.locator(this.filterIcon)
    this.resetButton = page.locator(this.resetAllFilters)
    this.filterCatDropdown = page.locator('.select-value', {
      hasText: ' Select category '
    })
    this.filterCheckBox = page.locator(this.checkbox)
    this.openQuickFilter = page.locator(this.chipButton, {
      hasText: BUTTON_TEXT.OPEN
    })
    this.openStatus = page.locator('.ticket-status')
    this.calenderIcon = page.locator('.ph-calendar-blank')
    this.QuickSelect = page.getByText('Quick Select')
    this.monthDrop = page.locator('.mdc-button__label')
    this.calendarResetButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.RESET
    })
    this.specificRange = page.getByText('Specific Range')
    this.fromDateInput = page.getByPlaceholder('From')
    this.toDateInput = page.getByPlaceholder('To')
    this.monthYear = page.getByText('Month Year')
    this.yearDropdown = page.locator('[formcontrolname="year"]')
    this.monthDropdown = page.locator('[formcontrolname="month"]')
    this.ticketTransferButton = page.locator(
      '.toolbar-items-flex .button-content',
      { hasText: BUTTON_TEXT.TRANSFER_TICKETS }
    )
    this.transferCheckBox = page.locator('.table-wrapper .mdc-checkbox')
    this.transferSelected = page.locator(
      '.toolbar-items-flex .button-content',
      {
        hasText: ' Transfer Selected '
      }
    )

    this.transferCategory = page.locator('.transfer-item .ph-folders')
    this.tranferticketSaveButton = page.locator('.button-flex .ph')
    this.transferTicketsConfirmbtn = page.locator('.action-buttons-wrapper .ph')
    this.downloadIcon = page.locator('.ph-download-simple')
    this.printableTicketIcon = page.locator('.ph-file-text')
    this.tableDataIcon = page.locator('.ph-table')
    this.fileName = page.locator(this.inputField)
    this.pdfFile = page.locator('img[src="/assets/images/pdf-file.svg"]')
    this.downloadCheckBox = page
      .locator('.option-styling .input-and-text-alignment')
      .filter({ hasText: ' Ticket ID (Default) ' })
      .locator('input[type="checkbox"]')
    this.checkBoxInDownloads = page.locator(
      '.option-styling .input-and-text-alignment'
    )
    this.xlsFile = page.locator('//img[@src="/assets/images/xlsx-file.svg"]')
    this.csvFile = page.locator('//img[@src="/assets/images/csv-file.svg"]')
    this.roleRow = page.locator('tr')

    this.updateStatausBtnInPopup = page.locator('.btns-flex .button-content', {
      hasText: BUTTON_TEXT.UPDATE_STATUS
    })

    this.viewDetailsbutton = page.locator('.ph-eye')
    this.SaveButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.SAVE
    })
    this.CancelButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.CANCEL
    })
    this.updateStatusButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.UPDATE_STATUS
    })
    this.chatComment = page.getByPlaceholder('Leave a comment here...')
    this.commentIcon = page.locator('.ph-chat')

    this.commentsBtnInPopup = page.locator('.btns-flex .button-content', {
      hasText: BUTTON_TEXT.COMMENT
    })

    this.closeButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.CLOSETICKET
    })
    this.viewDetailsHeader = page.locator('.header-leading .category-txt')
    this.viewDetailsDescription = page.locator('.description')
    this.ticketOpenStatus = page.locator('ticket-status ticket-open')
  }
  // Raise Tickets methods
  clickRaiseTicketButton = async () => {
    await this.clickByLocator(this.raiseTicketButton)
  }

  assertDialogTitle = async (expectedText: string) => {
    await this.assertElementHasText(
      this.page.locator(this.dialogTitle),
      expectedText
    )
  }

  singleSelectDrop = async (
    page: any,
    locator: Locator,
    selectedOption: string
  ) => {
    await this.clickByLocator(locator)
    const optionsList = page
      .locator('.options-wrapper')
      .waitFor({ state: 'visible', timeout: 10000 })

    const option = page
      .locator('.item-name', { hasText: selectedOption })
      .first()
    await option.click()
  }

  // addraiseticket flow functions
  selectResidentFlat = async (residentflatType: string) => {
    await this.singleSelect(this.page, 'Resident Flat*', residentflatType)
  }

  selectcategoryAndSubcategory = async (
    categoryType: string,
    subcategoryType: string
  ) => {
    await this.singleSelect(this.page, 'Category*', categoryType)
    await this.singleSelect(this.page, 'Sub Category', subcategoryType)
  }

  enterDiscription = async (description: string) => {
    await this.helpdeskDescription.fill(description)
  }
  clickOnNextButton = async () => {
    await this.clickByLocator(this.NextButton)
  }

  addAttachment = async (fileName: string) => {
    await this.uploadFile(this.page, fileName, this.fileDrop)
    await this.clickByLocator(this.NextButton)
  }

  selectassignto = async (assignto: string) => {
    await this.singleSelect(this.page, 'Assign to', assignto)
    await this.clickByLocator(this.buttonInRaiseTicket)
  }

  verifyRaisedTicketDialog = async () => {
    await this.assertElementVisible(this.successIcon)
  }

  verifyCreatedTicketCategoryAndSubcategory = async (subject: string) => {
    await this.assertElementHasText(this.categoryInRaisedTicket.nth(0), subject)
  }

  verfiyTicketsCount = async (expectedCount: string, actualCount: number) => {
    await this.assertTextEquals(expectedCount, ` ${actualCount} tickets  `)
  }

  getHeaderCount = async () => {
    const headerCount = await this.page.locator(this.toolbarText).textContent()
    return headerCount
  }

  verifySearchCount = async (expectedNumber: number, actualCount: string) => {
    const hcount = await this.getHeaderCount()
    await this.assertTextEquals(
      hcount,
      ` ${expectedNumber} of ${parseInt(actualCount)} results `
    )
  }
  // quick filter
  searchFilter = async (type: string) => {
    await this.ticketsSearchBar.fill(type)
    await this.ticketsSearchBar.click()
  }

  clickCloseIcon = async () => {
    await this.page.locator(this.closeIcon).click()
  }

  scrollToBottomOfTable = async () => {
    const container = this.page.locator(this.tableWrapper)
    let count = 0
    try {
      while (true) {
        await container.evaluate((el) => el.scrollBy(0, el.scrollHeight))
        await this.waitForContentLoad(this.page)
        let row = this.page.locator('.issues-table' + ' tr:has(td)')
        const newCount = await row.count()
        if (newCount === count) break
        count = newCount
      }
    } catch (error) {
      console.warn('Error scrolling to bottom of table:', error)
    }
  }

  filterforflats = async (flats: string[], expectedCount: string) => {
    await this.clickByLocator(this.ticketFilterIcon)
    await this.multiSelectDropDown(this.page, 'Flats', flats, true)
    await this.clickByLocator(this.applyButton)
    await this.scrollToBottomOfTable()
    const list = await this.ticketTable.allTextContents()
    let listLength = list.length
    console.log(listLength)
    await this.assertArrayContains(
      list,
      HelpdeskticktesData.helpdeskTickets.ticketsFilter.ticketPlacefolder.flat1
    )
    await this.assertArrayNotContains(
      list,
      HelpdeskticktesData.helpdeskTickets.ticketsFilter.ticketPlacefolder.flat2
    )
    await this.assertArrayNotContains(
      list,
      HelpdeskticktesData.helpdeskTickets.ticketsFilter.ticketPlacefolder.flat3
    )
    await this.verifySearchCount(listLength, expectedCount)
  }

  resetfilter = async () => {
    await this.clickByLocator(this.ticketsFilterIcon)
    await this.clickByLocator(this.resetButton)
    await this.clickByLocator(this.applyButton)
  }

  filterforcategory = async (categoryName: string, expectedCount: string) => {
    await this.clickByLocator(this.ticketFilterIcon)
    await this.scrollToBottomOfTable()
    await this.singleSelectDrop(this.page, this.filterCatDropdown, categoryName)
    await this.scrollToBottomOfTable()
    await this.clickByLocator(this.applyButton)
    const totalSubjects = await this.categoryInRaisedTicket.allTextContents()
    let count = totalSubjects.length
    await this.verifySearchCount(count, expectedCount)
  }

  filterforstatus = async () => {
    await this.clickByLocator(this.ticketFilterIcon)
    await this.scrollToBottomOfTable()
    await this.clickByLocator(this.filterCheckBox.nth(0))
    await this.clickByLocator(this.applyButton)
    await this.scrollToBottomOfTable()
  }

  applyingmultiplefilters = async (flats: string[], categoryName: string) => {
    await this.clickByLocator(this.ticketFilterIcon)
    await this.multiSelectDropDown(this.page, 'Flats', flats, true)
    await this.singleSelectDrop(this.page, this.filterCatDropdown, categoryName)
    await this.scrollToBottomOfTable()
    await this.clickByLocator(this.filterCheckBox.nth(0))
    await this.clickByLocator(this.applyButton)
    await this.scrollToBottomOfTable()
  }
  applyingoverallreset = async () => {
    await this.clickByLocator(this.ticketFilterIcon)
    await this.clickByLocator(this.resetButton)
    await this.clickByLocator(this.applyButton)
  }

  filterByOpenStatus = async (expectedCount: string) => {
    await this.clickByLocator(this.openQuickFilter)
    await this.scrollToBottomOfTable()
    const totalSubjects = await this.openStatus.allTextContents()
    let count = totalSubjects.length
    console.log(count)
    await this.verifySearchCount(count, expectedCount)
    await this.clickByLocator(this.openQuickFilter)
  }

  openCalendarFilter = async () => {
    await this.clickByLocator(this.calenderIcon)
  }

  selectDateUsingQuickSelect = async (
    fromDate: string,
    toDate: string
    //expectedCount: string
  ) => {
    await this.clickByLocator(this.QuickSelect)
    await this.selectDateForInput(this.page, fromDate, this.monthDrop)
    await this.waitForContentLoad(this.page)
    await this.selectDateForInput(this.page, toDate, this.monthDrop)
    await this.waitForContentLoad(this.page)
    await this.clickByLocator(this.applyButton)
    const a = await this.page.locator(this.emptyScreendisplay).isVisible()
    await this.openCalendarFilter()
    await this.waitForContentLoad(this.page)
    await this.clickByLocator(this.calendarResetButton)
    await this.clickByLocator(this.applyButton)
  }

  selectDateUsingSepcificRange = async (fromDate: string, toDate: string) => {
    await this.clickByLocator(this.specificRange)
    await this.selectDateForInput(this.page, fromDate, this.fromDateInput)
    await this.page.waitForTimeout(200) // required to load element
    await this.selectDateForInput(this.page, toDate, this.toDateInput)
    await this.page.waitForTimeout(200) // required to load element
    await this.clickByLocator(this.applyButton)
    await this.page.waitForTimeout(1000)
    await this.openCalendarFilter()
    await this.page.waitForTimeout(1000) // required to load filter page
    await this.clickByLocator(this.calendarResetButton)

    await this.clickByLocator(this.applyButton)
  }

  selectDateUsingMonthYear = async (year: string, month: string) => {
    await this.clickByLocator(this.monthYear)
    await this.waitForContentLoad(this.page)
    await this.clickByLocator(this.yearDropdown)
    const yearOption = this.page
      .locator(this.monthYearList, { hasText: year })
      .first()
    await yearOption.click()
    await this.clickByLocator(this.monthDropdown)
    const monthOption = this.page
      .locator(this.monthYearList, { hasText: month })
      .first()
    await monthOption.click()
    await this.clickByLocator(this.applyButton)
    await this.openCalendarFilter()
    await this.waitForContentLoad(this.page)
    await this.clickByLocator(this.calendarResetButton)
    await this.clickByLocator(this.applyButton)
  }

  clickOnTransferButton = async () => {
    await this.ticketTransferButton.click()
  }

  clickOnTransferCheckbox = async () => {
    await this.clickByLocator(this.transferCheckBox.nth(1))
    await this.clickByLocator(this.transferSelected)
    await this.clickByLocator(this.transferCategory)
  }

  transfercategoryAndstaff = async (
    categoryType: string,
    staffType: string
  ) => {
    await this.singleSelect(this.page, 'Category*', categoryType)
    await this.singleSelect(this.page, 'Staff', staffType)
    await this.clickByLocator(this.tranferticketSaveButton)
    await this.clickByLocator(this.transferTicketsConfirmbtn)
  }

  Opendownload = async () => {
    await this.clickByLocator(this.downloadIcon.nth(0))
    await this.assertDialogTitle(' Download ')
    await this.clickByLocator(this.printableTicketIcon)
  }
  getFileName = async () => {
    let value = await this.fileName.getAttribute('placeholder')
    return value as string
  }
  async downloadPrintableFile(fileName: string) {
    await this.assertElementVisible(this.pdfFile)
    await this.downloadFile(this.page, ' Download ', fileName)
  }

  Opendownloadtab = async () => {
    await this.clickByLocator(this.downloadIcon.nth(0))
    await this.assertDialogTitle(' Download ')
    await this.clickByLocator(this.tableDataIcon)
  }
  verifyListAndDefaultSelection = async () => {
    await this.assertElementChecked(this.downloadCheckBox)

    const list = await this.checkBoxInDownloads.allTextContents()
    let listLength = list.length
    let expectedArray = [
      ' Ticket ID (Default) ',
      ' Raised by ',
      ' Flat ',
      ' Category ',
      ' Sub-Category ',
      ' Description ',
      ' Created Date ',
      ' Created Time ',
      ' Open For(Days) ',
      ' Last Updated Date ',
      ' Last Updated Time ',
      ' Assigned To ',
      ' Escalation Level '
    ]

    await this.assertArraysEqual(list, expectedArray)
    await this.clickByLocator(this.NextButton)
    await this.getFileName()
  }
  async downloadTableDataFile(fileName: string) {
    await this.assertElementVisible(this.xlsFile)
    await this.assertElementVisible(this.csvFile)
    await this.downloadFile(this.page, ' Download ', fileName)
  }

  clickDownloadFromTable = async (
    roleName: string = HelpdeskticktesData.helpdeskTickets.addRaiseTicketInputs
      .description
  ) => {
    await this.roleRow
      .filter({ hasText: roleName })
      .locator('.ph-download-simple')
      .click()
  }

  clickOnViewDetails = async () => {
    await this.viewDetailsbutton.nth(0).click()
  }

  clickOnEditTicket = async () => {
    await this.page.locator('.button-base').nth(0).click()
  }

  editTicketDetails = async (assignToPerson: string) => {
    await this.assertDialogTitle('Edit Complaint')
    await this.singleSelect(this.page, 'Assign to', assignToPerson)
    await this.clickByLocator(this.SaveButton)
  }

  assertToastMsg = async (expectedText: string) => {
    await this.assertElementHasText(
      this.page.locator('.toast-content'),
      expectedText
    )
  }

  clickOnCancel = async () => {
    await this.clickByLocator(this.CancelButton)
  }

  clickOnUpdateStatus = async () => {
    await this.clickByLocator(this.updateStatusButton)
  }

  addComments = async (comment: string) => {
    await this.chatComment.fill(comment)
  }

  updateReasonAndCommentsInUpdateStatus = async (
    reason: string,
    comment: string
  ) => {
    await this.singleSelect(this.page, 'Reason', reason)
    await this.addComments(comment)
    await this.clickByLocator(this.updateStatausBtnInPopup)
  }

  clickOnCommentIcon = async () => {
    await this.clickByLocator(this.commentIcon)
  }

  clickOnCommentsButton = async () => {
    await this.clickByLocator(this.commentsBtnInPopup)
  }
  clickOnCloseTicket = async () => {
    await this.clickByLocator(this.closeButton)
  }

  assertVerifyDetailsInTimeline = async (
    commentInUpdateStatus: string,
    ticketComment: string
  ) => {
    const listTimeline = await this.page.$$eval('.message', (elements) =>
      elements.map((el) => el.textContent)
    )
    await this.assertArrayContains(listTimeline, commentInUpdateStatus)
    await this.assertArrayContains(listTimeline, ticketComment)
  }
  assertSubjectAndDiscriptionInViewDetails = async (
    subject: string,
    description: string
  ) => {
    await this.assertElementHasText(this.viewDetailsHeader, subject)
    await this.assertElementHasText(this.viewDetailsDescription, description)
  }

  assertVerifyTicketDetails = async (
    residentFlat: string,
    raisedBy: string,
    supervisor: string,
    editedAssignToRole: string
  ) => {
    await this.isElementVisible(this.page, this.ticketOpenStatus)
    const list = await this.page.$$eval('.label-text', (elements) =>
      elements.map((el) => el.textContent)
    )
    await this.assertArrayContains(list, residentFlat)
    await this.assertArrayContains(list, raisedBy)
    await this.assertArrayContains(list, supervisor)
    await this.assertArrayContains(list, editedAssignToRole)
  }

  ErrorMessage = async (expectedText: string) => {
    const text = await this.page.locator(this.errorMsgVisible).textContent()
    await this.assertTextEquals(expectedText, text || '')
  }

  openDropdownInHelpDesk = async (locator: Locator) => {
    await this.clickByLocator(locator)
    const optionsList = this.page.locator('.options-wrapper')
    await this.assertElementVisible(optionsList)
  }

  closeDropdownInHelpDesk = async (locator: Locator) => {
    await this.clickByLocator(locator)
  }
}
