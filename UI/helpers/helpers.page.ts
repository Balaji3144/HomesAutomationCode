import { Page, Locator, BrowserContext } from '@playwright/test'
import { MainPage } from '@utils/common-utils'
import {
  BUTTON_TEXT,
  LIMITS,
  TOASTS,
  VALIDATIONS_ERROR_MESSAGES
} from '@constants'

export class HelpersPage extends MainPage {
  readonly context: BrowserContext
  readonly helperCardName: Locator
  readonly addHelperButton: Locator
  readonly subHeading: Locator
  readonly ReviewHelperName: Locator
  readonly ReviewHelperDesignation: Locator
  readonly editItem: Locator
  readonly blueButton: Locator
  readonly profilePhotoError: Locator
  readonly helpersWrapper: Locator
  readonly MultiSelectDropDown: Locator
  readonly contactCard: Locator

  // Test data properties
  moduleName: string
  addHelper: {
    readonly service: string
    readonly selectedService: string
    readonly Organisation: string
    readonly Fullname: string
    readonly phoneNumber: string
    readonly email: string
    readonly dupEmail: string
    readonly vehicleType: string
    readonly vehicleTypeNone: string
    readonly languages: string[]
    readonly KYC: {
      readonly aadhar: string
      readonly driving: string
      readonly pancard: string
    }
  }
  openhelper: {
    readonly Fullname: string
    readonly type: string
    readonly helperID: string
  }
  editHelper: {
    readonly service: string
    readonly Organisation: string
    readonly Fullname: string
    readonly phoneNumber: string
    readonly email: string
    readonly vehicleType: string
    readonly VehicleNumber: string
  }
  searchHelper: {
    readonly name: string
    readonly dummyname: string
    readonly EmployeeID: string
    readonly phonenumber: string
  }
  filter: {
    readonly dropdown: {
      readonly service1: string
      readonly service2: string
      readonly service3: string
    }
    readonly placeholders: {
      readonly service1: string
      readonly service2: string
      readonly service3: string
    }
    readonly organisation1: string
    readonly organisation2: string
  }
  toolTips: string[]

  constructor(page: Page, context: BrowserContext) {
    super(page)
    this.page = page
    this.context = context

    // Initialize test data
    this.moduleName = 'Helpers'
    this.addHelper = {
      service: 'Plumber',
      selectedService: ' Plumber ',
      Organisation: 'Springs Helpers',
      Fullname: 'Automation',
      phoneNumber: '8888888888',
      email: 'nithin@gmail.com',
      dupEmail: 'sai@gmail.com',
      vehicleType: 'Bike',
      vehicleTypeNone: 'None',
      languages: [' English ', ' Telugu '],
      KYC: {
        aadhar: 'Adhaar Card',
        driving: 'Driving License',
        pancard: 'PAN Card'
      }
    }
    this.openhelper = {
      Fullname: 'sai',
      type: 'Nurse',
      helperID: '10085'
    }
    this.editHelper = {
      service: 'Maid',
      Organisation: 'Springs Helpers',
      Fullname: 'AAutomation',
      phoneNumber: '8888888880',
      email: 'aautomation@gmail.com',
      vehicleType: 'Car',
      VehicleNumber: 'AP69TS6969'
    }
    this.searchHelper = {
      name: 'sai',
      dummyname: 'dummy',
      EmployeeID: '10085',
      phonenumber: '6789293299'
    }
    this.filter = {
      dropdown: {
        service1: 'Plumber',
        service2: 'Maid',
        service3: 'Cook'
      },
      placeholders: {
        service1: ' Plumber ',
        service2: ' Maid ',
        service3: ' Cook '
      },
      organisation1: 'ASBL',
      organisation2: 'Springs Helpers'
    }
    this.toolTips = [
      'Input must contain characters only, numbers and special characters are not allowed. Spaces are allowed in the input except at beginning'
    ]

    this.helperCardName = page.locator('.contact-info .contact-name')
    this.addHelperButton = page.locator('.button-base.primary', {
      hasText: ' Add Helper '
    })
    this.subHeading = page.locator('.sub-heading')
    this.ReviewHelperName = page.locator('.contact-name')
    this.ReviewHelperDesignation = page.locator('.contact-designation')
    this.editItem = page.locator('.edit-item')
    this.profilePhotoError = page.locator('.profile-label.error-label')
    this.helpersWrapper = page.locator('.helpers-wrapper')
    this.MultiSelectDropDown = page.locator('.select-container .select-value')
    this.contactCard = page.locator('.contact-card')
  }

