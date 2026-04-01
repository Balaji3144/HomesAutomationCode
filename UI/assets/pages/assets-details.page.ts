import { Locator, Page } from '@playwright/test'
import { AssetsData } from '@ui/assets/test-data/assets.data'
import { MainPage } from '@utils/common-utils'
import { BUTTON_TEXT } from '@constants'

export class AssetDetailsPage extends MainPage {
  // Header and navigation locators
  readonly headerText: Locator
  readonly editButton: Locator
  readonly deleteButton: Locator
  readonly backButton: Locator

  // Asset information locators
  readonly assetName: Locator
  readonly assetGroup: Locator
  readonly assetLocation: Locator
  readonly workingStatus: Locator
  readonly manufacturer: Locator
  readonly modelNo: Locator
  readonly serialNo: Locator
  readonly purchaseDate: Locator
  readonly installationDate: Locator
  readonly warrantyDate: Locator
  readonly description: Locator

  // Edit mode locators
  readonly editHeaderText: Locator
  readonly saveButton: Locator
  readonly cancelButton: Locator

  readonly assetDetailsSideNav: Locator
  readonly assetDetailsHeader: Locator
  readonly assetGroupInput: Locator
  readonly assetGroupDropdown: Locator
  readonly assetNameInput: Locator
  readonly locationInput: Locator
  readonly activeRadio: Locator
  readonly inRepairRadio: Locator
  readonly notInUseRadio: Locator
  readonly retiredRadio: Locator

  readonly purchaseInfoSideNav: Locator
  readonly purchaseInfoHeader: Locator
  readonly manufacturerInput: Locator
  readonly modelNoInput: Locator
  readonly serialNoInput: Locator
  readonly purchaseDatePicker: Locator
  readonly installationDatePicker: Locator
  readonly warrantyDatePicker: Locator
  readonly descriptionInput: Locator

  readonly documentsSideNav: Locator
  readonly documentsHeader: Locator
  readonly fileUpload: Locator
  readonly fileDropZone: Locator
  readonly documentSaveButton: Locator

  // Dialog locators
  readonly dialogTitleText: Locator
  readonly dialogMessage: Locator
  readonly dialogSaveButton: Locator
  readonly dialogDeleteButton: Locator
  readonly dialogDiscardButton: Locator
  readonly dialogCancelButton: Locator

  // Modification tracking locators
  readonly lastModifiedBy: Locator
  readonly lastModifiedTime: Locator

  // Error and validation locators
  readonly errorMessages: Locator
  readonly tooltipIcon: Locator
  readonly tooltipMessage: Locator

