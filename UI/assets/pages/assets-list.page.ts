import { Locator, Page } from '@playwright/test'
import { AssetsData } from '@ui/assets/test-data/assets.data'
import { MainPage } from '@utils/common-utils'
import { BUTTON_TEXT, MODULES } from '@constants'

export interface IFilterObject {
  groups: string[]
  locations: string[]
  geoStatus: string[]
  workStatus: string[]
}

export class AssetsPage extends MainPage {
  // Header and navigation locators
  readonly assetHeaderText: Locator
  readonly assetFilterIcon: Locator
  readonly assetSearchBar: Locator
  readonly calendarIcon: Locator
  readonly assetToolbarText: Locator
  readonly downloadIcon: Locator
  readonly addAssetButton: Locator
  readonly quickFilterButtons: Locator

  // Table and data locators
  readonly assetsTable: Locator
  readonly assetRows: Locator
  readonly assetNames: Locator
  readonly assetGroups: Locator
  readonly assetLocations: Locator
  readonly geoTags: Locator
  readonly assetWorkStatuses: Locator
  readonly eyeIcons: Locator
  readonly assetEmptyScreen: Locator

  // Filter panel locators
  readonly filterPanelHeader: Locator
  readonly applyButton: Locator
  readonly resetAllButton: Locator
  readonly assetFilterDotIcon: Locator

  // Filter dropdown locators
  readonly assetGroupDropdown: Locator
  readonly locationDropdown: Locator
  readonly geoStatusCheckboxes: Locator
  readonly workStatusCheckboxes: Locator

  // Reset filter locators
  readonly resetAssetGroup: Locator
  readonly resetLocation: Locator