  helperNameCheck = async () => {
    await this.isElementVisible(
      this.page,
      `this.helperCardName:has-text("${this.openhelper.Fullname}")`
    )
  }

  clickAddHelper = async () => {
    await this.addHelperButton.click()
  }

  fillService = async (service: string) => {
    await this.singleSelect(this.page, 'Type of Service*', service)
  }

  fillOrganisation = async (organisation: string) => {
    await this.singleSelect(this.page, 'Organization Name*', organisation)
  }

  fillName = async (Fullname: string) => {
    const name = await this.getLocatorByLabel(
      this.page,
      'Full Name',
      this.inputField
    )
    await name.fill(Fullname)
  }

  fillLanguages = async () => {
    await this.multiSelectDropDown(
      this.page,
      'Languages*',
      this.addHelper.languages
    )
  }

  fillGender = async () => {
    await this.page
      .locator(this.radioButton, { hasText: ' Female ' })
      .locator('input[type="radio"]')
      .check()
  }

  fillPhoneNumber = async (phoneNumber: string) => {
    const number = await this.getLocatorByLabel(
      this.page,
      'Phone*',
      this.phoneNumberInput
    )
    await number.fill(phoneNumber)
  }

  uploadKycDocument = async () => {
    await this.page.locator(this.plusIcon).click()
    await this.singleSelect(
      this.page,
      'Select Document Type',
      this.addHelper.KYC.aadhar
    )
    await this.uploadFile(this.page, 'aadhaar-card.pdf', this.fileDrop)
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.SAVE })
      .nth(0)
      .click()
  }
  addHelperStep1 = async () => {
    await this.clickAddHelper()
    await this.fillService(this.addHelper.service)
    await this.fillOrganisation(this.addHelper.Organisation)
    await this.fillName(this.addHelper.Fullname)
    await this.fillLanguages()
    await this.fillGender()
    await this.fillPhoneNumber(this.addHelper.phoneNumber)
    await this.uploadKycDocument()
    await this.waitForContentLoad(this.page)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.NEXT }).click()
  }

  addHelperStep2 = async () => {
    await this.subHeading.filter({
      hasText: 'Upload related documents. This step is optional.'
    })
    await this.page.locator(this.plusIcon).click()
    await this.page.locator(this.dialogHeader, {
      hasText: 'Upload Additional Documents'
    })
    await this.uploadFile(this.page, 'voter-id.pdf', this.fileDrop)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.SAVE }).click()
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.NEXT }).click()
  }

  assertHelperName = async () => {
    await this.assertTextEquals(
      this.addHelper.Fullname,
      (await this.ReviewHelperName.textContent()) || ''
    )
  }

  assertHelperDesignation = async () => {
    await this.assertTextEquals(
      this.addHelper.service,
      (await this.ReviewHelperDesignation.textContent()) || ''
    )
  }

  addHelperStep3 = async () => {
    await this.assertHelperName()
    await this.assertHelperDesignation()
    await this.page.locator(this.button, { hasText: 'Add Helper' }).click()
    await this.page.locator(this.dialogTitle, {
      hasText: 'Employee ID'
    })
    await this.page.locator(this.closeIcon).click()
    await this.waitForContentLoad(this.page)
    await this.isElementVisible(
      this.page,
      `this.helperCardName:has-text("${this.addHelper.Fullname}")`
    )
  }

  openAadharCard = async () => {
    await this.page.locator(this.eyeIcon).nth(1).click()
    await this.page.getByText('Download').click()
  }

  downloadAndverify = async (fileName: string) => {
    await this.downloadFile(this.page, 'Download', `${fileName}+downloaded.pdf`)
    const comparisonResult = await this.comparePDF(
      this.page,
      `${fileName}+downloaded.pdf`,
      fileName
    )
    await this.assertTextEquals(comparisonResult.status, 'passed')
  }

  closeDialog = async () => {
    await this.page.locator(this.closeIcon).nth(0).click()
  }

  clickEditHelper = async () => {
    await this.page.locator(this.editIcon).click()
  }

  fillEmail = async (email: string) => {
    const mail = await this.getLocatorByLabel(
      this.page,
      'Email',
      this.inputField
    )
    await mail.fill(email)
  }

  fillVehicleType = async (vehicleType: string) => {
    await this.singleSelect(this.page, 'Choose Vehicle Type', vehicleType)
  }

  fillVehicleNumber = async (vehicleNumber: string) => {
    const number = await this.getLocatorByLabel(
      this.page,
      'Vehicle Number*',
      this.inputField
    )
    await number.fill(vehicleNumber)
  }

  editKycDocument = async () => {
    await this.page.locator(this.retryIcon).nth(1).click()
    await this.singleSelect(
      this.page,
      'Select Document Type',
      this.addHelper.KYC.driving
    )
    await this.page.locator(this.deleteIcon).click()
    await this.uploadFile(this.page, 'voter-id.pdf', this.fileDrop)
    await this.page.waitForTimeout(2000)
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.SAVE })
      .nth(1)
      .click()
  }

  editHelperStep1 = async () => {
    await this.fillService(this.editHelper.service)
    await this.fillName(this.editHelper.Fullname)
    await this.fillPhoneNumber(this.editHelper.phoneNumber)
    await this.fillEmail(this.editHelper.email)
    await this.fillVehicleType(this.editHelper.vehicleType)
    await this.fillVehicleNumber(this.editHelper.VehicleNumber)
    await this.editKycDocument()
  }

  assertHeadingText = async (headingText: string) => {
    await this.assertTextEquals(
      headingText,
      (await this.page.locator(this.headingText).textContent()) || ''
    )
  }

  editHelperStep2 = async () => {
    await this.editItem.filter({ hasText: 'Documents' }).click()
    await this.page.locator(this.plusIcon).click()
    await this.uploadFile(this.page, 'voter-id.pdf', this.fileDrop)
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.SAVE })
      .nth(1)
      .click()
    await this.waitForContentLoad(this.page)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.SAVE }).click()
    const toastError = await this.getToastText(this.page)
    await this.assertTextEquals(toastError, ' ' + TOASTS.CHANGES_SAVED + ' ')
    await this.waitForContentLoad(this.page)
    await this.isElementVisible(
      this.page,
      `this.helperCardName:has-text("${this.editHelper.Fullname}")`
    )
  }

  verifyKycDocument = async () => {
    await this.page.locator(this.eyeIcon).nth(1).click()
    await this.page.getByText('Download').click()
    await this.downloadAndverify('voter-id')
    await this.closeDialog()
  }

  warningDialog = async () => {
    await this.clickEditHelper()
    await this.fillName(this.editHelper.Fullname)
    await this.page.locator(this.leftbackIcon).click()
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.DISCARD })
      .click()
  }

  deleteHelper = async () => {
    await this.page.locator(this.deleteIcon).click()
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.DELETE })
      .click()
    await this.waitForContentLoad(this.page)
    const toastError = await this.getToastText(this.page)
    await this.assertTextEquals(
      toastError,
      ' ' + TOASTS.DELETED + ' ' + `'${this.editHelper.Fullname}'` + ' '
    )
    await this.waitForContentLoad(this.page)
    await this.isElementVisible(
      this.page,
      `this.helperCardName:has-text("${this.editHelper.Fullname}")`
    )
  }

  deleteAndCancel = async () => {
    await this.page.locator(this.deleteIcon).click()
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.CANCEL })
      .click()
    await this.waitForContentLoad(this.page)
  }

  vehicleNumbervisible = async () => {
    await this.clickAddHelper()
    await this.singleSelect(
      this.page,
      'Choose Vehicle Type',
      this.addHelper.vehicleType
    )
    await this.page.getByText('Vehicle Number*')
    await this.fillVehicleNumber(this.editHelper.VehicleNumber)
    await this.page.locator(this.broomIcon).click()
  }

  assertCount = async (expected: number, received: number) => {
    await this.assertTextEquals(expected.toString(), received.toString())
  }

  fullNameLength = async () => {
    await this.clickAddHelper()
    await this.fillName(LIMITS.CHAR_LENGTH_50)
    const namelen = await this.page.locator(this.inputField).nth(0).inputValue()
    await this.assertCount(50, namelen.length)
  }

  clickNext = async () => {
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.NEXT }).click()
  }

  errorMessageCount = async (count: number) => {
    const arr = await this.page.$$(this.errorMsgVisible)
    await this.assertCount(count, arr.length)
  }

  TooltipTextContainer = async (page) => {
    const tooltipsCount = await page.$$eval(
      this.inputwarningIcon,
      (elements) => elements.length
    )
    console.log(tooltipsCount)
    const content: string[] = []
    for (let i = 0; i < tooltipsCount; i++) {
      await page.locator(this.inputwarningIcon).nth(i).hover()
      await page.locator('.mdc-tooltip').waitFor({ state: 'visible' })
      const data = await page.locator('.mdc-tooltip').textContent()
      content.push(data)
    }
    return content
  }
  verifyTooltips = async () => {
    const data = await this.TooltipTextContainer(this.page)
    for (let i = 0; i < data.length; i++) {
      await this.assertTextEquals(this.toolTips[i], data[i])
    }
  }
  verifyDropDownError = async (label: string, selectedOption: string) => {
    await this.singleSelect(this.page, label, selectedOption)
  }

  ErrorMessage = async (expectedText: string) => {
    const text = await this.page.locator(this.errorMsgVisible).textContent()
    await this.assertTextEquals(expectedText, text || '')
  }

  invalidCase = async () => {
    await this.fillName('   ')
    await this.fillPhoneNumber('1234')
    await this.fillEmail('saisai')
  }

  uploadProfilePhoto = async (photo: string) => {
    await this.uploadFile(this.page, photo, this.profilePhoto)
    await this.profilePhotoError.waitFor({ state: 'visible' })
    const text = await this.profilePhotoError.textContent()
    await this.assertTextEquals('Check the file size and format.', text || '')
  }

  documentMandatoryError = async () => {
    await this.page.locator(this.plusIcon).click()
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.SAVE }).click()
    await this.page.locator(this.errorMsgVisible).waitFor({ state: 'visible' })
    const text = await this.page.locator(this.errorMsgVisible).textContent()
    await this.assertTextEquals(
      VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY,
      text || ''
    )
  }

  emailDuplicateError = async () => {
    await this.fillEmail(this.addHelper.dupEmail)
    await this.page.getByPlaceholder('Full name').click()
    const text = await this.page.locator(this.errorMsgVisible).textContent()
    await this.assertTextEquals(
      VALIDATIONS_ERROR_MESSAGES.DUPLICATE_EMAIL,
      text || ''
    )
  }

  kycDeletion = async () => {
    await this.page.locator(this.plusIcon).click()
    await this.singleSelect(
      this.page,
      'Select Document Type',
      this.addHelper.KYC.pancard
    )
    await this.uploadFile(this.page, 'voter-id.pdf', this.fileDrop)
    await this.page.locator(this.deleteIcon).click()
    await this.closeDialog()
  }

  dragAndDropFiles = async () => {
    await this.page.locator(this.retryIcon).nth(1).click()
    await this.page.locator(this.deleteIcon).click()
    await this.dragAndDrop(this.page, this.fileDrop, 'pdf', 'staff-id-card.pdf')
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.SAVE })
      .nth(1)
      .click()
    await this.waitForContentLoad(this.page)
    await this.isElementVisible(
      this.page,
      `this.helperCardName:has-text("${this.editHelper.Fullname}")`
    )
  }

  totalCountOfHelpers = async () => {
    const total = await this.page.$$('.contact-card')
    return total.length
  }

  toolbarTextValue = async () => {
    const text = await this.page.locator(this.toolbarText).textContent()
    return text
  }

  assertTotalHelpers = async (total: number, hcount: string) => {
    await this.assertTextEquals(` ${total} helpers `, hcount || '')
  }

  totalHelpers = async () => {
    await this.helpersWrapper.waitFor({ state: 'visible' })
    const total = await this.totalCountOfHelpers()
    const hcount = await this.toolbarTextValue()
    console.log(total, hcount)
    await this.assertTotalHelpers(total, hcount || '')
  }

  searchByHelperName = async (helperName: string) => {
    const total = await this.totalCountOfHelpers()
    await this.page.locator(this.searchBar).fill(helperName)
    await this.waitForContentLoad(this.page)
    const hcount = await this.toolbarTextValue()
    await this.assertTextEquals(` 1 of ${total} results `, hcount || '')
    await this.page.locator(this.searchBar).clear()
    await this.waitForContentLoad(this.page)
  }

  searchByEmployeeID = async (employeeID: string) => {
    await this.waitForContentLoad(this.page)
    const total = await this.totalCountOfHelpers()
    await this.page.locator(this.searchBar).fill(employeeID)
    await this.waitForContentLoad(this.page)
    const hcount = await this.toolbarTextValue()
    await this.assertTextEquals(` 1 of ${total} results `, hcount || '')
    await this.page.locator(this.searchBar).clear()
  }

  searchByPhoneNumber = async (phoneNumber: string) => {
    await this.waitForContentLoad(this.page)
    const total = await this.totalCountOfHelpers()
    await this.page.locator(this.searchBar).fill(phoneNumber)
    await this.waitForContentLoad(this.page)
    const hcount = await this.toolbarTextValue()
    await this.assertTextEquals(` 1 of ${total} results `, hcount || '')
    await this.page.locator(this.searchBar).clear()
    await this.waitForContentLoad(this.page)
  }

  searchByDummyName = async (dummyName: string) => {
    const total = await this.totalCountOfHelpers()
    await this.waitForContentLoad(this.page)
    await this.page.locator(this.searchBar).fill(dummyName)
    await this.waitForContentLoad(this.page)
    const hcount = await this.toolbarTextValue()
    console.log(hcount, total)
    await this.assertTextEquals(` 0 of ${total} results `, hcount || '')
    await this.page.locator(this.searchBar).clear()
  }

  applyFilter = async (label: string, selectedOptions: string[]) => {
    await this.page.locator(this.filterIcon).click()
    await this.multiSelectDropDown(this.page, label, selectedOptions, true)
  }

  clickApply = async () => {
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.APPLY })
      .nth(0)
      .click()
    await this.waitForContentLoad(this.page)
  }

  assertContain = async (list: (string | null)[], expected: string) => {
    await this.assertArrayContains(list, expected)
  }

  assertNotContain = async (list: (string | null)[], expected: string) => {
    await this.assertArrayNotContains(list, expected)
  }

  helperListVisible = async () => {
    await this.helpersWrapper.waitFor({ state: 'visible' })
    const list: (string | null)[] = await this.page.$$eval(
      '.contact-card-list .contact-designation',
      (elements) => elements.map((el) => el.textContent)
    )
    console.log(list)
    await this.assertContain(list, this.filter.dropdown.service1)
    await this.assertContain(list, this.filter.dropdown.service2)
    await this.assertNotContain(list, this.filter.dropdown.service3)
  }

  resetServiceFilter = async () => {
    await this.waitForContentLoad(this.page)
    await this.page.locator(this.filterIcon).click()
    await this.page.locator(this.resetMultiSelect).nth(0).click()
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.APPLY }).click()
    await this.helperListVisible()
  }

  resetOrganisationFilter = async () => {
    await this.waitForContentLoad(this.page)
    await this.page.locator(this.filterIcon).click()
    await this.page.locator(this.resetMultiSelect).nth(1).click()
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.APPLY }).click()
  }

  openAndCloseFilter = async () => {
    await this.page.locator(this.filterIcon).click()
    await this.clickApply()
  }

  assertBothFilters = async () => {
    await this.page.locator('.helpers-wrapper').waitFor({ state: 'visible' })
    const list = await this.page.$$eval(
      '.contact-card-list .contact-designation',
      (elements) => elements.map((el) => el.textContent)
    )
    await this.assertArrayContains(list, this.filter.dropdown.service2)
    await this.assertArrayNotContains(list, this.filter.dropdown.service3)
  }

  resetAllFilter = async () => {
    await this.page.locator(this.filterIcon).click()
    await this.page.locator(this.resetAllFilters).click()
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.APPLY }).click()
  }

  ServiceFilterPlaceholder = async (option: string[], expectedText: string) => {
    await this.page.locator(this.filterIcon).click()
    await this.multiSelectDropDown(this.page, 'Service', option, true)
    const text = await this.MultiSelectDropDown.nth(0).textContent()
    await this.assertTextEquals(expectedText, text || '')
    await this.clickApply()
  }

  OrganisationFilterPlaceholder = async () => {
    await this.page.locator(this.filterIcon).click()
    await this.singleSelect(
      this.page,
      'Organization',
      this.filter.dropdown.service2,
      true
    )
    await this.page.locator(this.selectedDropdownValue).nth(0).click()
    const text = await this.page
      .locator(this.selectedDropdownValue)
      .nth(0)
      .textContent()
    await this.assertTextEquals(this.filter.placeholders.service1, text || '')
  }

  ServicesFilter = async () => {
    await this.helpersWrapper.waitFor({ state: 'visible' })
    const list: (string | null)[] = await this.page.$$eval(
      '.contact-card-list .contact-designation',
      (elements) => elements.map((el) => el.textContent)
    )
    console.log(list)
    await this.assertContain(list, this.filter.dropdown.service3)
  }

  helpersList = async () => {
    return await this.page.$$eval(
      '.contact-card-list .contact-designation',
      (elements) => elements.map((el) => el.textContent)
    )
  }

  assertToolbarText = async (
    list: (string | null)[],
    hcount: string,
    total: string
  ) => {
    await this.assertTextEquals(
      ` ${list.length} of ${total} results `,
      hcount || ''
    )
  }

  filteredDataCount = async (total: number) => {
    const list = await this.helpersList()
    const hcount = await this.toolbarTextValue()
    console.log(list.length, total, hcount)
    await this.assertTextEquals(
      ` ${list.length} of ${total} results `,
      hcount || ''
    )
  }

  SortByID = async () => {
    await this.contactCard.nth(0).click()
    await this.waitForContentLoad(this.page)
    const helperOneID: number = Number(
      await this.page.locator('.label-text').nth(0).textContent()
    )
    await this.contactCard.nth(1).click()
    const helperTwoID: number = Number(
      await this.page.locator('.label-text').nth(0).textContent()
    )
    console.log(helperTwoID, helperOneID)
    await this.assertGreaterThan(helperTwoID, helperOneID)
  }

  assertHelperList = async (helpersList: (string | null)[]) => {
    await this.assertArraysEqual(helpersList, helpersList.sort())
  }

  assertSortByName = async () => {
    const helpersList: (string | null)[] = await this.page.$$eval(
      '.contact-card-list .contact-name',
      (elements) => elements.map((el) => el.textContent)
    )
    await this.assertHelperList(helpersList)
  }

  projectSpecificHelper = async () => {
    await this.page.locator(this.searchBar).fill(this.openhelper.Fullname)
    const text = await this.page.locator(this.headingText).nth(1).textContent()
    await this.assertTextEquals('No results found', text || '')
  }

  searchBarInput = async (searchText: string) => {
    await this.page.locator(this.searchBar).fill(searchText)
    await this.waitForContentLoad(this.page)
  }

  openDropdown = async (page, label: string, fromFilter: boolean = false) => {
    let dropDown
    if (fromFilter) {
      dropDown = await this.getLocatorByFilterLabel(page, label, this.dropDown)
    } else {
      dropDown = await this.getLocatorByLabel(page, label, this.dropDown)
    }
    await dropDown.click()
    const optionsList = page.locator('.options-wrapper')
    await this.assertElementVisible(optionsList)
  }

  closeDropdown = async (page, label: string, fromFilter: boolean = false) => {
    let dropDown
    if (fromFilter) {
      dropDown = await this.getLocatorByFilterLabel(page, label, this.dropDown)
    } else {
      dropDown = await this.getLocatorByLabel(page, label, this.dropDown)
    }
    dropDown.click()
  }
}
