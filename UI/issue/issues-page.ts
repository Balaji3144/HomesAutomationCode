import { Page, Locator, expect } from '@playwright/test'
import { time } from 'console'
import { BUTTON_TEXT } from '@constants'
import { MainPage } from '@utils/common-utils'

export class issuesTestData extends MainPage {
  constructor(page: Page) {
    super(page)
    this.baseURL =
      'https://test.homes.inncircles.com/dashboard/work-management/issues'
    ;((this.addAssets = {
      assetType: 'pc (Games)',
      subject: 'cleaning garden',
      description: 'cleaning garden for cleanliness',
      supervisor: ' Administrator (Product) ',
      assignto: ' Uday (You)  '
    }),
      (this.placeholders = {
        issueSubject: ' cleaning garden ',
        issueDescription: ' cleaning garden for cleanliness ',
        reason: ' Reason ',
        asset1: ' pc (Games) ',
        asset2: ' computers (Transformer) ',
        asset3: '  Emergency Supply Panel  ',
        assigne1: 'Uday (Administrator, Product)'
      }),
      (this.searchIssue = {
        asset: ' Invertor ',
        issueId: ' IS0086 ',
        issueDummyName: 'demo'
      }),
      (this.issueFilter = {
        Assetdropdown: {
          asset: 'pc'
        },
        issuePlacefolder: {
          asset1: ' pc ',
          asset2: ' computers ',
          asset3: '  Emergency Supply Panel  '
        },
        Assigndropdown: {
          assigne: 'Uday'
        }
      }),
      (this.Datepicker = {
        fromDate: '10 Jul 2025',
        toDate: '31 Jul 2025',
        year: '2025',
        month: 'July'
      }))
  }
  baseURL: string
  addAssets: {
    readonly assetType: string
    readonly subject: string
    readonly description: string
    readonly supervisor: string
    readonly assignto: string
  }
  searchIssue: {
    readonly asset: string
    readonly issueId: string
    readonly issueDummyName: string
  }
  placeholders: {
    readonly issueSubject: string
    readonly issueDescription: string
    readonly reason: string
    readonly asset1: string
    readonly asset2: string
    readonly asset3: string
    readonly assigne1: string
  }

  issueFilter: {
    readonly Assetdropdown: {
      readonly asset: string
    }

    readonly issuePlacefolder: {
      readonly asset1: string
      readonly asset2: string
      readonly asset3: string
    }

    readonly Assigndropdown: {
      readonly assigne: string
    }
  }

  Datepicker: {
    readonly fromDate: string
    readonly toDate: string
    readonly year: string
    readonly month: string
  }
}

export class IssuesPageObject extends issuesTestData {
  //page selectors
  readonly raiseIssueButton: Locator
  readonly issueSubject: Locator
  readonly issueDescription: Locator
  readonly successIcon: Locator
  readonly assetsTable: Locator
  readonly closedStatus: Locator
  readonly NextButton: Locator
  readonly issueSelectedDropdownValue: Locator
  readonly buttonInRaiseIssue: Locator
  readonly subjectInRaisedIssue: Locator
  readonly descriptionInRaisedIssue: Locator
  readonly viewDetailsbutton: Locator

  //filter
  readonly issueFilterIcon: Locator
  readonly applyButton: Locator
  readonly checkBox: Locator
  readonly quickFilters: Locator
  readonly issueSearchBar: Locator
  readonly resetButton: Locator
  readonly openQuickFilter: Locator
  readonly closedQuickFilter: Locator
  readonly openStatus: Locator
  readonly downloadIcon: Locator
  readonly defaultcheckbox: Locator
  readonly documenticon: Locator
  readonly issueCheckBox: Locator
  readonly checkBoxInDownloads: Locator
  readonly xlsFile: Locator
  readonly csvFile: Locator
  readonly fileName: Locator
  otp: any
  searchissueFilterIssue: any
  readonly calenderIcon: Locator
  readonly calendarResetButton: Locator
  readonly QuickSelect: Locator
  readonly specificRange: Locator
  readonly monthYear: Locator
  readonly fromDateInput: Locator
  readonly toDateInput: Locator
  readonly yearDropdown: Locator
  readonly monthDropdown: Locator
  readonly monthDrop: Locator