  constructor(page: Page) {
    super(page)
    this.page = page

    // Header and navigation
    this.assetHeaderText = page.locator(this.headingText, {
      hasText: 'Assets'
    })
    this.assetSearchBar = page.locator(this.searchBar)
    this.assetFilterIcon = page.locator(this.filterIcon)
    this.calendarIcon = page.locator(this.datePicker)
    this.assetToolbarText = page.locator(this.toolbarText)
    this.downloadIcon = page.locator(AssetsData.selectors.downloadIcon)
    this.addAssetButton = page.locator(this.button, {
      hasText: 'Add Asset'
    })
    this.quickFilterButtons = page.locator(this.chipButton)

    // Table and data
    this.assetsTable = page.locator(AssetsData.selectors.assetTable)
    this.assetRows = page.locator(
      AssetsData.selectors.assetTable + ' tr:has(td)'
    )
    this.assetNames = page.locator(
      AssetsData.selectors.assetTable + ' ' + this.name
    )
    this.assetGroups = page.locator(
      AssetsData.selectors.assetTable + ' ' + AssetsData.selectors.assetGroup
    )
    this.assetLocations = page.locator(
      AssetsData.selectors.assetTable + ' ' + this.location
    )
    this.geoTags = page.locator(
      AssetsData.selectors.assetTable +
        ' ' +
        this.location +
        ' ' +
        this.minusIcon
    )
    this.assetWorkStatuses = page.locator(
      AssetsData.selectors.assetTable +
        ' ' +
        AssetsData.selectors.asssetWorkStatus
    )
    this.eyeIcons = page.locator(
      AssetsData.selectors.assetTable + ' ' + this.eyeIcon
    )
    this.assetEmptyScreen = page.locator(this.emptyScreen)

    // Filter panel
    this.filterPanelHeader = page.locator('.filter-wrapper .main-heading', {
      hasText: 'Filter By'
    })
    this.applyButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.APPLY
    })
    this.resetAllButton = page.locator(this.resetAllFilters, {
      hasText: ' Reset '
    })
    this.assetFilterDotIcon = page.locator(this.filterDotIcon)

    // Filter dropdowns
    this.assetGroupDropdown = this.getLocatorByFilterLabel(
      page,
      'Asset Group',
      this.dropDown
    )
    this.locationDropdown = this.getLocatorByFilterLabel(
      page,
      'Location',
      this.dropDown
    )
    this.geoStatusCheckboxes = page.locator(this.checkboxLabel)
    this.workStatusCheckboxes = page.locator(this.checkboxLabel)

    // Reset filters
    this.resetAssetGroup = this.getLocatorByFilterLabel(
      page,
      'Asset Group',
      this.resetMultiSelect
    )
    this.resetLocation = this.getLocatorByFilterLabel(
      page,
      'Location',
      this.resetMultiSelect
    )
  }

  // ===== NAVIGATION METHODS =====
  async navigateToAssets() {
    await this.clicknavbarItem(this.page, MODULES.ASSETS)
    await this.page.locator(this.headingText, { hasText: 'Assets' }).waitFor()
  }

  async reloadPage() {
    await this.page.reload()
  }

  // ===== SEARCH METHODS =====
  async searchAsset(searchTerm: string) {
    await this.assetSearchBar.fill(searchTerm)
    await this.waitForContentLoad(this.page)
  }

  async clearSearch() {
    await this.assetSearchBar.clear()
    await this.waitForContentLoad(this.page)
  }

  // ===== FILTER PANEL OPERATIONS =====
  async openFilterPanel() {
    await this.clickByLocator(this.assetFilterIcon)
  }

  async closeFilterPanel() {
    await this.clickByLocator(this.assetFilterIcon)
  }

  async applyFilters() {
    await this.clickByLocator(this.applyButton)
    await this.waitForContentLoad(this.page)
  }

  async resetAllAssetFilters() {
    await this.clickByLocator(this.resetAllButton)
  }

  async resetSpecificFilter(filterType: 'Asset Group' | 'Location') {
    const resetMap = {
      'Asset Group': this.resetAssetGroup,
      Location: this.resetLocation
    }
    await this.clickByLocator(resetMap[filterType])
  }

  // ===== FILTER APPLICATION METHODS =====
  async applyAssetGroupFilter(groups: string[]) {
    await this.multiSelectDropDown(this.page, 'Asset Group', groups, true)
  }

  async applyLocationFilter(locations: string[]) {
    await this.multiSelectDropDown(this.page, 'Location', locations, true)
  }

  async applyGeoStatusFilter(geoStatuses: string[]) {
    for (const status of geoStatuses) {
      const checkbox = this.page
        .locator(this.checkboxLabel, { hasText: status })
        .locator(this.checkbox)
        .first()
      await this.clickByLocator(checkbox)
    }
  }

  async applyWorkStatusFilter(workStatuses: string[]) {
    for (const status of workStatuses) {
      const checkbox = this.page
        .locator(this.checkboxLabel, { hasText: status })
        .locator(this.checkbox)
        .first()
      await this.clickByLocator(checkbox)
    }
  }

  // Complete filter application
  async applyCompleteFilters(filterObj: IFilterObject) {
    await this.openFilterPanel()

    if (filterObj.groups.length > 0) {
      await this.applyAssetGroupFilter(filterObj.groups)
    }

    if (filterObj.locations.length > 0) {
      await this.applyLocationFilter(filterObj.locations)
    }

    const geoAndWorkStatus = filterObj.geoStatus.concat(filterObj.workStatus)
    if (geoAndWorkStatus.length > 0) {
      for (const tag of geoAndWorkStatus) {
        const checkbox = this.page
          .locator(this.checkboxLabel, { hasText: tag })
          .locator(this.checkbox)
          .first()
        await this.clickByLocator(checkbox)
      }
    }
    await this.applyFilters()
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

  // ===== ASSET OPERATIONS =====
  async clickAddAsset() {
    await this.clickByLocator(this.addAssetButton)
    await this.page
      .locator(this.headingText, { hasText: ' Add Asset ' })
      .waitFor()
  }

  async openAssetDetails(assetName: string) {
    await this.searchAsset(assetName)
    await this.clickByLocator(this.eyeIcons.first())
  }

  // ===== VERIFICATION METHODS =====
  async verifyPageTitle() {
    return (await this.assetHeaderText.textContent()) === 'Assets'
  }

  async verifyUrlContainsAssets() {
    return this.page.url().includes('/work-management/assets-management')
  }

  async verifyAssetExists(assetName: string): Promise<boolean> {
    await this.searchAsset(assetName)
    const asset = this.assetNames.filter({ hasText: assetName })
    return await asset.isVisible()
  }

  async verifyAssetNotExists(assetName: string): Promise<boolean> {
    await this.searchAsset(assetName)
    const emptyScreen = this.assetEmptyScreen.locator(this.headingText)
    return await emptyScreen.isVisible()
  }

  // ===== COUNT AND DATA METHODS =====
  async getToolTipAssetCount(): Promise<number> {
    const text = await this.assetToolbarText.textContent()
    const count = parseInt((text || '').trim().split(' ')[0])
    return count
  }

  async getAssetCount(): Promise<number> {
    await this.scrollToBottomOfTable()
    return await this.assetRows.count()
  }

  // ===== FILTER VERIFICATION METHODS =====
  async verifyFilteredResults(filterObj: IFilterObject): Promise<boolean> {
    const isTableVisible = await this.assetsTable.isVisible()
    if (!isTableVisible) {
      const emptyText = await this.assetEmptyScreen
        .locator(this.headingText)
        .textContent()
      return emptyText === 'No results found'
    }
    await this.scrollToBottomOfTable()
    const groups = await this.assetGroups.allTextContents()
    const locations = await this.assetLocations.allTextContents()
    const statuses = await this.assetWorkStatuses.allTextContents()
    const geoTags = await this.geoTags.all()

    for (let i = 0; i < groups.length; i++) {
      const groupMatch =
        filterObj.groups.length > 0
          ? filterObj.groups.includes(groups[i].trim())
          : true
      const locationMatch =
        filterObj.locations.length > 0
          ? filterObj.locations.includes(locations[i].trim())
          : true
      const statusMatch =
        filterObj.workStatus.length > 0
          ? filterObj.workStatus.includes(statuses[i].trim())
          : true

      // Geo-tag logic
      let geoMatch = true
      if (filterObj.geoStatus.length > 0) {
        const iconClass = await geoTags[i].getAttribute('class')
        if (iconClass) {
          const geoTag: any = {
            tagged: iconClass.includes('ph-check-circle'),
            untagged: iconClass.includes('ph-minus-circle')
          }
          geoMatch = filterObj.geoStatus.some((tag) => geoTag[tag])
        }
      }

      if (!(groupMatch && locationMatch && geoMatch && statusMatch)) {
        return false
      }
    }
    return true
  }

  async verifyNotGeoTaggedFilterResult() {
    const notGeoTagged = this.page.locator(this.location + ' ' + this.minusIcon)
    const count = await this.getToolTipAssetCount()
    await this.scrollToBottomOfTable()
    const actualCount = await notGeoTagged.count()
    return { expected: count, actual: actualCount }
  }

  async verifyActiveStatusFilterResult() {
    const activeStatus = this.page.locator(
      AssetsData.selectors.asssetWorkStatus,
      { hasText: ' Active ' }
    )
    const count = await this.getToolTipAssetCount()
    await this.scrollToBottomOfTable()
    const actualCount = await activeStatus.count()
    return { expected: count, actual: actualCount }
  }

  async verifyAssetGroupPlaceHolder() {
    const assetGroupPlaceholder = await this.getLocatorByFilterLabel(
      this.page,
      'Asset Group',
      this.selectedDropdownValue
    ).textContent()
    return assetGroupPlaceholder?.trim() === 'Select groups...'
  }

  async verifyLocationPlaceHolder() {
    const assetGroupPlaceholder = await this.getLocatorByFilterLabel(
      this.page,
      'Location',
      this.selectedDropdownValue
    ).textContent()
    return assetGroupPlaceholder?.trim() === 'Select location...'
  }

  async verifyBothNotGeoTaggedAndActiveFilterResult() {
    const notGeoTagged = this.page.locator(this.location + ' ' + this.minusIcon)
    const activeStatus = this.page.locator(
      AssetsData.selectors.asssetWorkStatus,
      { hasText: ' Active ' }
    )
    const count = await this.getToolTipAssetCount()
    await this.scrollToBottomOfTable()
    const notGeoTaggedCount = await notGeoTagged.count()
    const activeStatusCount = await activeStatus.count()

    // Check if both values are the same
    let actualCount: number
    if (notGeoTaggedCount === activeStatusCount) {
      actualCount = notGeoTaggedCount // Assign one of them since they're the same
    } else {
      throw new Error(
        `Filter counts don't match: Not Geo-Tagged (${notGeoTaggedCount}) vs Active Status (${activeStatusCount})`
      )
    }
    return { expected: count, actual: actualCount }
  }

  // ===== SEARCH VERIFICATION METHODS =====
  async verifySearchResults(searchKey: string): Promise<boolean> {
    const isTableVisible = await this.assetsTable.isVisible()
    if (!isTableVisible) {
      const emptyText = await this.assetEmptyScreen
        .locator(this.headingText)
        .textContent()
      return emptyText === 'No results found'
    }

    await this.scrollToBottomOfTable()
    const groups = await this.assetGroups.allTextContents()
    const assets = await this.assetNames.allTextContents()
    const locations = await this.assetLocations.allTextContents()

    const searchTerm = searchKey.toLowerCase()
    for (let i = 0; i < groups.length; i++) {
      const groupMatch = groups[i].toLowerCase().includes(searchTerm)
      const assetMatch = assets[i].toLowerCase().includes(searchTerm)
      const locationMatch = locations[i].toLowerCase().includes(searchTerm)

      if (!(groupMatch || assetMatch || locationMatch)) {
        return false
      }
    }
    return true
  }

  // ===== FILTER STATE VERIFICATION =====
  async verifyFilterDotVisible(): Promise<boolean> {
    return await this.assetFilterDotIcon.isVisible()
  }

  async verifyFilterDotHidden(): Promise<boolean> {
    return await this.assetFilterDotIcon.isHidden()
  }

  // ===== GETTER METHODS FOR DATA =====
  async getAllAssetNames(): Promise<string[]> {
    return await this.assetNames.allTextContents()
  }

  async getAllAssetGroups(): Promise<string[]> {
    return await this.assetGroups.allTextContents()
  }

  async getAllAssetLocations(): Promise<string[]> {
    return await this.assetLocations.allTextContents()
  }

  async getAllAssetWorkStatuses(): Promise<string[]> {
    return await this.assetWorkStatuses.allTextContents()
  }

  // ===== FILTER RESET METHODS =====
  async resetAssetGroupFilter() {
    await this.openFilterPanel()
    await this.clickByLocator(this.resetAssetGroup)
  }

  async resetLocationFilter() {
    await this.openFilterPanel()
    await this.clickByLocator(this.resetLocation)
  }

  async resetAllFiltersAndApply() {
    await this.openFilterPanel()
    await this.resetAllAssetFilters()
    await this.applyFilters()
  }

  // ===== UTILITY METHODS =====
  async scrollToBottomOfTable(): Promise<void> {
    const container = this.page.locator(this.tableWrapper)
    let count = 0
    try {
      while (true) {
        await container.evaluate((el) => el.scrollBy(0, el.scrollHeight))
        await this.waitForContentLoad(this.page)
        const newCount = await this.assetRows.count()
        if (newCount === count) break
        count = newCount
      }
    } catch (error) {
      console.warn('Error scrolling to bottom of table:', error)
    }
  }

  // ===== ADVANCED FILTER SCENARIOS =====
  async applySingleValueFilters(filterObj: IFilterObject) {
    await this.applyCompleteFilters(filterObj)
  }

  async applyMultipleValueFilters(filterObj: IFilterObject) {
    await this.applyCompleteFilters(filterObj)
  }

  async applyCheckboxOnlyFilters(filterObj: IFilterObject) {
    await this.openFilterPanel()
    await this.resetAllAssetFilters()

    const geoAndWorkStatus = filterObj.geoStatus.concat(filterObj.workStatus)
    if (geoAndWorkStatus.length > 0) {
      for (const tag of geoAndWorkStatus) {
        const checkbox = this.page
          .locator(this.checkboxLabel, { hasText: tag })
          .locator(this.checkbox)
          .first()
        await this.clickByLocator(checkbox)
      }
    }

    await this.applyFilters()
  }
}
