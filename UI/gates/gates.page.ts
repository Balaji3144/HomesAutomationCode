import { Locator, Page } from '@playwright/test'
import { GatesData } from '@ui/gates/gates.data'
import { MainPage } from '@utils/common-utils'
import { BUTTON_TEXT, MODULES } from '@constants'

export class GatesPage extends MainPage {
  // Header and navigation locators
  readonly gatesHeaderText: Locator
  readonly gatesSearchBar: Locator
  readonly addGateButton: Locator
  readonly gatesToolbarText: Locator
  readonly gatesSortIcon: Locator
  readonly quickFilterButtons: Locator

  // Table and data locators
  readonly gatesTable: Locator
  readonly gateRows: Locator
  readonly gateNames: Locator
  readonly allowEntryIcons: Locator
  readonly allowExitIcons: Locator
  readonly addedDates: Locator
  readonly viewDetailsLinks: Locator
  readonly gatesEmptyScreen: Locator

  // Add/ Edit dialog locators
  readonly addGateDialogHeader: Locator
  readonly editGateDialogHeader: Locator
  readonly gateNameInput: Locator
  readonly allowEntrySwitch: Locator
  readonly allowExitSwitch: Locator
  readonly allowEntryStatus: Locator
  readonly allowExitStatus: Locator
  readonly dialogAddGateButton: Locator
  readonly dialogSaveButton: Locator
  readonly dialogCancelButton: Locator
  readonly dialogCloseIcon: Locator
  readonly discardChangesDialog: Locator

  // Details dialog locators
  readonly detailsDialogHeader: Locator
  readonly editButton: Locator
  readonly deleteButton: Locator
  readonly closeButton: Locator
  readonly gateName: Locator
  readonly allowEntryIcon: Locator
  readonly allowExitIcon: Locator
  readonly allowEntryValue: Locator
  readonly allowExitValue: Locator
  readonly addedDate: Locator
  readonly addedBy: Locator
  readonly lastUpdatedOn: Locator
  readonly lastUpdatedBy: Locator

  // Delete confirmation dialog locators
  readonly deleteDialogTitle: Locator
  readonly deleteDialogMessage: Locator
  readonly confirmDeleteButton: Locator
  readonly cancelDeleteButton: Locator

  // Error and validation locators
  readonly errorMessages: Locator
  readonly tooltipIcon: Locator
  readonly tooltipMessage: Locator