  constructor(page: Page) {
    super(page)
    this.page = page

    // Initialize selectors
    //raise issue
    this.raiseIssueButton = page.getByText(BUTTON_TEXT.RAISE_ISSUE)
    this.issueSubject = page.getByPlaceholder('Enter Subject here')
    this.subjectInRaisedIssue = page.locator('.details-flex .subject')
    this.issueDescription = page.getByPlaceholder('Enter a description...')
    this.descriptionInRaisedIssue = page.locator('.details-flex .data-info')
    this.successIcon = page.locator('.check-circle')
    this.assetsTable = page.locator('.asset-wrap .location-text')
    this.closedStatus = page.locator('.closed')
    this.NextButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.NEXT
    })
    this.buttonInRaiseIssue = page.locator('.btns-flex .button-content', {
      hasText: BUTTON_TEXT.RAISE_ISSUE
    })
    this.viewDetailsbutton = page.locator('.btn-wrapper')
    this.issueSelectedDropdownValue = page.locator(
      '.select-input .select-value'
    )

    //searchbar
    this.issueSearchBar = page.locator(this.searchBar)
    //quick filters
    this.issueFilterIcon = page.locator(this.filterIcon)
    this.resetButton = page.locator(this.resetAllFilters)
    this.applyButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.APPLY
    })
    this.calendarResetButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.RESET
    })
    //landingpage open and close icon
    this.quickFilters = page.locator('.quick-filters')
    this.checkBox = page.locator(this.checkbox)
    this.openStatus = page.locator('.open')
    this.openQuickFilter = page.locator(this.chipButton, {
      hasText: BUTTON_TEXT.OPEN
    })
    this.closedQuickFilter = page.locator(this.chipButton, {
      hasText: BUTTON_TEXT.CLOSED
    })
    this.downloadIcon = page.locator('.ph-download-simple')
    this.defaultcheckbox = page
      .locator('.download-dialog .mdc-checkbox')
      .first()
    this.documenticon = page.locator('.img-type')
    this.issueCheckBox = page
      .locator('.option-styling .input-and-text-alignment')
      .filter({ hasText: ' Issue Id (Default) ' })
      .locator('input[type="checkbox"]')
    this.checkBoxInDownloads = page.locator(
      '.option-styling .input-and-text-alignment'
    )
    this.xlsFile = page.locator('img[src="/assets/images/xlsx-file.svg"]')
    this.csvFile = page.locator('img[src="/assets/images/csv-file.svg"]')
    this.fileName = page.locator(this.inputField)
    this.calenderIcon = page.locator('.ph-calendar-blank')
    this.fromDateInput = page.getByPlaceholder('From')
    this.toDateInput = page.getByPlaceholder('To')
    this.yearDropdown = page.locator('[formcontrolname="year"]')
    this.monthDropdown = page.locator('[formcontrolname="month"]')
    this.monthDrop = page.locator('.mdc-button__label')
    this.monthYear = page.getByText('Month Year')
    this.QuickSelect = page.getByText('Quick Select')
    this.specificRange = page.getByText('Specific Range')
  }

  // Raise Issue methods
  clickRaiseIssueButton = async () => {
    await this.clickByLocator(this.raiseIssueButton)
  }

  // addraiseissue flow functions
  selectAsset = async (assetType: string) => {
    await this.singleSelect(this.page, 'Asset', assetType, true)
  }

  enterSubjectAndDiscription = async (subject: string, description: string) => {
    await this.issueSubject.fill(subject)
    await this.issueDescription.fill(description)
    await this.clickByLocator(this.NextButton)
  }

  addAttachment = async (fileName: string) => {
    await this.uploadFile(this.page, fileName, this.fileDrop)
    await this.clickByLocator(this.NextButton)
  }

  assertDefaultAssignments = async (supervisor: string, assignTo: string) => {
    await this.assertElementVisible(
      this.issueSelectedDropdownValue.filter({ hasText: supervisor })
    )
    await this.assertElementVisible(
      this.issueSelectedDropdownValue.filter({ hasText: assignTo })
    )
    await this.clickByLocator(this.buttonInRaiseIssue)
  }

  verifyRaisedIssueDialog = async () => {
    await this.assertElementVisible(this.successIcon)
  }

  verifyCreatedIssueSubjectAndDiscription = async (
    subject: string,
    description: string
  ) => {
    await this.assertElementHasText(this.subjectInRaisedIssue.nth(0), subject)
    await this.assertElementHasText(
      this.descriptionInRaisedIssue.nth(0),
      description
    )
  }

  verfiyIssueCount = async (expectedCount: string, actualCount: number) => {
    await this.assertTextEquals(expectedCount, ` ${actualCount} Issues `)
  }

  getHeaderCount = async () => {
    const headerCount = await this.page.locator(this.toolbarText).textContent()
    return headerCount
  }

  // quick filter
  searchFilter = async (type: string) => {
    await this.issueSearchBar.fill(type)
    await this.issueSearchBar.click()
  }

  clickCloseIcon = async () => {
    await this.page.locator(this.closeIcon).click()
  }

  filterforassets = async (assets: string[], expectedCount: string) => {
    await this.clickByLocator(this.issueFilterIcon)
    await this.multiSelectDropDown(this.page, ' Assets', assets, true)
    await this.clickByLocator(this.applyButton)
    await this.scrollToBottomOfTable()
    const list = await this.assetsTable.allTextContents()
    let listLength = list.length
    await this.assertArrayContains(
      list,
      this.issueFilter.issuePlacefolder.asset1
    )
    await this.assertArrayNotContains(
      list,
      this.issueFilter.issuePlacefolder.asset2
    )
    await this.assertArrayNotContains(
      list,
      this.issueFilter.issuePlacefolder.asset3
    )
    await this.verifySearchCount(listLength, expectedCount)
  }

  resetfilter = async () => {
    await this.clickByLocator(this.issueFilterIcon)
    //await this.resetButton.click();
    await this.clickByLocator(this.resetButton)
    await this.clickByLocator(this.applyButton)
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

  filterforassigne = async (newassigne: string[], expectedCount: string) => {
    await this.clickByLocator(this.issueFilterIcon)
    await this.multiSelectDropDown(this.page, 'Assigned To', newassigne, true)
    await this.clickByLocator(this.applyButton)
    await this.scrollToBottomOfTable()
    await this.page.waitForTimeout(1000) // load element in table
    const totalSubjects = await this.assetsTable.allTextContents()
    let count = totalSubjects.length
    await this.verifySearchCount(count, expectedCount)
  }

  filterforcheckbox = async (expectedCount: string) => {
    await this.clickByLocator(this.issueFilterIcon)
    await this.clickByLocator(this.checkBox.nth(2))
    await this.clickByLocator(this.applyButton)
    await this.scrollToBottomOfTable()
    const totalSubjects = await this.closedStatus.allTextContents()
    let count = totalSubjects.length
    await this.verifySearchCount(count, expectedCount)
  }

  applyingmultiplefilters = async (
    newassetname: string[],
    newassigne: string[],
    expectedCount: string
  ) => {
    await this.clickByLocator(this.issueFilterIcon)
    await this.multiSelectDropDown(this.page, ' Assets', newassetname, true)
    await this.multiSelectDropDown(this.page, 'Assigned To', newassigne, true)
    await this.clickByLocator(this.checkBox.nth(2))
    await this.clickByLocator(this.applyButton)
    await this.scrollToBottomOfTable()
    await this.page.waitForTimeout(1000) // load element
    const totalSubjects = await this.assetsTable.allTextContents()
    let count = totalSubjects.length
    await this.verifySearchCount(count, expectedCount)
  }

  // Status filter methods
  filterByOpenStatus = async (expectedCount: string) => {
    await this.clickByLocator(this.openQuickFilter)
    await this.scrollToBottomOfTable()
    const totalSubjects = await this.openStatus.allTextContents()
    let count = totalSubjects.length
    console.log(count)
    await this.verifySearchCount(count, expectedCount)
    await this.clickByLocator(this.openQuickFilter)
  }

  filterByClosedStatus = async (expectedCount: string) => {
    await this.clickByLocator(this.closedQuickFilter)
    await this.scrollToBottomOfTable()
    const totalSubjects = await this.closedStatus.allTextContents()
    let count = totalSubjects.length
    await this.verifySearchCount(count, expectedCount)
    await this.clickByLocator(this.closedQuickFilter)
  }

  clickOnViewDetails = async () => {
    await this.viewDetailsbutton.nth(0).click()
  }

  assertDialogTitle = async (expectedText: string) => {
    await this.assertElementHasText(
      this.page.locator(this.dialogTitle),
      expectedText
    )
  }

  verifySearchCount = async (expectedNumber: number, actualCount: string) => {
    const hcount = await this.getHeaderCount()
    await this.assertTextEquals(
      hcount,
      ` ${expectedNumber} of ${parseInt(actualCount)} results `
    )
  }

  Opendownload = async () => {
    await this.clickByLocator(this.downloadIcon)
    await this.assertDialogTitle(' Download ')
    await this.assertElementChecked(this.issueCheckBox)
  }

  verifyListAndDefaultSelection = async () => {
    await this.assertElementChecked(this.issueCheckBox)

    const list = await this.checkBoxInDownloads.allTextContents()
    let listLength = list.length
    let expectedArray = [
      ' Issue Id (Default) ',
      ' Created Date ',
      ' Created Time ',
      ' Issue Category ',
      ' Issue Sub-Category ',
      ' Issue Description ',
      ' Asset Group ',
      ' Asset ',
      ' Location ',
      ' Status ',
      ' Open For (Days) ',
      ' Latest Update Date ',
      ' Latest Update ',
      ' Assigned To '
    ]

    await this.assertArraysEqual(list, expectedArray)
    await this.clickByLocator(this.NextButton)
  }

  getFileName = async () => {
    let value = await this.fileName.getAttribute('placeholder')
    return value as string
  }
  async downloadIssueFile(fileName: string) {
    await this.assertElementVisible(this.xlsFile)
    await this.assertElementVisible(this.csvFile)
    await this.downloadFile(this.page, ' Download ', fileName)
  }

  openCalendarFilter = async () => {
    await this.clickByLocator(this.calenderIcon)
  }

  selectDateUsingQuickSelect = async (
    fromDate: string,
    toDate: string,
    expectedCount: string
  ) => {
    await this.clickByLocator(this.QuickSelect)
    await this.selectDateForInput(this.page, fromDate, this.monthDrop)
    await this.page.waitForTimeout(200) //required for loading element
    await this.selectDateForInput(this.page, toDate, this.monthDrop)
    await this.page.waitForTimeout(200) //required for loading element
    await this.clickByLocator(this.applyButton)
    const a = await this.page.locator(this.emptyScreendisplay).isVisible()
    if (a) {
      await this.verifySearchCount(0, expectedCount)
    } else {
      await this.scrollToBottomOfTable()
      await this.page.waitForTimeout(1000) // loading page
      const totalSubjects = await this.assetsTable.allTextContents()
      let count = totalSubjects.length
      console.log(count)
      await this.verifySearchCount(count, expectedCount)
    }
    await this.openCalendarFilter()
    await this.page.waitForTimeout(200) // display filter page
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
    await this.openCalendarFilter()
    await this.page.waitForTimeout(200) // required to load filter page
    await this.clickByLocator(this.calendarResetButton)
    await this.clickByLocator(this.applyButton)
  }

  selectDateUsingMonthYear = async (year: string, month: string) => {
    await this.clickByLocator(this.monthYear)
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
    await this.page.waitForTimeout(200) // required to load element
    await this.clickByLocator(this.calendarResetButton)
    await this.clickByLocator(this.applyButton)
  }
}
