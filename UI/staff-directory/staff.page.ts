import {
  BUTTON_TEXT,
  ERROR_TOOLTIPS,
  INVALID_INPUTS,
  LIMITS,
  VALIDATIONS_ERROR_MESSAGES
} from '@constants'
import { Page, Locator, BrowserContext } from '@playwright/test'
import { MainPage } from '@utils/common-utils'

export class StaffPage extends MainPage {
  readonly context: BrowserContext
  readonly addStaffButton: Locator
  readonly subHeading: Locator
  readonly dayButton: Locator
  readonly editItem: Locator
  readonly dialogButton: Locator
  readonly errorLabel: Locator
  readonly staffName: Locator
  readonly contactSummary: Locator
  readonly staffWrapper: Locator
  readonly datePickerInput: Locator
  readonly sub: Locator

  moduleName: string
  addStaff1: {
    readonly phoneNumber: string
    readonly Fullname: string
    readonly email: string
    readonly vehicleType: string
    readonly vehicleNumber: string
    readonly documentType: string
    readonly organisation: string
    readonly department: string
    readonly role: string
    readonly accountType: string
    readonly UPI_ID: string
    readonly designation: string
    readonly securePermission: string
  }
  addStaff2: {
    readonly phoneNumber: string
    readonly Fullname: string
    readonly email: string
    readonly vehicleType: string
    readonly vehicleNumber: string
    readonly documentType: string
    readonly organisation: string
    readonly department: string
    readonly role: string
    readonly accountType: string
    readonly accountName: string
    readonly accountNumber: string
    readonly IFSC: string
    readonly bankName: string
    readonly branch: string
    readonly designation: string
    readonly securePermission: string
    readonly managePermission: string
  }
  openStaff: {
    readonly Fullname: string
    readonly designation: string
    readonly empCode: number
  }
  editStaff: {
    readonly phoneNumber: string
    readonly Fullname: string
    readonly email: string
    readonly vehicleType: string
    readonly vehicleNumber: string
    readonly documentType: string
    readonly organisation: string
    readonly UPI_ID: string
    readonly department: string
    readonly role: string
  }
  readonly US_Number: string
  readonly datePickerFilters: string[]
  readonly year: string
  readonly month: string
  readonly monthAfterShift: string
  readonly joiningDate: string
  readonly empID: string

  constructor(page: Page, context: BrowserContext) {
    super(page)
    this.page = page
    this.context = context

    this.moduleName = 'Staff Directory'
    ;((this.addStaff1 = {
      phoneNumber: '8888888888',
      Fullname: 'A Automation',
      email: 'aautomation@gmail.com',
      vehicleType: ' Bike ',
      vehicleNumber: 'TG01AB1234',
      documentType: 'Adhaar Card',
      organisation: 'ASBL',
      department: 'Helpdesk Automation',
      role: 'Tester',
      accountType: 'UPI',
      UPI_ID: '9402033023@axl',
      designation: 'Tester (Helpdesk Automation)',
      securePermission: ' Security Guard '
    }),
      (this.addStaff2 = {
        phoneNumber: '8888899999',
        Fullname: 'A Automation',
        email: 'bautomation@gmail.com',
        vehicleType: ' Car ',
        vehicleNumber: 'TG01AB1084',
        documentType: 'Passport',
        organisation: 'ASBL',
        department: 'Helpdesk Automation',
        role: 'Tester',
        accountType: 'Bank Account',
        accountName: 'Bautomation',
        accountNumber: '123123123123123123',
        IFSC: 'HDFC0111234',
        bankName: 'SBI',
        branch: 'Gachibowli',
        designation: 'Tester (Helpdesk Automation)',
        securePermission: ' Security Guard ',
        managePermission: ' Advance Access '
      }),
      (this.openStaff = {
        Fullname: 'nani',
        designation: 'shifts (Facility management)',
        empCode: 20013
      }),
      (this.editStaff = {
        phoneNumber: '9999999000',
        Fullname: 'Aaatomation',
        email: 'automation@gmail.com',
        vehicleType: ' Car ',
        vehicleNumber: 'AP34DS4554',
        documentType: 'Pan Card',
        organisation: 'None',
        UPI_ID: '8493023029@ybl',
        department: 'Testing Department',
        role: 'Testing Role'
      }))
    this.US_Number = '2129393049'
    this.addStaffButton = page.locator('.button-base', {
      hasText: ' Add Staff '
    })
    this.datePickerFilters = ['Quick Select', 'Specific Range', 'Month/Year']
    this.year = '2026'
    this.month = 'January'
    this.monthAfterShift = 'JAN 2026'
    this.joiningDate = ' Joining Date '
    this.empID = '20002'

    this.subHeading = page.locator('.sub-heading')
    this.dayButton = page.locator('.day')
    this.editItem = page.locator('.edit-item')
    this.dialogButton = page.locator('.dialog-wrapper .button-base.primary')
    this.errorLabel = page.locator('.error-label')
    this.staffName = page.locator('.contact-name')
    this.contactSummary = page.locator('.contact-summary')
    this.staffWrapper = page.locator('.staff-wrapper')
    this.datePickerInput = page.locator('.mat-datepicker-input')
    this.sub = page.locator('.from-date .sub')
  }

