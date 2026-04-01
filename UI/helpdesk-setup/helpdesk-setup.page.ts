import { Page, Locator, BrowserContext } from '@playwright/test'
import { MainPage } from '@utils/common-utils'
import { HelpdesksetupData } from '@ui/helpdesk-setup/helpdesk-setup.data'
import { BUTTON_TEXT, DIALOG_MESSAGES } from '@constants'

export class HelpdeskSetupPage extends MainPage {
  readonly context: BrowserContext
  readonly dialogtitle: Locator
  readonly categoryDialogTitle: Locator
  readonly addCategoryButton: Locator
  readonly navbarItem: Locator
  readonly categoryInput: Locator
  readonly subCategoryInput: Locator
  readonly addButton: Locator
  readonly NextButton: Locator
  readonly departmentDropdown: Locator
  readonly roleDropdown: Locator
  readonly supervisorsTab: Locator
  readonly detailsTab: Locator
  readonly EscalationTab: Locator
  readonly ServiceStaffTab: Locator
  readonly errorMessage: Locator
  readonly dialogCloseIcon: Locator
  readonly escalateTimeInput: Locator
  readonly escalateHoursInput: Locator
  readonly addEscalationButton: Locator
  readonly addedCategorydailogbox: Locator
  readonly successIconForAddCat: Locator
  readonly buttonInAddCat: Locator
  readonly categoryInTable: Locator
  readonly escalateToDrop: Locator
  readonly manualAssignRadioButton: Locator
  readonly categorySearchBar: Locator
  readonly SupervisorNameInAddCatTable: Locator
  readonly viewDetailstab: Locator
  readonly subCatViewDetailTab: Locator
  readonly itemInSubCategoryTab: Locator
  readonly escalationViewDetailTab: Locator
  readonly editButton: Locator
  readonly categoryFilterIcon: Locator
  readonly filterApplyButton: Locator
  readonly filterResetButton: Locator

  readonly catDrop: Locator
  readonly supervisorInput: Locator

  readonly editPopupSubcategoryTab: Locator
  readonly editPopupSupervisorTab: Locator
  readonly SaveButton: Locator

  readonly supervisorTab: Locator
  readonly escalationTab: Locator

  readonly errorMsgForCategory: Locator

  readonly categoryCheckBox: Locator
  readonly checkBoxInDownloads: Locator
  readonly downloadIcon: Locator

  readonly fileName: Locator
  readonly xlsFile: Locator
  readonly csvFile: Locator
  
readonly roleRow: Locator


 