  constructor(page: Page) {
    super(page)
    this.page = page

    // Header and navigation locators
    this.gatesHeaderText = page.locator(this.headingText, {
      hasText: ' Gates '
    })
    this.gatesSearchBar = page.locator(this.searchBar)
    this.addGateButton = page.locator(this.button, {
      hasText: ' Add New Gate '
    })
    this.gatesToolbarText = page.locator(this.toolbarText)
    this.gatesSortIcon = page.locator(this.sortIcon)
    this.quickFilterButtons = page.locator(this.chipButton)

    // Table and data
    this.gatesTable = page.locator(GatesData.selectors.gatesTable)
    this.gateRows = this.gatesTable.locator('tr:has(td)')
    this.gateNames = this.gatesTable.locator(GatesData.selectors.gateName)
    this.allowEntryIcons = this.gatesTable
      .locator('tr td:nth-child(2)')
      .locator(GatesData.selectors.gateStatus)
    this.allowExitIcons = this.gatesTable
      .locator('tr td:nth-child(3)')
      .locator(GatesData.selectors.gateStatus)
    this.addedDates = this.gatesTable.locator('tr td:nth-child(4)')
    this.viewDetailsLinks = this.gatesTable.locator(this.button, {
      hasText: BUTTON_TEXT.VIEW_DETAILS
    })
    this.gatesEmptyScreen = page.locator(this.emptyScreen)

    // Add/ Edit dialog locators
    this.addGateDialogHeader = page.locator(
      GatesData.selectors.addGateDialog + ' ' + this.dialogTitle,
      {
        hasText: 'Add New Gate'
      }
    )
    this.editGateDialogHeader = page.locator(this.dialogTitle, {
      hasText: 'Edit Gate'
    })
    this.gateNameInput = this.getLocatorByLabel(page, 'Name *', this.inputField)
    this.allowEntrySwitch = page
      .locator(GatesData.selectors.switchesListItem, { hasText: 'Allow Entry' })
      .locator('.switch-track')
    this.allowExitSwitch = page
      .locator(GatesData.selectors.switchesListItem, { hasText: 'Allow Exit' })
      .locator('.switch-track')
    this.allowEntryStatus = page
      .locator(GatesData.selectors.switchesListItem, { hasText: 'Allow Entry' })
      .locator('.switch-text')
    this.allowExitStatus = page
      .locator(GatesData.selectors.switchesListItem, { hasText: 'Allow Exit' })
      .locator('.switch-text')
    this.dialogAddGateButton = page.locator(
      GatesData.selectors.addGateDialog + ' ' + this.button,
      {
        hasText: ' Add '
      }
    )
    this.dialogSaveButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.SAVE
    })
    this.dialogCancelButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.CANCEL
    })
    this.dialogCloseIcon = page.locator(this.closeIcon)
    this.discardChangesDialog = page.locator(this.dialogAlert)

    // Details dialog locators
    this.detailsDialogHeader = page.locator(this.dialogTitle, {
      hasText: 'Gate'
    })
    this.editButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.EDIT
    })
    this.deleteButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.DELETE
    })
    this.closeButton = page.locator(this.dialogHeader).locator(this.closeIcon)
    this.gateName = page
      .locator('.label-name', { hasText: 'Name' })
      .locator('..')
      .locator('.label-text')
    this.allowEntryIcon = page
      .locator('.label-name', { hasText: 'Allow Entry' })
      .locator('..')
      .locator('.label-text i')
    this.allowExitIcon = page
      .locator('.label-name', { hasText: 'Allow Exit' })
      .locator('..')
      .locator('.label-text i')
    this.allowEntryValue = page
      .locator('.label-name', { hasText: 'Allow Entry' })
      .locator('..')
      .locator('.label-text')
    this.allowExitValue = page
      .locator('.label-name', { hasText: 'Allow Exit' })
      .locator('..')
      .locator('.label-text')
    this.addedDate = page
      .locator('.label-name', { hasText: 'Added on' })
      .locator('..')
      .locator('.label-text')
    this.addedBy = page
      .locator('.label-name', { hasText: 'Added by' })
      .locator('..')
      .locator('.label-text')
    this.lastUpdatedOn = page
      .locator('.label-name', { hasText: 'Last updated on' })
      .locator('..')
      .locator('.label-text')
    this.lastUpdatedBy = page
      .locator('.label-name', { hasText: 'Last updated by' })
      .locator('..')
      .locator('.label-text')

    // Delete confirmation dialog locators
    this.deleteDialogTitle = page.locator(
      this.dialogAlert + ' ' + this.dialogTitle,
      { hasText: 'Delete' }
    )
    this.deleteDialogMessage = page.locator(
      this.dialogAlert + ' ' + this.dialogMsg
    )
    this.confirmDeleteButton = page.locator(
      this.dialogAlert + ' ' + this.button,
      { hasText: BUTTON_TEXT.DELETE }
    )
    this.cancelDeleteButton = page.locator(
      this.dialogAlert + ' ' + this.button,
      { hasText: BUTTON_TEXT.CANCEL }
    )

    // Error and validation locators
    this.errorMessages = page.locator(this.errorMsgVisible)
    this.tooltipIcon = page.locator(this.warningIcon)
    this.tooltipMessage = page.locator(this.warningMsg)
  }

  // Navigation methods
  async navigateToGates() {
    await this.clicknavbarItem(this.page, MODULES.GATES)
    await this.gatesHeaderText.waitFor()
  }

  // Search methods
  async searchGate(searchTerm: string) {
    await this.gatesSearchBar.fill(searchTerm)
    await this.waitForContentLoad(this.page)
  }

  async clearSearch() {
    await this.gatesSearchBar.clear()
    await this.waitForContentLoad(this.page)
  }

  // List page operations
  async clickAddGate() {
    await this.clickByLocator(this.addGateButton)
    await this.addGateDialogHeader.waitFor()
  }

  async openGateDetails(gateName: string) {
    await this.searchGate(gateName)
    await this.clickByLocator(this.viewDetailsLinks.first())
  }

  // Verification methods
  async verifyPageTitle() {
    return (await this.gatesHeaderText.textContent()).trim() === 'Gates'
  }

  async verifyUrlContainsGates() {
    return this.page.url().includes('/security-operations/gates')
  }

  async verifyGateExists(gateName: string): Promise<boolean> {
    await this.searchGate(gateName)
    const emptyScreen = this.gatesEmptyScreen.locator(this.headingText)
    const isEmptyScreenVisible = await emptyScreen.isVisible()

    if (isEmptyScreenVisible) {
      return false
    }
    const isTableVisible = await this.gatesTable.isVisible()
    if (isTableVisible) {
      const allGateNames = await this.gateNames.allTextContents()
      const exactMatch = allGateNames.some(
        (name) => name.trim() === gateName.trim()
      )
      return exactMatch
    }
    return false
  }

  // ===== COUNT AND DATA METHODS =====
  async getToolTipGateCount(): Promise<number> {
    const text = await this.gatesToolbarText.textContent()
    const count = parseInt((text || '').trim().split(' ')[0])
    return count
  }

  async getGateCount(): Promise<number> {
    // await this.scrollToBottomOfTable()
    return await this.gateRows.count()
  }

  // ===== QUICK FILTER METHODS =====
  async applyQuickFilter(filterName: string) {
    await this.clickByLocator(this.quickFilterButtons, { hasText: filterName })
    await this.waitForContentLoad(this.page)
  }

  async removeQuickFilter(filterName: string) {
    await this.clickByLocator(this.quickFilterButtons, { hasText: filterName })
    await this.waitForContentLoad(this.page)
  }

  async applyMultipleQuickFilters(filterNames: string[]) {
    for (const filterName of filterNames) {
      await this.applyQuickFilter(filterName)
    }
  }

  async removeMultipleQuickFilters(filterNames: string[]) {
    for (const filterName of filterNames) {
      await this.removeQuickFilter(filterName)
    }
  }

  // ===== SEARCH VERIFICATION METHODS =====
  async verifySearchResults(searchKey: string): Promise<boolean> {
    const isTableVisible = await this.gatesTable.isVisible()
    if (!isTableVisible) {
      const emptyText = await this.gatesEmptyScreen
        .locator(this.headingText)
        .textContent()
      console.log('Search results table is not visible. Empty text:', emptyText)
      return emptyText === 'No results found'
    }

    //await this.scrollToBottomOfTable()
    const gateNames = await this.gateNames.allTextContents()

    const searchTerm = searchKey.toLowerCase()
    for (let i = 0; i < gateNames.length; i++) {
      const gateMatch = gateNames[i].toLowerCase().includes(searchTerm)
      if (!gateMatch) {
        return false
      }
    }
    return true
  }

  // ===== SPECIFIC FILTER VERIFICATION METHODS =====
  async verifyQuickFilterResults(iconLocator: Locator): Promise<boolean> {
    const isTableVisible = await this.gatesTable.isVisible()
    if (!isTableVisible) {
      const emptyText = await this.gatesEmptyScreen
        .locator(this.headingText)
        .textContent()
      console.log(
        'Quick filter results table is not visible. Empty text:',
        emptyText
      )
      return emptyText === 'No results found'
    }

    const icons = await iconLocator.all()
    for (const icon of icons) {
      if (!(await icon.locator(this.checkIcon).isVisible())) {
        return false
      }
    }
    return true
  }

  async verifyAllowEntryQuickFilterResults(): Promise<boolean> {
    return await this.verifyQuickFilterResults(this.allowEntryIcons)
  }

  async verifyAllowExitQuickFilterResults(): Promise<boolean> {
    return await this.verifyQuickFilterResults(this.allowExitIcons)
  }

  async verifyBothQuickFilterResults(): Promise<boolean> {
    const entryResults = await this.verifyQuickFilterResults(
      this.allowEntryIcons
    )
    const exitResults = await this.verifyQuickFilterResults(this.allowExitIcons)
    return entryResults && exitResults
  }

  // ===== GETTER METHODS FOR DATA =====
  async getAllGateNames(): Promise<string[]> {
    const names = await this.gateNames.allTextContents()
    return names.map((name) => name.trim())
  }

  async getAllAddedDates(): Promise<string[]> {
    const dates = await this.addedDates.allTextContents()
    return dates.map((date) => date.trim())
  }

  // ===== ICON VERIFICATION METHODS =====
  async verifyIconStatus(
    gateName: string,
    columnIndex: number,
    isAllowed: boolean
  ): Promise<boolean> {
    await this.searchGate(gateName)
    const gateRow = this.gateRows.filter({ hasText: gateName }).first()
    const icon = gateRow
      .locator('td')
      .nth(columnIndex)
      .locator(GatesData.selectors.gateStatus)

    if (isAllowed) {
      return await icon.locator(this.checkIcon).isVisible()
    } else {
      return await icon.locator(this.minusIcon).isVisible()
    }
  }

  async verifyAllowEntryIconStatus(
    gateName: string,
    isAllowed: boolean
  ): Promise<boolean> {
    return await this.verifyIconStatus(gateName, 1, isAllowed)
  }

  async verifyAllowExitIconStatus(
    gateName: string,
    isAllowed: boolean
  ): Promise<boolean> {
    return await this.verifyIconStatus(gateName, 2, isAllowed)
  }

  async setGateName(gateName: string) {
    await this.gateNameInput.fill(gateName)
  }

  private async toggleSwitch(switchLocator: Locator) {
    await this.clickByLocator(switchLocator)
  }

  async setSwitchStatus(
    switchLocator: Locator,
    statusLocator: Locator,
    isEnabled: boolean
  ) {
    const currentStatus = await statusLocator.textContent()
    const isCurrentlyEnabled = currentStatus?.trim().toLowerCase() === 'yes'

    if (isCurrentlyEnabled !== isEnabled) {
      await this.toggleSwitch(switchLocator)
    }
  }

  async setAllowEntry(isEnabled: boolean) {
    await this.setSwitchStatus(
      this.allowEntrySwitch,
      this.allowEntryStatus,
      isEnabled
    )
  }

  async setAllowExit(isEnabled: boolean) {
    await this.setSwitchStatus(
      this.allowExitSwitch,
      this.allowExitStatus,
      isEnabled
    )
  }

  async getAllowEntryStatus(): Promise<boolean> {
    const statusText = await this.allowEntryStatus.textContent()
    return statusText?.trim().toLowerCase() === 'yes'
  }

  async getAllowExitStatus(): Promise<boolean> {
    const statusText = await this.allowExitStatus.textContent()
    return statusText?.trim().toLowerCase() === 'yes'
  }

  async clickDialogAddGate() {
    await this.clickByLocator(this.dialogAddGateButton)
  }

  async clickDialogSave() {
    await this.clickByLocator(this.dialogSaveButton)
  }

  async clickDialogCancel() {
    await this.clickByLocator(this.dialogCancelButton)
    await this.waitForContentLoad(this.page)
  }

  // Complete flow methods
  async submitAddGateForm(gateData: {
    gateName: string
    allowEntry: boolean
    allowExit: boolean
  }) {
    // await this.waitForGateDialog() // UNUSED

    await this.setGateName(gateData.gateName)
    await this.setAllowEntry(gateData.allowEntry)
    await this.setAllowExit(gateData.allowExit)

    await this.clickDialogAddGate()
  }

  async submitEditGateForm(gateData: {
    gateName?: string
    allowEntry?: boolean
    allowExit?: boolean
  }) {
    // await this.waitForEditDialog() // UNUSED

    if (gateData.gateName) {
      await this.setGateName(gateData.gateName)
    }

    if (gateData.allowEntry !== undefined) {
      await this.setAllowEntry(gateData.allowEntry)
    }

    if (gateData.allowExit !== undefined) {
      await this.setAllowExit(gateData.allowExit)
    }

    await this.clickDialogSave()
  }

  //Details dialog methods
  async waitForGateDetailsDialog() {
    await this.detailsDialogHeader.waitFor({ state: 'visible' })
  }

  async getGateName(): Promise<string> {
    const content = await this.gateName.textContent()
    if (content === null) {
      console.warn(
        'Gate Name field returned null - element may not be visible or present'
      )
    }
    return content.trim() || ''
  }

  async getAllowEntryStatusFromDetails(): Promise<string> {
    const content = await this.allowEntryValue.textContent()
    if (content === ' Yes ') {
      this.assertElementHasClass(
        this.allowEntryIcon,
        this.checkIcon.replaceAll('.', '')
      )
    } else if (content === ' No ') {
      this.assertElementHasClass(
        this.allowEntryIcon,
        this.minusIcon.replaceAll('.', '')
      )
    } else if (content === null) {
      console.warn(
        'Allow Entry Status field returned null - element may not be visible or present'
      )
    }
    return content.trim() || ''
  }

  async getAllowExitStatusFromDetails(): Promise<string> {
    const content = await this.allowExitValue.textContent()
    if (content === ' Yes ') {
      this.assertElementHasClass(
        this.allowExitIcon,
        this.checkIcon.replaceAll('.', '')
      )
    } else if (content === ' No ') {
      this.assertElementHasClass(
        this.allowExitIcon,
        this.minusIcon.replaceAll('.', '')
      )
    } else if (content === null) {
      console.warn(
        'Allow Exit Status field returned null - element may not be visible or present'
      )
    }
    return content.trim() || ''
  }

  async getAddedDate(): Promise<string> {
    const content = await this.addedDate.textContent()
    if (content === null) {
      console.warn(
        'Added Date field returned null - element may not be visible or present'
      )
    }
    return content.trim() || ''
  }

  async getAddedBy(): Promise<string> {
    const content = await this.addedBy.textContent()
    if (content === null) {
      console.warn(
        'Added By field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getLastUpdatedOn(): Promise<string> {
    const content = await this.lastUpdatedOn.textContent()
    if (content === null) {
      console.warn(
        'Last Updated On field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getLastUpdatedBy(): Promise<string> {
    const content = await this.lastUpdatedBy.textContent()
    if (content === null) {
      console.warn(
        'Last Updated By field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  // Edit functionality
  async clickEdit() {
    await this.clickByLocator(this.editButton)
  }

  async closeDetailsDialog() {
    await this.clickByLocator(this.closeButton)
  }

  // Delete functionality
  async clickDelete() {
    await this.clickByLocator(this.deleteButton)
  }

  async confirmDelete() {
    await this.clickByLocator(this.confirmDeleteButton)
  }

  async verifyDeleteDialog(): Promise<boolean> {
    const title = await this.deleteDialogTitle.textContent()
    return title === 'Delete Gate'
  }

  async verifyDeleteDialogMessage(): Promise<boolean> {
    const message = await this.deleteDialogMessage.textContent()
    return message === "You can't undo this action"
  }

  // ===== DIALOG HANDLING =====

  async verifyDiscardDialogAppears(): Promise<boolean> {
    return await this.discardChangesDialog.isVisible()
  }

  // Toast validation
  async verifyChangesSavedToast(): Promise<boolean> {
    const expectedMessage = 'Changes have been updated!'
    return await this.validateToastMessage(expectedMessage)
  }

  async verifyGateDeletedToast(gateName: string): Promise<boolean> {
    const expectedMessage = `${gateName} Deleted`
    return await this.validateToastMessage(expectedMessage)
  }

  async validateToastMessage(expectedMessage: string): Promise<boolean> {
    try {
      const toastLocator = await this.getToast(this.page)
      const actualMessage = await toastLocator.textContent()
      return actualMessage?.trim() === expectedMessage
    } catch (error) {
      return false
    }
  }

  async closeToast(): Promise<void> {
    try {
      const closeIcon = this.page
        .locator('.toast-wrapper')
        .locator(this.closeIcon)
      await this.clickByLocator(closeIcon)
    } catch (error) {
      console.warn('No toast to close or error occurred:', error)
    }
  }

  // Dialog validation for gate creation
  async verifyGateCreatedDialog(gateName: string): Promise<boolean> {
    try {
      // Wait for the dialog to appear
      const dialogLocator = this.page.locator(
        GatesData.selectors.gateCompleteDialog
      )
      await dialogLocator.waitFor({ state: 'visible' })

      const messageText = await dialogLocator.textContent()
      const expectedMessage = `${gateName}  added !`
      return messageText?.trim() === expectedMessage
    } catch (error) {
      console.warn('Gate created dialog not found or timed out:', error)
      return false
    }
  }

  // Complete flows
  async editGate(editData: {
    gateName?: string
    allowEntry?: boolean
    allowExit?: boolean
  }) {
    await this.clickEdit()
    await this.submitEditGateForm(editData)
  }

  async deleteGate() {
    await this.clickDelete()
    await this.verifyDeleteDialog()
    await this.verifyDeleteDialogMessage()
    await this.confirmDelete()
  }

  // Verification methods
  private async verifyFieldValue(
    getterMethod: () => Promise<string>,
    expectedValue: string
  ): Promise<boolean> {
    const currentValue = await getterMethod()
    return currentValue === expectedValue
  }

  async verifyAllowEntryStatusChanged(
    expectedStatus: string
  ): Promise<boolean> {
    return await this.verifyFieldValue(
      () => this.getAllowEntryStatusFromDetails(),
      expectedStatus
    )
  }

  async verifyAllowExitStatusChanged(expectedStatus: string): Promise<boolean> {
    return await this.verifyFieldValue(
      () => this.getAllowExitStatusFromDetails(),
      expectedStatus
    )
  }

  async verifyNoChangesMade(): Promise<boolean> {
    return !(await this.verifyDiscardDialogAppears())
  }

  async verifyModifiedBy(expectedUser: string): Promise<boolean> {
    const modifiedBy = await this.getLastUpdatedBy()
    return modifiedBy.includes(expectedUser)
  }

  // Validation and error methods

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

  // Utility methods

  async scrollToBottomOfTable(): Promise<void> {
    const container = this.page.locator(this.tableWrapper)
    let count = 0
    try {
      while (true) {
        await container.evaluate((el) => el.scrollBy(0, el.scrollHeight))
        await this.waitForContentLoad(this.page)
        const newCount = await this.gateRows.count()
        if (newCount === count) break
        count = newCount
      }
    } catch (error) {
      console.warn('Error scrolling to bottom of table:', error)
    }
  }
}
