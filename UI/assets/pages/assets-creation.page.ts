import { Locator, Page } from '@playwright/test'
import { MainPage } from '@utils/common-utils'
import { AssetsData } from '@ui/assets/test-data/assets.data'
import { BUTTON_TEXT } from '@constants'

export class AssetAddPage extends MainPage {
  // Step 1 - Basic Info Locators
  readonly assetDetailsHeader: Locator
  readonly assetGroupInput: Locator
  readonly assetGroupDropdown: Locator
  readonly locationDropdown: Locator
  readonly assetNameInput: Locator
  readonly activeRadio: Locator
  readonly inRepairRadio: Locator
  readonly notInUseRadio: Locator
  readonly retiredRadio: Locator
  readonly nextButton: Locator
  readonly cancelButton: Locator

  // Step 2 - Purchase Info Locators
  readonly purchaseInfoHeader: Locator
  readonly manufacturerInput: Locator
  readonly modelNoInput: Locator
  readonly serialNoInput: Locator
  readonly purchaseDatePicker: Locator
  readonly installationDatePicker: Locator
  readonly warrantyDatePicker: Locator
  readonly descriptionInput: Locator
  readonly previousButton: Locator

  // Step 3 - Documents Locators
  readonly documentsHeader: Locator
  readonly fileUpload: Locator
  readonly fileDropZone: Locator
  readonly saveButton: Locator
  readonly addAssetButton: Locator
  readonly downloadButton: Locator

  // Error and validation locators
  readonly errorMessages: Locator
  readonly tooltipIcon: Locator
  readonly tooltipMessage: Locator