  constructor(page: Page, context: BrowserContext) {
    super(page)
    this.page = page
    this.context = context



    // Initialize locators
    this.dialogtitle = page.locator(this.headingText, { hasText: 'Helpdesk Setup' })
    this.categoryDialogTitle = page.locator('.add-shift-header-wrapper')
    this.addCategoryButton = page.getByRole('button', { name: 'Add Category' })
    this.navbarItem = page.locator('.nav-route', { hasText: HelpdesksetupData.helpdeskSetup.moduleName })
    this.categoryInput = page
      .locator('.input-flex')
      .getByRole('textbox', { name: 'Category', exact: true })
    this.subCategoryInput = page
      .locator('.input-flex')
      .getByRole('textbox', { name: 'Add Sub-Category', exact: true })
    this.addButton = page.locator('.maintab-component-subcategory .button-base')
    this.NextButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.NEXT
    })
    this.departmentDropdown = page.locator('.select-value', {
      hasText: ' Department '
    })
    this.roleDropdown = page.locator('.select-value', { hasText: ' Role ' })
    this.escalateToDrop = page.locator('.select-value', { hasText: ' Staff ' })
    this.supervisorsTab = page.locator('.step-text', { hasText: 'Supervisors' })
    this.detailsTab = page.locator('.step-text ', { hasText: 'Details' })
    this.EscalationTab = page.locator('.step-text ', { hasText: 'Escalation' })
    this.ServiceStaffTab = page.locator('.step-text ', {
      hasText: 'Service Staff'
    })
    this.escalateTimeInput = page.locator('.maintab-div1 .ng-pristine')
    this.escalateHoursInput = page.locator('.maintab-timeleft')
    this.addEscalationButton = page.locator('.button-content', {
      hasText: 'Add Escalation'
    })
    this.manualAssignRadioButton = page.locator('[type="radio"]').nth(2)
    this.categorySearchBar = page.locator(this.searchBar)
    this.errorMessage = page.locator('.error-text')
    this.dialogCloseIcon = page.locator('.dialog-header .ph-x')

    this.addedCategorydailogbox = page.locator('.item-value')
    this.buttonInAddCat = page.locator('[type="submit"]')
    this.successIconForAddCat = page.locator('.check-circle')
    this.categoryInTable = page.locator('.table-section .category')
    this.SupervisorNameInAddCatTable = page.locator('.table-section .role')
    this.viewDetailstab = page.locator('.table-section .button-content')

    this.subCatViewDetailTab = page.locator('.mdc-tab__text-label', {
      hasText: 'Sub-Categories'
    })
    this.escalationViewDetailTab = page.locator('.mdc-tab__text-label', {
      hasText: 'Escalations'
    })
    this.editButton = page.locator('[type="button"]', { hasText: ' Edit ' })
    
    this.itemInSubCategoryTab = page.locator('.categories-header')

    this.roleRow = page.locator('tr')
  
    this.editPopupSubcategoryTab = page
      .locator('.mat-mdc-tab-list .mdc-tab')
      .nth(1)
    this.editPopupSupervisorTab = page
      .locator('.mat-mdc-tab-list .mdc-tab')
      .nth(2)
    //quick filters
    this.categoryFilterIcon = page.locator(this.filterIcon)
    this.filterApplyButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.APPLY
    })

    this.catDrop = page.locator('.select-input .select-value').nth(0)
    this.supervisorInput = page.locator('.select-input .select-value').nth(1)

    this.filterResetButton = page.locator(this.resetAllFilters)
    this.downloadIcon = page.locator('.ph-download-simple')

    this.supervisorTab = page.locator('.mdc-tab__text-label', {
      hasText: 'Supervisors'
    })
    this.escalationTab = page.locator('.mdc-tab__text-label', {
      hasText: 'Escalation'
    })
    this.SaveButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.SAVE
    })

    this.errorMsgForCategory = page
      .locator('[formcontrolname="category"]')
      .locator('.error-text', { hasText: ' This field is mandatory. ' })

    this.categoryCheckBox = page
      .locator('.option-styling .input-and-text-alignment')
      .filter({ hasText: ' Category (Default) ' })
      .locator('input[type="checkbox"]')
    this.checkBoxInDownloads = page.locator(
      '.option-styling .input-and-text-alignment'
    )

    this.fileName = page.locator(this.inputField)

    this.xlsFile = page.locator('//img[@src="/assets/images/xlsx-file.svg"]')
    this.csvFile = page.locator('//img[@src="/assets/images/csv-file.svg"]')
  }

  clickAddCategoryButton = async () => {
    await this.clickByLocator(this.addCategoryButton)
  }


  fillCategoryAndSubcategory = async (
    categoryName: string,
    subCategoryName: string
  ) => {
    await this.categoryInput.fill(categoryName)
    await this.subCategoryInput.fill(subCategoryName)
    await this.clickByLocator(this.addButton)
  }

  verifyAddedSubcategoryInput = async (expectedText: string) => {
    const actualText = await this.addedCategorydailogbox.textContent()
    await this.assertTextEquals((actualText || '').trim(), expectedText)
  }

  clickOnNextButton = async () => {
    await this.clickByLocator(this.NextButton)
  }

  singleSelectDrop = async (
    page: any,
    locator: Locator,
    selectedOption: string
  ) => {
    await this.clickByLocator(locator)
    const optionsList = page
      .locator('.options-wrapper')
      .waitFor({ state: 'visible' })
    const option = page
      .locator('.item-name', { hasText: selectedOption })
      .first()
    await option.click()
  }

  // Department and Role selection

  selectDepartment = async (departmentName: string) => {
    await this.singleSelectDrop(
      this.page,
      this.departmentDropdown,
      departmentName
    )
  }

  selectRole = async (roleName: string) => {
    await this.singleSelectDrop(this.page, this.roleDropdown, roleName)
  }

  selectDepartmentAndRole = async (
    departmentName: string,
    roleName: string
  ) => {
    await this.selectDepartment(departmentName)
    await this.selectRole(roleName)
    await this.clickByLocator(this.NextButton)
  }

  addEsclateTime = async (input: string) => {
    await this.clickByLocator(this.escalateHoursInput)
    await this.escalateTimeInput.fill(input)
  }

  selectEscalateTo = async (escalateTo: string) => {
    await this.singleSelectDrop(this.page, this.escalateToDrop, escalateTo)
  }

  //selectAutoAssignAllTickets
  selectDeptandRoleInServiceStaff = async (
    departmentName: string,
    roleName: string
  ) => {
    await this.singleSelectDrop(
      this.page,
      this.departmentDropdown,
      departmentName
    )
    await this.singleSelectDrop(this.page, this.roleDropdown, roleName)
    await this.clickByLocator(this.buttonInAddCat)
  }

  verifyCategoryAddedDialog = async () => {
    await this.assertElementVisible(this.successIconForAddCat)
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

  verifyCreatedCategoryAndSupervisor = async (
    subject: string,
    assignTo: string
  ) => {
    await this.scrollToBottomOfTable()
    const listOfSuject = await this.categoryInTable.allTextContents()
    let subjectListLength = listOfSuject.length
    await this.assertArrayContains(listOfSuject, subject)
    const listOfSupervisorName =
      await this.SupervisorNameInAddCatTable.allTextContents()
    let supervisorListLength = listOfSupervisorName.length
    await this.assertArrayContains(listOfSupervisorName, assignTo)
  }

  

   clickOnViewDetails = async (roleName: string = HelpdesksetupData.helpdeskSetup.testCategory.name) => {
    await this.scrollToBottomOfTable()
    await this.roleRow
      .filter({ hasText: roleName })
      .getByText('View Details')
      .click()
  }

  assertVerifyDataInDetails = async (
    category: string,
    subcategory: string,
    department: string,
    role: string,
    assigntickets: string
  ) => {
    const list = await this.page.$$eval('.item-value', (elements) =>
      elements.map((el) => el.textContent)
    )
    await this.assertArrayContains(list, category)
    await this.assertArrayContains(list, subcategory)
    await this.assertArrayContains(list, department)
    await this.assertArrayContains(list, role)
    await this.assertArrayContains(list, assigntickets)
  }

  clickOnSubcategoryTab = async () => {
    await this.clickByLocator(this.subCatViewDetailTab)
  }

  assertVerifyDataInSubCat = async (expectedText: string) => {
    const actualText = await this.itemInSubCategoryTab.textContent()
    await this.assertTextEquals(actualText, expectedText)
  }

  clickOnEscalateTab = async () => {
    await this.clickByLocator(this.escalationViewDetailTab)
  }
  assertVerifyDataInEscalate = async (
    turnaroundtime: string,
    escalateto: string
  ) => {
    const list = await this.page.$$eval('.item-value', (elements) =>
      elements.map((el) => el.textContent)
    )
    await this.assertArrayContains(list, turnaroundtime)
    await this.assertArrayContains(list, escalateto)
  }

  editDetailsForCategory = async (
    SubCategoryeditname: string,
    escalateTime: string
  ) => {
    await this.scrollToBottomOfTable()
    await this.clickByLocator(this.editButton)
    await this.subCategoryInput.fill(SubCategoryeditname)
    await this.clickByLocator(this.addButton)
    await this.clickByLocator(this.escalationTab)
    await this.addEsclateTime(escalateTime)
    await this.clickByLocator(this.SaveButton)
  }

  assertToastMsg = async (expectedText: string) => {
    await this.assertElementHasText(
      this.page.locator('.toast-content'),
      expectedText
    )
  }


  fillCategoryWithoutSubCat = async (categoryName: string) => {
    await this.categoryInput.fill(categoryName)
  }
  selectManualAssignAllTime = async () => {
    await this.clickByLocator(this.manualAssignRadioButton)
    await this.verifyManualRadioButtonIsChecked()
    await this.clickByLocator(this.buttonInAddCat)
  }

  verifyManualRadioButtonIsChecked = async () => {
    await this.assertElementChecked(this.manualAssignRadioButton)
  }



 clickViewDetailsWithoutSubCat = async (roleName: string = HelpdesksetupData.helpdeskSetup.testCategory.newCatName) => {
    // Click directly on the View Details text in the same row as the role
    await this.roleRow
      .filter({ hasText: roleName })
      .getByText('View Details')
      .click()
  }


  assertVerifyDetailsWithoutSubCat = async (
    category: string,
    subcategory: string,
    department: string,
    role: string,
    assigntickets: string
  ) => {
    const list = await this.page.$$eval('.item-value', (elements) =>
      elements.map((el) => el.textContent)
    )
    await this.assertArrayContains(list, category)
    await this.assertArrayContains(list, subcategory)
    await this.assertArrayContains(list, department)
    await this.assertArrayContains(list, role)
    await this.assertArrayContains(list, assigntickets)
  }

  // quick filter
  searchFilter = async (type: string) => {
    await this.categorySearchBar.fill(type)
    await this.categorySearchBar.click()
  }

  clickOnCloseIcon = async () => {
    await this.page.locator(this.closeIcon).click()
  }

  verfiyCategoryCount = async (expectedCount: string, actualCount: number) => {
    await this.assertTextEquals(expectedCount, ` ${actualCount} categories `)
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

  filterforcategory = async (category: string, expectedCount: string) => {
    await this.clickByLocator(this.categoryFilterIcon)
    await this.singleSelectDrop(this.page, this.catDrop, category)
    await this.clickByLocator(this.filterApplyButton)
    await this.scrollToBottomOfTable()
    const catlist = await this.categoryInTable.allTextContents()
    let listLength = catlist.length
    await this.assertArrayContains(
      catlist,
      HelpdesksetupData.helpdeskSetup.quickFilter.quickFilterCatPlacefolder.category1
    )
    await this.assertArrayNotContains(
      catlist,
      HelpdesksetupData.helpdeskSetup.quickFilter.quickFilterCatPlacefolder.category2
    )
    await this.verifySearchCount(listLength, expectedCount)
  }
  resetCatfilter = async () => {
    await this.clickByLocator(this.categoryFilterIcon)
    await this.clickByLocator(this.filterResetButton)
    await this.clickByLocator(this.filterApplyButton)
  }

  filterforSupervisor = async (Supervisor: string[], expectedCount: string) => {
    await this.clickByLocator(this.categoryFilterIcon)
    await this.multiSelectDropDown(this.page, 'Supervisor', Supervisor, true)
    await this.clickByLocator(this.filterApplyButton)
    await this.scrollToBottomOfTable()
    const suplist = await this.categoryInTable.allTextContents()
    let supcount = suplist.length
    await this.verifySearchCount(supcount, expectedCount)
  }

  resetSupervisorfilter = async () => {
    await this.clickByLocator(this.categoryFilterIcon)
    await this.clickByLocator(this.filterResetButton)
    await this.clickByLocator(this.filterApplyButton)
  }

  filterforservisestaff = async (
    Servicestaff: string[],
    expectedCount: string
  ) => {
    await this.clickByLocator(this.categoryFilterIcon)
    await this.multiSelectDropDown(
      this.page,
      'Service Staff',
      Servicestaff,
      true
    )
    await this.clickByLocator(this.filterApplyButton)
    await this.scrollToBottomOfTable()
    const servicelist = await this.categoryInTable.allTextContents()
    let servicecount = servicelist.length
    await this.verifySearchCount(servicecount, expectedCount)
  }

  resetServiceStafffilter = async () => {
    await this.clickByLocator(this.categoryFilterIcon)
    await this.clickByLocator(this.filterResetButton)
    await this.clickByLocator(this.filterApplyButton)
  }

  applyingmultiplefilters = async (
    newcategoryname: string,
    newsupervisorname: string[],
    newservicestaffname: string[],
    expectedCount: string
  ) => {
    await this.clickByLocator(this.categoryFilterIcon)
    await this.singleSelectDrop(this.page, this.catDrop, newcategoryname)
    await this.multiSelectDropDown(
      this.page,
      'Supervisor',
      newsupervisorname,
      true
    )
    await this.multiSelectDropDown(
      this.page,
      'Service Staff',
      newservicestaffname,
      true
    )
    await this.clickByLocator(this.filterApplyButton)
    await this.scrollToBottomOfTable()
    await this.waitForContentLoad(this.page)
    const totalSubjects = await this.categoryInTable.allTextContents()
    let count = totalSubjects.length
    await this.verifySearchCount(count, expectedCount)
  }

  applyingoverallreset = async () => {
    await this.clickByLocator(this.categoryFilterIcon)
    await this.clickByLocator(this.filterResetButton)
    await this.clickByLocator(this.filterApplyButton)
  }

  // Error handling
  assertErrorTextCheck = async (errorText: string) => {
    const text = await this.errorMessage.textContent()
    await this.assertTextEquals(errorText, text || '')
  }

  getLocatorByTextForError = (
    page: any,
    label: string,
    baseLocator: string
  ) => {
    let locator = page
      .locator('.maintab-component-text', { hasText: label })
      .locator('..')
      .locator(baseLocator)
    return locator
  }

  async getErrorForField(fieldName: string): Promise<string> {
    const error = this.getLocatorByTextForError(
      this.page,
      fieldName,
      this.errorMsgVisible
    )
    return (await error.textContent()) || ''
  }

  verifyFieldError = async (fieldName: string, expectedError: string) => {
    const error = await this.getErrorForField(fieldName)
    await this.assertTrue(error === expectedError)
  }

  verifyErrorMsgForCategory = async () => {
    await this.assertElementVisible(this.errorMsgForCategory)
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

  // download

  Opendownload = async () => {
    await this.clickByLocator(this.downloadIcon)
  }

  verifyListAndDefaultSelection = async () => {
    await this.assertElementChecked(this.categoryCheckBox)

    const list = await this.checkBoxInDownloads.allTextContents()
    let listLength = list.length
    let expectedArray = [
      ' Category (Default) ',
      ' Date Created ',
      ' Sub-categories ',
      ' Open Tickets ',
      ' Escalation Levels ',
      ' Supervisor Department ',
      ' Service Staff Department ',
      ' Supervisor Role ',
      ' Service Staff Role ',
      ' Assign Tickets ',
      ' Added By '
    ]

    await this.assertArraysEqual(list, expectedArray)
    await this.clickByLocator(this.NextButton)
  }

  getFileName = async () => {
    let value = await this.fileName.getAttribute('placeholder')
    return value as string
  }
  async downloadSetupFile(fileName: string) {
    await this.assertElementVisible(this.xlsFile)
    await this.assertElementVisible(this.csvFile)
    await this.downloadFile(this.page, ' Download ', fileName)
  }

  SelectDeleteandCancelButton = async () => {
    await this.page.locator(this.deleteIcon).click()
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.CANCEL })
      .click()
  }
}