  clickAddStaff = async () => {
    await this.addStaffButton.click()
  }

  uploadProfilePhoto = async (photo: string) => {
    await this.uploadFile(this.page, photo, '.profile-input')
  }
  fillPhoneNumber = async (phoneNumber: string) => {
    let number = await this.getLocatorByLabel(
      this.page,
      'Phone*',
      this.phoneNumberInput
    )
    await number.fill(phoneNumber)
  }
  fillFullName = async (Fullname: string) => {
    let name = await this.getLocatorByLabel(
      this.page,
      'Full Name*',
      this.inputField
    )
    await name.fill(Fullname)
  }
  fillGender = async (gender: string) => {
    await this.page
      .locator(this.radioButton, { hasText: gender })
      .locator('input[type="radio"]')
      .check()
  }
  fillEmail = async (mail: string) => {
    let email = await this.getLocatorByLabel(
      this.page,
      'Email',
      this.inputField
    )
    await email.fill(mail)
  }
  fillVehicleType = async (vehicleType: string) => {
    await this.singleSelect(this.page, 'Choose Vehicle Type', vehicleType)
  }
  fillVehicleNumber = async (vehicleNumber: string) => {
    let number = await this.getLocatorByLabel(
      this.page,
      'Vehicle Number*',
      this.inputField
    )
    await number.fill(vehicleNumber)
  }
  uploadKycDocument = async (documentType: string) => {
    await this.page.locator(this.plusIcon).click()
    await this.singleSelect(this.page, 'Select Document Type', documentType)
    await this.uploadFile(this.page, 'aadhaar-card.pdf', this.fileDrop)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.SAVE }).click()
  }

  clickNext = async () => {
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.NEXT }).click()
  }

  addAccountStaffStep1 = async () => {
    await this.clickAddStaff()
    await this.uploadProfilePhoto('test-image.jpg')
    await this.fillPhoneNumber(this.addStaff2.phoneNumber)
    await this.fillFullName(this.addStaff2.Fullname)
    await this.fillGender('Female')
    await this.fillEmail(this.addStaff2.email)
    await this.fillVehicleType(this.addStaff2.vehicleType)
    await this.fillVehicleNumber(this.addStaff2.vehicleNumber)
    await this.uploadKycDocument(this.addStaff2.documentType)
    await this.waitForContentLoad(this.page)
    await this.clickNext()
  }

  addUpiStaffStep1 = async () => {
    await this.clickAddStaff()
    await this.uploadProfilePhoto('test-image.jpg')
    await this.fillPhoneNumber(this.addStaff1.phoneNumber)
    await this.fillFullName(this.addStaff1.Fullname)
    await this.fillGender('Female')
    await this.fillEmail(this.addStaff1.email)
    await this.fillVehicleType(this.addStaff1.vehicleType)
    await this.fillVehicleNumber(this.addStaff1.vehicleNumber)
    await this.uploadKycDocument(this.addStaff1.documentType)
    await this.waitForContentLoad(this.page)
    await this.clickNext()
  }

  uploadAdditionalDocuments = async () => {
    await this.page.locator(this.plusIcon).click()
    await this.uploadFile(this.page, 'test-image.jpg', this.fileDrop)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.SAVE }).click()
    await this.clickNext()
  }

  addStaffStep2 = async () => {
    await this.uploadAdditionalDocuments()
    await this.clickNext()
  }

  fillOrganisation = async (organisation: string) => {
    await this.singleSelect(this.page, 'Organization*', organisation)
  }

  fillDepartment = async (department: string) => {
    await this.singleSelect(this.page, 'Department*', department)
  }
  fillRole = async (role: string) => {
    await this.singleSelect(this.page, 'Role*', role)
  }

  addStaffStep3 = async () => {
    await this.fillOrganisation(this.addStaff1.organisation)
    await this.fillDepartment(this.addStaff1.department)
    await this.waitForContentLoad(this.page)
    await this.fillRole(this.addStaff2.role)
    await this.clickNext()
  }

  addUpiStaffStep3 = async () => {
    await this.fillOrganisation(this.addStaff1.organisation)
    await this.fillDepartment(this.addStaff1.department)
    await this.waitForContentLoad(this.page)
    await this.fillRole(this.addStaff1.role)
    await this.clickNext()
  }

  fillShift = async (shift: string, nth: number = 0) => {
    await this.dayButton.filter({ hasText: shift }).nth(nth).click()
  }
  addStaffStep4 = async () => {
    await this.fillShift(' W ')
    await this.clickNext()
  }

  fillAccountType = async (accountType: string) => {
    await this.singleSelect(this.page, 'Account Type', accountType)
  }
  fillAccountName = async (accountName: string) => {
    const name = await this.getLocatorByLabel(
      this.page,
      'Beneficiary name*',
      this.inputField
    )
    await name.fill(accountName)
  }
  fillAccountNumber = async (accountNumber: string) => {
    const number = await this.getLocatorByLabel(
      this.page,
      'Account number*',
      this.inputField
    )
    await number.fill(accountNumber)
  }
  fillIFSC = async (IFSC: string) => {
    const ifsc = await this.getLocatorByLabel(
      this.page,
      'IFSC code*',
      this.inputField
    )
    await ifsc.fill(IFSC)
  }
  fillBankName = async (bankName: string) => {
    const bank = await this.getLocatorByLabel(
      this.page,
      'Bank Name*',
      this.inputField
    )
    await bank.fill(bankName)
  }
  fillBranch = async (branchname: string) => {
    const branch = await this.getLocatorByLabel(
      this.page,
      'Branch Name*',
      this.inputField
    )
    await branch.fill(branchname)
  }
  addStaffStep5 = async () => {
    await this.fillAccountType(this.addStaff2.accountType)
    await this.fillAccountName(this.addStaff2.accountName)
    await this.fillAccountNumber(this.addStaff2.accountNumber)
    await this.fillIFSC(this.addStaff2.IFSC)
    await this.fillBankName(this.addStaff2.bankName)
    await this.fillBranch(this.addStaff2.branch)
    await this.clickNext()
  }
  fillUpiId = async (upiId: string) => {
    const upi = await this.getLocatorByLabel(
      this.page,
      'UPI ID*',
      this.inputField
    )
    await upi.fill(upiId)
  }
  addUpiStaffStep5 = async () => {
    await this.fillAccountType(this.addStaff1.accountType)
    await this.fillUpiId(this.addStaff1.UPI_ID)
    await this.clickNext()
  }

  fillManagePermission = async (managePermission: string) => {
    await this.openDropdown(this.page, ' No Access ')
    await this.selectOption(this.page, managePermission)
  }

  fillSecurePermission = async (securePermission: string) => {
    await this.openDropdown(this.page, ' Security Guard ')
    await this.selectOption(this.page, securePermission)
  }

  openDropdown = async (page, placeholder: string) => {
    await page.locator(this.dropDown, { hasText: placeholder }).click()
    await this.assertElementVisible(page.locator('.options-wrapper'))
    await this.waitForContentLoad(page)
  }

  selectOption = async (page, selectedOption: string) => {
    const option = page
      .locator(`.item-leading > .item-name:has-text("${selectedOption}")`)
      .first()
    await option.click()
  }

  addStaffStep6 = async () => {
    await this.fillManagePermission(this.addStaff2.managePermission)
    await this.clickNext()
  }

  addUpiStaffStep6 = async () => {
    await this.fillSecurePermission(this.addStaff1.securePermission)
    await this.clickNext()
  }

  assertContactName = async (name: string) => {
    await this.waitForContentLoad(this.page)
    await this.page.waitForTimeout(4000)
    await this.assertTextEquals(
      name,
      await this.page.locator('.contact-name').textContent()
    )
  }
  assertDesignation = async (designation: string) => {
    await this.assertTextEquals(
      designation,
      await this.page.locator('.contact-designation').textContent()
    )
  }

  addStaffStep7 = async () => {
    await this.assertContactName(this.addStaff2.Fullname)
    await this.assertDesignation(this.addStaff2.designation)
    await this.page.locator(this.button, { hasText: ' Add Staff ' }).click()
    await this.page.waitForSelector(this.dialogTitle, {
      hasText: ' Employee ID '
    })
    await this.page.locator(this.closeIcon).click()
    await this.waitForContentLoad(this.page)
  }

  addUpiStaffStep7 = async () => {
    await this.assertContactName(this.addStaff1.Fullname)
    await this.assertDesignation(this.addStaff1.designation)
    await this.page.locator(this.button, { hasText: ' Add Staff ' }).click()
    await this.page.waitForSelector(this.dialogTitle, {
      hasText: ' Employee ID '
    })
    await this.page.locator(this.closeIcon).click()
    await this.waitForContentLoad(this.page)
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

  clickOnEditIcon = async () => {
    await this.page.locator(this.editIcon).click()
  }

  editKycDocument = async () => {
    await this.page.locator(this.retryIcon).nth(1).click()
    await this.singleSelect(
      this.page,
      'Select Document Type',
      this.editStaff.documentType
    )
    await this.page.locator(this.deleteIcon).click()
    await this.uploadFile(this.page, 'test-image.jpg', this.fileDrop)
    await this.page.getByRole('button', { name: BUTTON_TEXT.SAVE }).click()
  }

  editStaffStep1 = async () => {
    await this.clickOnEditIcon()
    await this.fillPhoneNumber(this.editStaff.phoneNumber)
    await this.fillFullName(this.editStaff.Fullname)
    await this.fillGender('Female')
    await this.fillEmail(this.editStaff.email)
    await this.fillVehicleType(this.editStaff.vehicleType)
    await this.fillVehicleNumber(this.editStaff.vehicleNumber)
    await this.editKycDocument()
    await this.waitForContentLoad(this.page)
  }

  editStaffStep2 = async () => {
    await this.waitForContentLoad(this.page)
    await this.editItem.filter({ hasText: 'Documents' }).click()
    await this.page.locator(this.plusIcon).click()
    await this.uploadFile(this.page, 'test-image.jpg', this.fileDrop)
    await this.dialogButton.filter({ hasText: BUTTON_TEXT.SAVE }).click()
  }

  editStaffStep3 = async () => {
    await this.editItem.filter({ hasText: 'Employment Details' }).click()
    await this.fillOrganisation(this.editStaff.organisation)
    await this.fillDepartment(this.editStaff.department)
    await this.waitForContentLoad(this.page)
    await this.fillRole(this.editStaff.role)
  }

  editStaffStep4 = async () => {
    await this.editItem.filter({ hasText: 'Shift Details' }).click()
    await this.fillShift(' M ')
    await this.fillShift(' F ')
  }

  editStaffStep5 = async () => {
    await this.editItem.filter({ hasText: 'Bank Details' }).click()
    await this.fillUpiId(this.editStaff.UPI_ID)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.SAVE }).click()
    await this.waitForContentLoad(this.page)
  }

  clickOnStaffCard = async () => {
    await this.page.getByText(this.addStaff2.Fullname).nth(0).click()
  }

  checkStaffIsPresent = async () => {
    await this.page.getByText(this.addStaff2.Fullname).nth(0).click()
  }

  clickOnLeftBackIcon = async () => {
    await this.page.locator(this.leftbackIcon).click()
  }

  discardChangesDialog = async () => {
    await this.clickOnEditIcon()
    await this.fillPhoneNumber(this.editStaff.phoneNumber)
    await this.page.locator(this.leftbackIcon).click()
    await this.page
      .locator(this.dialogTitle, { hasText: 'Discard Changes' })
      .waitFor({ state: 'visible' })
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.DISCARD })
      .click()
  }

  deleteAndCancel = async () => {
    await this.page.locator(this.deleteIcon).click()
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.CANCEL })
      .click()
  }

  deleteStaffAndConfirm = async () => {
    await this.page.locator(this.deleteIcon).click()
    await this.waitForContentLoad(this.page)
    await this.page
      .locator(this.button, { hasText: BUTTON_TEXT.DELETE })
      .click()
    await this.waitForContentLoad(this.page)
    await this.isElementVisible(
      this.page,
      `this.helperCardName:has-text("${this.addStaff2.Fullname}")`
    )
  }

  assertErrorMessageCount = async (count: number) => {
    const arr = await this.page.$$(this.errorMsgVisible)
    console.log(arr, arr.length)
    await this.assertTextEquals(count, arr.length)
  }

  enterNoDetailsAndClickOnNext = async () => {
    await this.clickNext()
    await this.assertErrorMessageCount(2)
  }

  countryCodeValidation = async () => {
    await this.page.locator(this.downArrow).nth(0).click()
    await this.page.getByPlaceholder('Search Country').fill('United')
    await this.page.getByText('United States').click()
    await this.fillPhoneNumber('8903404304')
    await this.fillFullName('Automation')
    await this.page.locator(this.errorMsgVisible).waitFor({ state: 'visible' })
    await this.assertErrorMessageCount(1)
    await this.fillPhoneNumber(this.US_Number)
    await this.assertErrorMessageCount(0)
  }

  assertErrorMessage = async (message: string) => {
    await this.page.locator(this.errorMsgVisible).waitFor({ state: 'visible' })
    await this.assertTextEquals(
      message,
      await this.page.locator(this.errorMsgVisible).textContent()
    )
  }

  InvalidPhoneNumber = async () => {
    await this.fillPhoneNumber('94504')
    await this.fillFullName('Automation')
    await this.assertErrorMessage(
      VALIDATIONS_ERROR_MESSAGES.INVALID_PHONE_NUMBER
    )
  }

  InvalidFullName = async () => {
    await this.fillFullName('@12312')
    await this.fillPhoneNumber('8903404304')
    await this.assertErrorMessage(VALIDATIONS_ERROR_MESSAGES.FIELD_INVALID)
  }

  InvalidEmail = async () => {
    await this.fillEmail('stafff')
    await this.fillFullName('Automation')
    await this.assertErrorMessage(VALIDATIONS_ERROR_MESSAGES.FIELD_INVALID)
  }

  fullNameLengthCheck = async () => {
    await this.fillFullName(LIMITS.CHAR_LENGTH_50)
    const namelen = await this.page.locator(this.inputField).nth(0).inputValue()
    await this.assertTextEquals(50, namelen.length)
  }

  tooltipTextContainer = async (page) => {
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

  errorTooltips = async () => {
    await this.clickNext()
    const data = await this.tooltipTextContainer(this.page)
    for (let i = 0; i < data.length; i++) {
      await this.assertTextEquals(ERROR_TOOLTIPS.EMPTY_INPUT, data[i])
    }
  }

  documentMandatoryError = async () => {
    await this.page.locator(this.plusIcon).click()
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.SAVE }).click()
    await this.page.locator(this.errorMsgVisible).waitFor({ state: 'visible' })
    await this.assertTextEquals(
      VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY,
      await this.page.locator(this.errorMsgVisible).textContent()
    )
    await this.closeDialog()
  }

  profilePhotoError = async () => {
    await this.uploadProfilePhoto('profile-size-error.jpg')
    await this.assertTextEquals(
      VALIDATIONS_ERROR_MESSAGES.INVALID_SIZE_OR_FORMAT,
      await this.page.locator('.profile-label.error-label').textContent()
    )
  }

  staffValidation = async (stepNumber: string) => {
    await this.clickAddStaff()
    await this.page.waitForSelector(this.headingText, { state: 'visible' })
    if (stepNumber == 'step1') {
      return
    }
    await this.fillPhoneNumber(this.addStaff1.phoneNumber)
    await this.fillFullName(this.addStaff1.Fullname)
    await this.fillGender('Female')
    await this.uploadKycDocument('Adhaar Card')
    await this.waitForContentLoad(this.page)
    await this.clickNext()
    if (stepNumber == 'step2') {
      return
    }
    await this.page.waitForSelector(this.headingText, { state: 'visible' })
    await this.uploadAdditionalDocuments()
    if (stepNumber == 'step3') {
      return
    }
    await this.fillOrganisation(this.addStaff1.organisation)
    await this.fillDepartment(this.addStaff1.department)
    await this.page.waitForTimeout(3000) //required to get the Dynamic roles dropdown => update to waitforLoadContetn funtcion
    await this.fillRole(this.addStaff1.role)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.NEXT }).click()
    if (stepNumber == 'step4') {
      return
    }
    await this.fillShift('W')
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.NEXT }).click()
    if (stepNumber == 'step5') {
      return
    }
    await this.fillAccountType(this.addStaff1.accountType)
    await this.fillUpiId(this.addStaff1.UPI_ID)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.NEXT }).click()
    if (stepNumber == 'step6') {
      return
    }
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.NEXT }).click()
    if (stepNumber == 'step7') {
      return
    }
  }

  documentsLimitValidation = async () => {
    await this.page.locator(this.plusIcon).click()
    await this.uploadFile(this.page, 'voter-id.pdf', this.fileDrop)
    await this.uploadFile(this.page, 'test-image.jpg', this.fileDrop)
    await this.uploadFile(this.page, 'profile-size-error.jpg', this.fileDrop)
    await this.isElementVisible(this.page, this.fileDrop)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.SAVE }).click()
  }

  roleMandatoryError = async () => {
    await this.fillOrganisation(this.addStaff1.organisation)
    await this.fillDepartment(this.addStaff1.department)
    await this.waitForContentLoad(this.page)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.NEXT }).click()
    await this.page.locator(this.errorMsgVisible).waitFor({ state: 'visible' })
    await this.assertTextEquals(
      VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY,
      await this.page.locator(this.errorMsgVisible).textContent()
    )
    await this.assertErrorMessageCount(1)
  }

  organisationMandatoryError = async () => {
    await this.openDropdown(this.page, ' Select Organization ')
    await this.selectOption(this.page, this.addStaff1.organisation)
    await this.waitForContentLoad(this.page)
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.NEXT }).click()
    await this.assertErrorMessageCount(1)
  }

  atleastOneShiftError = async () => {
    await this.clickNext()
    const message = await this.errorLabel.nth(1).textContent()
    await this.assertTextEquals(
      VALIDATIONS_ERROR_MESSAGES.ATLEAST_ONE_SHIFT_REQUIRED,
      message
    )
  }

  notMoreThanSixShiftsError = async () => {
    await this.fillShift('M')
    await this.fillShift('T')
    await this.fillShift('W')
    await this.fillShift('T', 1)
    await this.fillShift('F')
    await this.fillShift('S')
    await this.fillShift('S', 1)
    await this.clickNext()
    const message = await this.errorLabel.nth(0).textContent()
    await this.assertTextEquals(
      VALIDATIONS_ERROR_MESSAGES.STAFF_SHIFTS_ERROR,
      message
    )
  }

  accountTypeMandatoryError = async () => {
    await this.clickNext()
    await this.assertErrorMessageCount(0)
  }

  upiIdMandatoryError = async () => {
    await this.fillAccountType(this.addStaff1.accountType)
    await this.clickNext()
    await this.assertErrorMessageCount(1)
  }

  invalidUpiIdError = async () => {
    await this.fillAccountType(this.addStaff1.accountType)
    await this.fillUpiId('1231232131')
    await this.clickNext()
    await this.assertErrorMessageCount(1)
    await this.assertTextEquals(
      VALIDATIONS_ERROR_MESSAGES.FIELD_INVALID,
      await this.page.locator(this.errorMsgVisible).textContent()
    )
  }

  bankAccountMandatoryError = async () => {
    await this.fillAccountType(this.addStaff2.accountType)
    await this.clickNext()
    await this.assertErrorMessageCount(5)
  }

  invalidBankAccountDetails = async () => {
    await this.fillAccountType(this.addStaff2.accountType)
    await this.fillAccountName(INVALID_INPUTS.CONTAINS_SPECIAL_CHAR)
    await this.fillAccountNumber(INVALID_INPUTS.CONTAINS_SPECIAL_CHAR)
    await this.fillIFSC(INVALID_INPUTS.CONTAINS_SPECIAL_CHAR)
    await this.fillBankName(INVALID_INPUTS.CONTAINS_SPECIAL_CHAR)
    await this.fillBranch(INVALID_INPUTS.CONTAINS_SPECIAL_CHAR)
    await this.clickNext()
    await this.assertErrorMessageCount(5)
  }

  ifscCodeAndAcoountNumberMandatoryError = async () => {
    await this.fillAccountType(this.addStaff2.accountType)
    await this.fillAccountName(this.addStaff2.accountName)
    await this.fillBankName(this.addStaff2.bankName)
    await this.fillBranch(this.addStaff2.branch)
    await this.clickNext()
    await this.assertErrorMessageCount(2)
  }

  invalidIfscCodeError = async () => {
    await this.fillAccountType(this.addStaff2.accountType)
    await this.fillAccountName(this.addStaff2.accountName)
    await this.fillAccountNumber(this.addStaff2.accountNumber)
    await this.fillIFSC(INVALID_INPUTS.CONTAINS_SPECIAL_CHAR)
    await this.fillBankName(this.addStaff2.bankName)
    await this.fillBranch(this.addStaff2.branch)
    await this.clickNext()
    await this.assertErrorMessageCount(1)
  }

  downloadIdCard = async () => {
    await this.page.locator(this.eyeIcon).nth(1).click()
    await this.page.getByText('Download').nth(0).click()
    await this.page.locator(this.closeIcon).click()
  }

  idCardVerification = async () => {
    await this.page.locator(this.eyeIcon).nth(1).click()
    const empID = await this.page.locator(this.labelText).nth(0).textContent()
    const dialogHeader = await this.page.locator(this.dialogTitle).textContent()
    await this.assertTextEquals(
      dialogHeader,
      `${this.addStaff2.Fullname}-${empID}`
    )
    await this.page.locator(this.closeIcon).nth(0).click()
  }

  assertSortByName = async () => {
    const lis = await this.page.$$eval('.contact-name', (elements) =>
      elements.map((el) => el.textContent?.toLowerCase())
    )
    lis.sort()
    let texts = lis.slice()
    texts.sort()
    await this.assertArraysEqual(texts, lis)
  }

  assertSortByEmployeeID = async () => {
    await this.waitForContentLoad(this.page)
    let one = await this.page.locator('.contact-summary').nth(0).textContent()
    let two = await this.page.locator('.contact-summary').nth(1).textContent()
    one = one.replace(/[^a-zA-Z0-9]/g, '')
    two = two.replace(/[^a-zA-Z0-9]/g, '')
    console.log(one, two)
    await this.assertGreaterThan(Number(two), Number(one))
  }

  clearSearchField = async () => {
    await this.page.locator(this.closeIcon).click()
    await this.waitForContentLoad(this.page)
  }

  searchByName = async (name: string) => {
    await this.page.locator(this.searchBar).fill(name)
    await this.waitForContentLoad(this.page)
    const staffName = await this.page
      .locator('.contact-header-txt.contact-name')
      .textContent()
    await this.waitForContentLoad(this.page)
    await this.assertTextEquals(name, staffName)
    await this.clearSearchField()
    await this.waitForContentLoad(this.page)
  }
  searchByID = async (ID: string) => {
    await this.waitForContentLoad(this.page)
    await this.page.locator(this.searchBar).fill(ID)
    await this.waitForContentLoad(this.page)
    let staffID = await this.page
      .locator('.contact-summary')
      .nth(0)
      .textContent()
    staffID = staffID.replace(/[^a-zA-Z0-9]/g, '')
    await this.assertTextEquals(ID, staffID)
    await this.clearSearchField()
    await this.waitForContentLoad(this.page)
  }
  searchByPhoneNumber = async (phoneNumber: string) => {
    await this.waitForContentLoad(this.page)
    await this.page.locator(this.searchBar).fill(phoneNumber)
    await this.waitForContentLoad(this.page)
    let staffPhoneNumber = await this.page
      .locator('.label-text')
      .nth(2)
      .textContent()
    staffPhoneNumber = staffPhoneNumber.replace('+91', '')
    await this.assertTextEquals(phoneNumber, staffPhoneNumber || '')
    await this.clearSearchField()
    await this.waitForContentLoad(this.page)
  }

  clickfilterIcon = async () => {
    await this.page.locator(this.filterIcon).click()
  }

  applyFilter = async (label: string, selectedOption: string) => {
    await this.clickfilterIcon()
    await this.singleSelect(this.page, label, selectedOption, true)
  }

  applyMultiSelectFilter = async (label: string, selectedOptions: string[]) => {
    await this.page.locator(this.filterIcon).click()
    await this.multiSelectDropDown(this.page, label, selectedOptions, true)
  }

  clickApply = async () => {
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.APPLY }).click()
  }

  toolbarTextValue = async () => {
    const text = await this.page.locator(this.toolbarText).textContent()
    return text
  }

  resetDepartmentFilter = async () => {
    await this.waitForContentLoad(this.page)
    await this.clickfilterIcon()
    await this.page.locator(this.resetMultiSelect).nth(0).click()
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.APPLY }).click()
  }

  resetOrganizationFilter = async () => {
    await this.waitForContentLoad(this.page)
    await this.clickfilterIcon()
    await this.page.locator(this.resetMultiSelect).nth(2).click()
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.APPLY }).click()
  }

  resetFilters = async () => {
    await this.clickfilterIcon()
    await this.page.locator(this.resetAllFilters).click()
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.APPLY }).click()
  }

  clickDatePicker = async () => {
    await this.page.locator(this.datePicker).click()
  }

  applyDatePickerFilter = async () => {
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.APPLY }).click()
  }

  assertDefaultJoiningDate = async () => {
    const dateType = await this.page.locator(this.radioButton).textContent()
    await this.assertTextEquals(this.joiningDate, dateType)
  }
  selectFromDate = async () => {
    await this.page.locator(this.DateSelectorCell).nth(0).click()
  }
  selectToDate = async () => {
    await this.page.locator(this.DateSelectorCell).nth(4).click()
  }
  resetDateFilter = async () => {
    await this.clickDatePicker()
    await this.page.locator(this.resetIcon).click()
    await this.page.locator(this.button, { hasText: BUTTON_TEXT.APPLY }).click()
  }

  clickMonthAndYearButton = async () => {
    await this.clickDatePicker()
    await this.page.locator(this.monthAndYearButton).click()
  }
  selectYearAndMonth = async () => {
    await this.page.locator(this.datePickerContent).nth(23).click()
    await this.page.locator(this.datePickerContent).nth(1).click()
    await this.page.locator(this.datePickerContent).nth(2).click()
    await this.page.locator(this.datePickerContent).nth(5).click()
  }
  changeDatePickerFilter = async (text: string) => {
    await this.page.locator(this.datePicker).click()
    await this.page.getByText(text).click()
  }
  clickfromDate = async () => {
    await this.page.locator(this.datePicker).nth(1).click()
  }

  clicktoDate = async () => {
    await this.page.locator(this.datePicker).nth(2).click()
  }
  selectDate = async (dateIndex: number) => {
    await this.page.locator(this.datePickerContent).nth(23).click()
    await this.page.locator(this.datePickerContent).nth(1).click()
    await this.page.locator(this.datePickerContent).nth(dateIndex).click()
  }
  resetFromDate = async () => {
    await this.page.locator(this.reset).nth(0).click()
  }
  resetToDate = async () => {
    await this.page.locator(this.reset).nth(0).click()
  }
  FromAndToRequiredErrorMessage = async () => {
    await this.changeDatePickerFilter(this.datePickerFilters[1])
    await this.waitForContentLoad(this.page)
    await this.clickfromDate()
    await this.selectDate(2)
    await this.clickApply()
    await this.clicktoDate()
    await this.selectDate(6)
    await this.clickApply()
    await this.page.locator(this.resetIcon).click()
    await this.clickApply()
    await this.waitForContentLoad(this.page)
  }
  fillYear = async (year: string) => {
    await this.singleSelect(this.page, 'Year', year)
  }
  fillMonth = async (month: string) => {
    await this.singleSelect(this.page, 'Month', month)
  }
  shiftMonthCalendar = async () => {
    await this.clickDatePicker()
    await this.page.locator(this.monthArrowButton).nth(0).click()
    const month = await this.page.locator(this.monthAndYearText).textContent()
    await this.assertTextEquals(month, this.monthAfterShift)
  }
}