  constructor(page: Page) {
    super(page)
    this.page = page

    // Header and navigation
    this.headerText = page.locator(this.headingText)
    this.editButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.EDIT
    })
    this.deleteButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.DELETE
    })
    this.backButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.BACK
    })

    // Asset information
    this.assetName = page
      .locator(this.name, { hasText: 'Asset Name' })
      .locator('..')
      .locator(this.value)
    this.assetGroup = page
      .locator(this.name, { hasText: 'Asset Group' })
      .locator('..')
      .locator(this.value)
    this.assetLocation = page
      .locator(this.name, { hasText: 'Location' })
      .locator('..')
      .locator(this.value)
    this.workingStatus = page
      .locator(this.name, { hasText: 'Working Status' })
      .locator('..')
      .locator(this.value)
    this.manufacturer = page
      .locator(this.name, { hasText: 'Manufacturer' })
      .locator('..')
      .locator(this.value)
    this.modelNo = page
      .locator(this.name, { hasText: 'Model No' })
      .locator('..')
      .locator(this.value)
    this.serialNo = page
      .locator(this.name, { hasText: 'Serial No' })
      .locator('..')
      .locator(this.value)
    this.purchaseDate = page
      .locator(this.name, { hasText: 'Date of Purchase' })
      .locator('..')
      .locator(this.value)
    this.installationDate = page
      .locator(this.name, { hasText: 'Installation Date' })
      .locator('..')
      .locator(this.value)
    this.warrantyDate = page
      .locator(this.name, { hasText: 'Warranty' })
      .locator('..')
      .locator(this.value)
    this.description = page
      .locator(this.name, { hasText: 'Description' })
      .locator('..')
      .locator(this.value)

    // Edit mode
    this.editHeaderText = page.locator(this.headingText, {
      hasText: 'Edit Asset'
    })
    this.saveButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.SAVE
    })
    this.cancelButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.CANCEL
    })

    // Asset details side navigation
    this.assetDetailsSideNav = page.locator(this.sectionHeader, {
      hasText: 'Asset Details'
    })
    this.assetDetailsHeader = page.locator(this.sectionHeader, {
      hasText: 'Asset Details'
    })
    this.assetGroupDropdown = page.locator(this.dropDown, {
      hasText: 'Asset Group'
    })
    this.assetNameInput = this.getLocatorByLabel(
      page,
      'Asset Name',
      this.inputField
    )
    this.assetGroupInput = this.getLocatorByLabel(
      page,
      'Asset Group',
      this.inputField
    )
    this.locationInput = this.getLocatorByLabel(
      page,
      'Location',
      this.inputField
    )
    this.activeRadio = page
      .locator(this.workStatus, { hasText: ' Active ' })
      .locator('input[type="radio"]')
    this.inRepairRadio = page
      .locator(this.workStatus, { hasText: ' In-Repair ' })
      .locator('input[type="radio"]')
    this.notInUseRadio = page
      .locator(this.workStatus, { hasText: ' Not in Use ' })
      .locator('input[type="radio"]')
    this.retiredRadio = page
      .locator(this.workStatus, { hasText: ' Retired ' })
      .locator('input[type="radio"]')

    // Purchase info side navigation
    this.purchaseInfoSideNav = page.locator(this.sectionHeader, {
      hasText: 'Purchase Info'
    })
    this.purchaseInfoHeader = page.locator(this.sectionHeader, {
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

    // Documents side navigation
    this.documentsSideNav = page.locator(this.sectionHeader, {
      hasText: 'Documents'
    })
    this.documentsHeader = page.locator(this.sectionHeader, {
      hasText: 'Documents'
    })
    this.fileUpload = page.locator(this.fileUploadButton)
    this.fileDropZone = page.locator(this.fileDrop)
    this.documentSaveButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.SAVE
    })

    // Dialogs
    this.dialogTitleText = page.locator(
      this.dialogAlert + ' ' + this.dialogTitle
    )
    this.dialogMessage = page.locator(this.dialogAlert + ' ' + this.dialogMsg)
    this.dialogSaveButton = page.locator(this.dialogAlert + ' ' + this.button, {
      hasText: BUTTON_TEXT.SAVE
    })
    this.dialogDeleteButton = page.locator(
      this.dialogAlert + ' ' + this.button,
      { hasText: BUTTON_TEXT.DELETE }
    )
    this.dialogDiscardButton = page.locator(
      this.dialogAlert + ' ' + this.button,
      { hasText: BUTTON_TEXT.DISCARD }
    )
    this.dialogCancelButton = this.page.locator(
      this.dialogAlert + ' ' + this.button,
      { hasText: BUTTON_TEXT.CANCEL }
    )

    // Modification tracking
    this.lastModifiedBy = page
      .locator(this.title, { hasText: 'Modified by' })
      .locator('..')
      .locator(this.value)
    this.lastModifiedTime = page
      .locator(this.title, { hasText: 'Last Modified' })
      .locator('..')
      .locator(this.value)

    // Error and validation
    this.errorMessages = page.locator(this.errorMsgVisible)
    this.tooltipIcon = page.locator(this.warningIcon)
    this.tooltipMessage = page.locator(this.warningMsg)
  }

  // Page navigation and verification
  async waitForAssetDetailsPageLoad(assetName: string) {
    await this.page
      .locator(this.headingText, { hasText: assetName })
      .waitFor({ state: 'visible' })
  }

  // Asset information retrieval
  async getAssetName(): Promise<string> {
    const content = await this.assetName.textContent()
    if (content === null) {
      console.warn(
        'Asset Name field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getAssetGroup(): Promise<string> {
    const content = await this.assetGroup.textContent()
    if (content === null) {
      console.warn(
        'Asset Group field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getLocation(): Promise<string> {
    const content = await this.assetLocation.textContent()
    if (content === null) {
      console.warn(
        'Location field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getWorkingStatus(): Promise<string> {
    const content = await this.workingStatus.textContent()
    if (content === null) {
      console.warn(
        'Working Status field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getManufacturer(): Promise<string> {
    const content = await this.manufacturer.textContent()
    if (content === null) {
      console.warn(
        'Manufacturer field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getModelNo(): Promise<string> {
    const content = await this.modelNo.textContent()
    if (content === null) {
      console.warn(
        'Model No field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getSerialNo(): Promise<string> {
    const content = await this.serialNo.textContent()
    if (content === null) {
      console.warn(
        'Serial No field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getPurchaseDate(): Promise<string> {
    const content = await this.purchaseDate.textContent()
    if (content === null) {
      console.warn(
        'Purchase Date field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getInstallationDate(): Promise<string> {
    const content = await this.installationDate.textContent()
    if (content === null) {
      console.warn(
        'Installation Date field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getWarrantyDate(): Promise<string> {
    const content = await this.warrantyDate.textContent()
    if (content === null) {
      console.warn(
        'Warranty Date field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getDescription(): Promise<string> {
    const content = await this.description.textContent()
    if (content === null) {
      console.warn(
        'Description field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  // Edit functionality
  async clickEdit() {
    await this.clickByLocator(this.editButton)
  }

  async waitForEditMode() {
    await this.page
      .locator(this.headingText, { hasText: 'Edit Asset' })
      .waitFor({ state: 'visible' })
  }

  // Complete side navigation flow methods
  async navigateToAssetDetailsSection() {
    await this.clickByLocator(this.assetDetailsSideNav)
    await this.assetDetailsHeader.waitFor({ state: 'visible' })
  }

  async navigateToPurchaseInfoSection() {
    await this.clickByLocator(this.purchaseInfoSideNav)
    await this.purchaseInfoHeader.waitFor({ state: 'visible' })
  }

  async navigateToDocumentsSection() {
    await this.clickByLocator(this.documentsSideNav)
    await this.documentsHeader.waitFor({ state: 'visible' })
  }

  // Asset Details methods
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
    await this.clickByLocator(this.fileUploadButton)
    await this.uploadFile(this.page, fileName, this.fileDrop)
  }

  async removeDocument(documentName: string) {
    // Locate the document by name and click the remove/delete button
    const documentRow = this.page
      .locator(`[data-testid="document-item"], .document-item`)
      .filter({ hasText: documentName })
    const removeButton = documentRow.locator(
      'button[aria-label="Remove"], button[title*="Remove"], .remove-btn, .delete-btn'
    )
    await this.clickByLocator(removeButton)

    // Handle confirmation dialog if it appears
    try {
      const confirmButton = this.page
        .locator(this.button, { hasText: 'Remove' })
        .or(this.page.locator(this.button, { hasText: 'Delete' }))
      await this.clickByLocator(confirmButton)
    } catch (error) {
      // No confirmation dialog, document was removed directly
    }
  }

  async downloadAssetPdf(fileName: string) {
    await this.downloadFile(this.page, BUTTON_TEXT.DOWNLOAD, fileName)
  }

  async clickSave() {
    await this.clickByLocator(this.saveButton)
  }

  async clickCancel() {
    await this.clickByLocator(this.cancelButton)
  }

  // Delete functionality
  async clickDelete() {
    await this.clickByLocator(this.deleteButton)
  }

  async confirmDelete() {
    await this.clickByLocator(this.dialogDeleteButton)
  }

  async verifyDeleteDialog(): Promise<boolean> {
    const title = await this.dialogTitleText.textContent()
    return title === 'Delete Asset'
  }

  async verifyDeleteButtonDisabled(): Promise<boolean> {
    return await this.dialogDeleteButton.isDisabled()
  }

  async verifyAssetCannotBeDeleted(): Promise<boolean> {
    const isDisabled = await this.verifyDeleteButtonDisabled()
    const message = await this.dialogMessage.textContent()
    return isDisabled && message === "Can't delete an Asset with Work Scheduler"
  }

  // Dialog handling
  async handleDiscardChangesDialog() {
    await this.dialogTitleText.waitFor({ state: 'visible' })
    await this.clickByLocator(this.dialogDiscardButton)
  }

  async verifyDiscardDialogAppears(): Promise<boolean> {
    return await this.dialogTitleText.isVisible()
  }

  async closeDialog() {
    await this.clickByLocator(this.dialogCancelButton)
  }

  async clickDialogSaveButton() {
    await this.clickByLocator(this.dialogSaveButton)
  }

  // Toast validation
  async verifyChangesSavedToast(): Promise<boolean> {
    const expectedMessage = 'Changes saved!'
    return await this.validateToastMessage(expectedMessage)
  }

  // Helper function for toast validation
  async validateToastMessage(expectedMessage: string): Promise<boolean> {
    try {
      const toastLocator = this.page.locator('.toast-wrapper .toast-content')
      await toastLocator.waitFor({ state: 'visible', timeout: 5000 })
      const actualMessage = await toastLocator.textContent()
      return actualMessage?.trim() === expectedMessage
    } catch (error) {
      return false
    }
  }

  async verifyAssetDeletedToast(assetName: string): Promise<boolean> {
    const expectedMessage = `Deleted '${assetName}'`
    return await this.validateToastMessage(expectedMessage)
  }

  // Modification tracking
  async getModifiedBy(): Promise<string> {
    const content = await this.lastModifiedBy.textContent()
    if (content === null) {
      console.warn(
        'Modified By field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getModifiedTime(): Promise<string> {
    const content = await this.lastModifiedTime.textContent()
    if (content === null) {
      console.warn(
        'Modified Time field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async verifyModifiedBy(expectedUser: string): Promise<boolean> {
    const modifiedBy = await this.getModifiedBy()
    return modifiedBy.includes(expectedUser)
  }

  async verifyModifiedTimeIsRecent(): Promise<boolean> {
    const timeText = await this.getModifiedTime()
    const timeStamp = new Date(timeText)
    const systemDate = new Date()
    const timeDifference = systemDate.getTime() - timeStamp.getTime()
    return timeDifference <= 60000 // Within 1 minute
  }

  // Complete edit flow
  async editAsset(editData: {
    // Asset Details page properties
    assetName?: string
    assetGroup?: string
    location?: string
    workStatus?: 'Active' | 'In-Repair' | 'Not in Use' | 'Retired'

    // Purchase Info page properties
    manufacturer?: string
    modelNo?: string
    serialNo?: string
    purchaseDate?: string
    installationDate?: string
    warrantyDate?: string
    description?: string

    // Documents page properties
    documents?: string[]
    removeDocuments?: string[]
  }) {
    await this.clickEdit()
    await this.waitForEditMode()

    // Asset Details page edits
    if (editData.assetName) {
      await this.setAssetName(editData.assetName)
    }

    if (editData.assetGroup) {
      await this.selectAssetGroup(editData.assetGroup)
    }

    if (editData.location) {
      await this.selectLocation(editData.location)
    }

    if (editData.workStatus) {
      await this.selectWorkStatus(editData.workStatus)
    }

    // Purchase Info page edits
    if (editData.manufacturer) {
      await this.setManufacturer(editData.manufacturer)
    }

    if (editData.modelNo) {
      await this.setModelNo(editData.modelNo)
    }

    if (editData.serialNo) {
      await this.setSerialNo(editData.serialNo)
    }

    if (editData.purchaseDate) {
      await this.setPurchaseDate(editData.purchaseDate)
    }

    if (editData.installationDate) {
      await this.setInstallationDate(editData.installationDate)
    }

    if (editData.warrantyDate) {
      await this.setWarrantyDate(editData.warrantyDate)
    }

    if (editData.description) {
      await this.setDescription(editData.description)
    }

    // Documents page edits
    if (editData.documents && editData.documents.length > 0) {
      for (const document of editData.documents) {
        await this.uploadDocument(document)
      }
    }

    if (editData.removeDocuments && editData.removeDocuments.length > 0) {
      for (const document of editData.removeDocuments) {
        await this.removeDocument(document)
      }
    }

    await this.clickSave()
  }

  // Complete delete flow
  async deleteAsset() {
    await this.clickDelete()
    await this.page
      .locator(this.dialogAlert + ' ' + this.dialogMsg, {
        hasText: "You can't undo this action"
      })
      .waitFor({ state: 'visible' })
    await this.confirmDelete()
  }

  // Validation methods
  async verifyWorkStatusChanged(expectedStatus: string): Promise<boolean> {
    const currentStatus = await this.getWorkingStatus()
    return currentStatus.includes(expectedStatus)
  }

  async verifyNoChangesMade(): Promise<boolean> {
    // If no changes were made, clicking cancel should not show dialog
    return !(await this.verifyDiscardDialogAppears())
  }

  async verifyChangesMade(): Promise<boolean> {
    // If changes were made, clicking cancel should show dialog
    await this.clickCancel()
    return await this.verifyDiscardDialogAppears()
  }

  // Error handling
  async getErrorMessages(): Promise<string[]> {
    return await this.errorMessages.allTextContents()
  }

  async getErrorForField(fieldName: string): Promise<string> {
    const error = this.getLocatorByLabel(
      this.page,
      fieldName,
      this.errorMsgVisible
    )
    const content = await error.textContent()
    if (content === null) {
      console.warn(
        `${fieldName} error field returned null - element may not be visible or present`
      )
    }
    return content || ''
  }

  async verifyFieldError(
    fieldName: string,
    expectedError: string
  ): Promise<boolean> {
    const error = await this.getErrorForField(fieldName)
    return error === expectedError
  }

  // Comprehensive verification methods for all editable properties
  async verifyAssetNameChanged(expectedAssetName: string): Promise<boolean> {
    const currentAssetName = await this.getAssetName()
    return currentAssetName === expectedAssetName
  }

  async verifyAssetGroupChanged(expectedAssetGroup: string): Promise<boolean> {
    const currentAssetGroup = await this.getAssetGroup()
    return currentAssetGroup === expectedAssetGroup
  }

  async verifyLocationChanged(expectedLocation: string): Promise<boolean> {
    const currentLocation = await this.getLocation()
    return currentLocation === expectedLocation
  }

  async verifyWorkingStatusChanged(expectedStatus: string): Promise<boolean> {
    const currentStatus = await this.getWorkingStatus()
    return currentStatus.includes(expectedStatus)
  }

  async verifyManufacturerChanged(
    expectedManufacturer: string
  ): Promise<boolean> {
    const currentManufacturer = await this.getManufacturer()
    return currentManufacturer === expectedManufacturer
  }

  async verifyModelNoChanged(expectedModelNo: string): Promise<boolean> {
    const currentModelNo = await this.getModelNo()
    return currentModelNo === expectedModelNo
  }

  async verifySerialNoChanged(expectedSerialNo: string): Promise<boolean> {
    const currentSerialNo = await this.getSerialNo()
    return currentSerialNo === expectedSerialNo
  }

  async verifyPurchaseDateChanged(expectedDate: string): Promise<boolean> {
    const currentDate = await this.getPurchaseDate()
    return currentDate === expectedDate
  }

  async verifyInstallationDateChanged(expectedDate: string): Promise<boolean> {
    const currentDate = await this.getInstallationDate()
    return currentDate === expectedDate
  }

  async verifyWarrantyDateChanged(expectedDate: string): Promise<boolean> {
    const currentDate = await this.getWarrantyDate()
    return currentDate === expectedDate
  }

  async verifyDescriptionChanged(
    expectedDescription: string
  ): Promise<boolean> {
    const currentDescription = await this.getDescription()
    return currentDescription === expectedDescription
  }

  // Bulk verification method for multiple property changes
  async verifyMultiplePropertiesChanged(expectedChanges: {
    assetName?: string
    assetGroup?: string
    location?: string
    workingStatus?: string
    manufacturer?: string
    modelNo?: string
    serialNo?: string
    purchaseDate?: string
    installationDate?: string
    warrantyDate?: string
    description?: string
  }): Promise<{ [key: string]: boolean }> {
    const results: { [key: string]: boolean } = {}

    if (expectedChanges.assetName !== undefined) {
      results.assetName = await this.verifyAssetNameChanged(
        expectedChanges.assetName
      )
    }

    if (expectedChanges.assetGroup !== undefined) {
      results.assetGroup = await this.verifyAssetGroupChanged(
        expectedChanges.assetGroup
      )
    }

    if (expectedChanges.location !== undefined) {
      results.location = await this.verifyLocationChanged(
        expectedChanges.location
      )
    }

    if (expectedChanges.workingStatus !== undefined) {
      results.workingStatus = await this.verifyWorkingStatusChanged(
        expectedChanges.workingStatus
      )
    }

    if (expectedChanges.manufacturer !== undefined) {
      results.manufacturer = await this.verifyManufacturerChanged(
        expectedChanges.manufacturer
      )
    }

    if (expectedChanges.modelNo !== undefined) {
      results.modelNo = await this.verifyModelNoChanged(expectedChanges.modelNo)
    }

    if (expectedChanges.serialNo !== undefined) {
      results.serialNo = await this.verifySerialNoChanged(
        expectedChanges.serialNo
      )
    }

    if (expectedChanges.purchaseDate !== undefined) {
      results.purchaseDate = await this.verifyPurchaseDateChanged(
        expectedChanges.purchaseDate
      )
    }

    if (expectedChanges.installationDate !== undefined) {
      results.installationDate = await this.verifyInstallationDateChanged(
        expectedChanges.installationDate
      )
    }

    if (expectedChanges.warrantyDate !== undefined) {
      results.warrantyDate = await this.verifyWarrantyDateChanged(
        expectedChanges.warrantyDate
      )
    }

    if (expectedChanges.description !== undefined) {
      results.description = await this.verifyDescriptionChanged(
        expectedChanges.description
      )
    }

    return results
  }

  // Verify all properties match expected values (comprehensive check)
  async verifyAllPropertiesMatch(expectedValues: {
    assetName: string
    assetGroup: string
    location: string
    workingStatus: string
    manufacturer: string
    modelNo: string
    serialNo: string
    purchaseDate: string
    installationDate: string
    warrantyDate: string
    description: string
  }): Promise<boolean> {
    const results = await this.verifyMultiplePropertiesChanged(expectedValues)
    return Object.values(results).every((result) => result === true)
  }
}