  constructor(page: Page) {
    super(page)
    this.page = page

    // Initialize locators
    this.assetDetailsHeader = page.locator(this.headingText)
    this.assetGroupDropdown = this.getLocatorByLabel(
      page,
      'Asset Group *',
      this.dropDown
    )
    this.assetGroupInput = this.getLocatorByLabel(
      page,
      'Asset Group',
      this.inputField
    )
    this.assetNameInput = this.getLocatorByLabel(
      page,
      'Asset Name',
      this.inputField
    )
    this.locationDropdown = this.getLocatorByLabel(
      page,
      'Location *',
      this.dropDown
    )
    this.activeRadio = page
      .locator(this.workStatus, { hasText: 'Active' })
      .locator('input[type="radio"]')
    this.inRepairRadio = page
      .locator(this.workStatus, { hasText: 'In-Repair' })
      .locator('input[type="radio"]')
    this.notInUseRadio = page
      .locator(this.workStatus, { hasText: 'Not in Use' })
      .locator('input[type="radio"]')
    this.retiredRadio = page
      .locator(this.workStatus, { hasText: 'Retired' })
      .locator('input[type="radio"]')
    this.nextButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.NEXT
    })
    this.cancelButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.CANCEL
    })
    this.purchaseInfoHeader = page.locator(this.headingText, {
      hasText: 'Purchase Info'
    })
    this.manufacturerInput = this.getLocatorByLabel(
      page,
      'Manufacturer',
      this.inputField
    )
    this.modelNoInput = this.getLocatorByLabel(
      page,
      'Model No',
      this.inputField
    )
    this.serialNoInput = this.getLocatorByLabel(
      page,
      'Serial No',
      this.inputField
    )
    this.purchaseDatePicker = this.getLocatorByLabel(
      page,
      'Date of Purchase',
      this.datePicker
    )
    this.installationDatePicker = this.getLocatorByLabel(
      page,
      'Installation Date',
      this.datePicker
    )
    this.warrantyDatePicker = this.getLocatorByLabel(
      page,
      'Warranty',
      this.datePicker
    )
    this.descriptionInput = this.getLocatorByLabel(
      page,
      'Description',
      this.descriptionBox
    )
    this.previousButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.PREVIOUS
    })
    this.documentsHeader = page.locator(this.headingText, {
      hasText: 'Documents'
    })
    this.fileUpload = page.locator(this.fileUploadButton)
    this.fileDropZone = page.locator(this.fileDrop)
    this.saveButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.SAVE
    })
    this.addAssetButton = page.locator(this.button, {
      hasText: ' Add Asset '
    })
    this.downloadButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.DOWNLOAD
    })
    this.errorMessages = page.locator(this.errorMsgVisible)
    this.tooltipIcon = page.locator(this.warningIcon)
    this.tooltipMessage = page.locator(this.warningMsg)
  }

  async waitForAssetDetailsPage() {
    await this.page
      .locator(this.headingText, { hasText: ' Add Asset ' })
      .waitFor()
  }

  async waitForPurchaseInfoPage() {
    await this.page
      .locator(this.headingText, { hasText: 'Purchase Info' })
      .waitFor()
  }

  async waitForDocumentsPage() {
    await this.page
      .locator(this.headingText, { hasText: 'Documents' })
      .waitFor()
  }

  // Asset Group methods
  async selectAssetGroup(assetGroupName: string) {
    await this.singleSelect(this.page, 'Asset Group *', assetGroupName)
  }

  async selectNewCustomGroup() {
    await this.singleSelect(
      this.page,
      'Asset Group *',
      AssetsData.Assets.addAsset.newCustomGroup
    )
  }

  async setNewAssetGroupName(groupName: string) {
    await this.assetGroupInput.fill(groupName)
  }

  // Basic info methods
  async setAssetName(assetName: string) {
    await this.assetNameInput.fill(assetName)
  }

  async selectLocation(locationName: string) {
    await this.singleSelect(this.page, 'Location *', locationName)
  }

  async selectWorkStatus(
    status: 'Active' | 'In-Repair' | 'Not in Use' | 'Retired'
  ) {
    const statusMap = {
      Active: this.activeRadio,
      'In-Repair': this.inRepairRadio,
      'Not in Use': this.notInUseRadio,
      Retired: this.retiredRadio
    }
    await statusMap[status].check()
  }

  async verifyActiveStatusIsDefault() {
    return await this.activeRadio.isChecked()
  }

  // Purchase info methods
  async setManufacturer(manufacturer: string) {
    await this.manufacturerInput.fill(manufacturer)
  }

  async setModelNo(modelNo: string) {
    await this.modelNoInput.fill(modelNo)
  }

  async setSerialNo(serialNo: string) {
    await this.serialNoInput.fill(serialNo)
  }

  async setPurchaseDate(date: string) {
    await this.selectDateForInput(this.page, date, this.purchaseDatePicker)
  }

  async setInstallationDate(date: string) {
    await this.selectDateForInput(this.page, date, this.installationDatePicker)
  }

  async setWarrantyDate(date: string) {
    await this.selectDateForInput(this.page, date, this.warrantyDatePicker)
  }

  async setDescription(description: string) {
    await this.descriptionInput.fill(description)
  }

  // Document methods
  async uploadDocument(fileName: string) {
    await this.clickByLocator(this.fileUpload)
    await this.uploadFile(this.page, fileName, this.fileDrop)
  }

  async downloadAssetPdf(fileName: string) {
    await this.downloadFile(this.page, BUTTON_TEXT.DOWNLOAD, fileName)
  }

  // Button click methods
  async clickNext() {
    await this.clickByLocator(this.nextButton)
  }

  async clickPrevious() {
    await this.clickByLocator(this.previousButton)
  }

  async clickCancel() {
    await this.clickByLocator(this.cancelButton)
  }

  async clickSave() {
    await this.clickByLocator(this.saveButton)
  }

  async clickAddAsset() {
    await this.clickByLocator(this.addAssetButton)
  }

  // Complete flows
  async submitAddAssetForm1(assetData: {
    assetGroup: string
    assetName: string
    location: string
    workStatus?: 'Active' | 'In-Repair' | 'Not in Use' | 'Retired'
  }) {
    await this.waitForAssetDetailsPage()

    if (assetData.assetGroup === 'Custom Group') {
      await this.selectNewCustomGroup()
      await this.setNewAssetGroupName(assetData.assetGroup)
    } else {
      await this.selectAssetGroup(assetData.assetGroup)
    }

    await this.setAssetName(assetData.assetName)
    await this.selectLocation(assetData.location)
    await this.verifyActiveStatusIsDefault()
    if (assetData.workStatus) {
      await this.selectWorkStatus(assetData.workStatus)
    }

    await this.clickNext()
  }

  async submitAddAssetForm2(purchaseData: {
    manufacturer: string
    modelNo: string
    serialNo: string
    purchaseDate: string
    installationDate: string
    warrantyDate: string
    description?: string
  }) {
    await this.waitForPurchaseInfoPage()

    await this.setManufacturer(purchaseData.manufacturer)
    await this.setModelNo(purchaseData.modelNo)
    await this.setSerialNo(purchaseData.serialNo)
    await this.setPurchaseDate(purchaseData.purchaseDate)
    await this.setInstallationDate(purchaseData.installationDate)
    await this.setWarrantyDate(purchaseData.warrantyDate)

    if (purchaseData.description) {
      await this.setDescription(purchaseData.description)
    }

    await this.clickNext()
  }

  async submitAddAssetForm3(documentFileName?: string) {
    await this.waitForDocumentsPage()

    if (documentFileName) {
      await this.uploadDocument(documentFileName)
    }

    await this.clickSave()
    await this.clickAddAsset()
  }

  // Validation and Error Methods
  async getErrorMessages(): Promise<string[]> {
    return await this.errorMessages.allTextContents()
  }

  async getErrorForField(fieldName: string): Promise<string> {
    const error = this.getLocatorByLabel(
      this.page,
      fieldName,
      this.errorMsgVisible
    )
    return (await error.textContent()) || ''
  }

  async verifyFieldError(
    fieldName: string,
    expectedError: string
  ): Promise<boolean> {
    const error = await this.getErrorForField(fieldName)
    return error === expectedError
  }

  async hoverTooltipIcon(fieldName: string) {
    const warningIcon = this.getLocatorByLabel(
      this.page,
      fieldName,
      this.warningIcon
    )
    await warningIcon.hover()
  }

  async getTooltipMessage(): Promise<string> {
    return (await this.tooltipMessage.textContent()) || ''
  }

  async verifyTooltipMessage(
    fieldName: string,
    expectedMessage: string
  ): Promise<boolean> {
    await this.hoverTooltipIcon(fieldName)
    await this.waitForContentLoad(this.page)
    const tooltipMessage = await this.getTooltipMessage()
    return tooltipMessage === expectedMessage
  }

  async verifyInputLength(
    fieldName: string,
    expectedLength: number
  ): Promise<void> {
    const field = this.getLocatorByLabel(this.page, fieldName, this.inputField)
    const value = await field.inputValue()
    await this.assertTextLength(value, expectedLength)
  }

  // Dialog handling
  async handleDiscardChangesDialog() {
    const dialogTitle = this.page.locator(
      this.dialogAlert + ' ' + this.dialogTitle
    )
    await dialogTitle.waitFor({ state: 'visible' })

    const discardButton = this.page.locator(this.button, {
      hasText: BUTTON_TEXT.DISCARD
    })
    await this.clickByLocator(discardButton)
  }

  async verifyDiscardDialogAppears(): Promise<boolean> {
    const dialogTitle = this.page.locator(
      this.dialogAlert + ' ' + this.dialogTitle
    )
    return await dialogTitle.isVisible()
  }
}
