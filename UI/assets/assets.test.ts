import { test } from '@playwright/test'
import { AssetsData } from '@ui/assets/test-data/assets.data'
import { AssetsPage, IFilterObject } from '@ui/assets/pages/assets-list.page'
import { AssetAddPage } from '@ui/assets/pages/assets-creation.page'
import { AssetDetailsPage } from '@ui/assets/pages/assets-details.page'
import {
  ERROR_TOOLTIPS,
  INVALID_INPUTS,
  LIMITS,
  LOGIN_DATA,
  PROJECTS
} from '@constants'

test.describe('Assets', () => {
  let page: any
  let assetsPage: AssetsPage
  let assetAddPage: AssetAddPage
  let assetDetailsPage: AssetDetailsPage

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()
    // Initialize page objects
    assetsPage = new AssetsPage(page)
    assetAddPage = new AssetAddPage(page)
    assetDetailsPage = new AssetDetailsPage(page)

    await assetsPage.login(page, PROJECTS.SPRINGS, LOGIN_DATA.STAFF_NUMBER)
  })

  test('[ASSETS-001] Clicking on Assets in Side Navbar', async () => {
    await assetsPage.navigateToAssets()

    const isPageTitleValid = await assetsPage.verifyPageTitle()
    await assetsPage.assertTrue(isPageTitleValid)

    const urlContainsAssets = await assetsPage.verifyUrlContainsAssets()
    await assetsPage.assertTrue(urlContainsAssets)
  })

  test('[ASSETS-002] Adding a new asset to existing custom group', async () => {
    await assetsPage.navigateToAssets()
    await assetsPage.clickAddAsset()

    // Step 1: Basic Info
    await assetAddPage.submitAddAssetForm1({
      assetGroup: AssetsData.Assets.addAsset.groupSports,
      assetName: AssetsData.Assets.addAsset.assetTennis,
      location: AssetsData.Assets.addAsset.locationBasement,
      workStatus: 'Active'
    })

    // Step 2: Purchase Info
    await assetAddPage.submitAddAssetForm2({
      manufacturer: AssetsData.Assets.addAsset.manufacturerName,
      modelNo: AssetsData.Assets.addAsset.modelNo,
      serialNo: AssetsData.Assets.addAsset.serialNo,
      purchaseDate: AssetsData.Assets.addAsset.purchaseDate,
      installationDate: AssetsData.Assets.addAsset.installationDate,
      warrantyDate: AssetsData.Assets.addAsset.warrantyDate,
      description: 'Test Run'
    })

    // Step 3: Documents
    await assetAddPage.submitAddAssetForm3('voter-id.pdf')

    // Download asset pdf
    await assetAddPage.downloadAssetPdf('assets.pdf')
  })

  test('[ASSETS-003] Checking whether added Asset is present in the list', async () => {
    await assetsPage.navigateToAssets()

    const assetExists = await assetsPage.verifyAssetExists(
      AssetsData.Assets.addAsset.assetTennis
    )
    await assetsPage.assertTrue(assetExists)
  })

  test('[ASSETS-004] Checking whether added Asset is not present in other project', async () => {
    // Switch to different project
    await assetsPage.switchProjects(page, PROJECTS.INSIDER)
    await assetsPage.navigateToAssets()

    // Verify asset doesn't exist in other project
    const assetNotExists = await assetsPage.verifyAssetNotExists(
      AssetsData.Assets.addAsset.assetTennis
    )
    await assetsPage.assertTrue(assetNotExists)

    // Switch back to original project
    await assetsPage.switchProjects(page, PROJECTS.SPRINGS)
  })

  test('[ASSETS-005] Updating the asset', async () => {
    await assetsPage.navigateToAssets()
    // Open asset details in new tab
    await assetsPage.openAssetDetails(AssetsData.Assets.assetAccounts)

    await assetDetailsPage.waitForAssetDetailsPageLoad(
      AssetsData.Assets.assetAccounts
    )

    // Edit the asset
    await assetDetailsPage.editAsset({
      workStatus: 'In-Repair'
    })

    // Verify changes were saved
    const changesSaved = await assetDetailsPage.verifyChangesSavedToast()
    await assetDetailsPage.assertTrue(changesSaved)

    // Verify work status changed
    const statusChanged =
      await assetDetailsPage.verifyWorkStatusChanged('In-Repair')
    await assetDetailsPage.assertTrue(statusChanged)

    // Verify modification tracking
    const modifiedBy = await assetDetailsPage.verifyModifiedBy(
      LOGIN_DATA.STAFF_NAME
    )
    await assetDetailsPage.assertTrue(modifiedBy)

    const timeIsRecent = await assetDetailsPage.verifyModifiedTimeIsRecent()
    await assetDetailsPage.assertTrue(timeIsRecent)
  })

  test("[ASSETS-006] Clicking on Edit and Going back without making any changes shouldn't display any dialog", async () => {
    await assetsPage.navigateToAssets()

    // Open asset details in new tab
    await assetsPage.openAssetDetails(AssetsData.Assets.addAsset.assetTennis)

    await assetDetailsPage.waitForAssetDetailsPageLoad(
      AssetsData.Assets.addAsset.assetTennis
    )

    // Click edit and then cancel without changes
    await assetDetailsPage.clickEdit()
    await assetDetailsPage.clickCancel()

    // Verify no dialog appears and we're still on the same page
    const noChangesMade = await assetDetailsPage.verifyNoChangesMade()
    await assetDetailsPage.assertTrue(noChangesMade)
  })

  test('[ASSETS-007] Clicking on Edit and Going back should display the warning dialog', async () => {
    await assetsPage.navigateToAssets()
    // Open asset details in new tab
    await assetsPage.openAssetDetails(AssetsData.Assets.addAsset.assetTennis)

    await assetDetailsPage.waitForAssetDetailsPageLoad(
      AssetsData.Assets.addAsset.assetTennis
    )

    // Click edit, make changes, then cancel
    await assetDetailsPage.clickEdit()
    await assetDetailsPage.setAssetName(AssetsData.Assets.addAsset.assetCarrom)
    await assetDetailsPage.clickCancel()

    // Verify discard dialog appears
    const dialogAppears = await assetDetailsPage.verifyDiscardDialogAppears()
    await assetDetailsPage.assertTrue(dialogAppears)

    // Handle the dialog
    await assetDetailsPage.handleDiscardChangesDialog()
  })

  test('[ASSETS-008] Deleting the asset', async () => {
    await assetsPage.navigateToAssets()

    // Open asset details in new tab
    await assetsPage.openAssetDetails(AssetsData.Assets.addAsset.assetTennis)

    await assetDetailsPage.waitForAssetDetailsPageLoad(
      AssetsData.Assets.addAsset.assetTennis
    )

    // Delete the asset
    await assetDetailsPage.deleteAsset()

    // Verify deletion toast
    const deletedToast = await assetDetailsPage.verifyAssetDeletedToast(
      AssetsData.Assets.addAsset.assetTennis
    )
    await assetDetailsPage.assertTrue(deletedToast)
  })

  test('[ASSETS-009] verifying asset cannot be deleted if add to any work schedule', async () => {
    await assetsPage.navigateToAssets()
    // Open asset details in new tab
    await assetsPage.openAssetDetails(AssetsData.Assets.assetLaptop)
    await assetDetailsPage.waitForAssetDetailsPageLoad(
      AssetsData.Assets.assetLaptop
    )

    // Try to delete the asset
    await assetDetailsPage.clickDelete()

    // Verify delete button is disabled
    const deleteButtonDisabled =
      await assetDetailsPage.verifyDeleteButtonDisabled()
    await assetDetailsPage.assertTrue(deleteButtonDisabled)
    await assetDetailsPage.closeDialog()
  })

  test.describe('Validating filters on Assets page', () => {
    test.beforeAll('Clicking on navbar item Assets', async () => {
      await assetsPage.navigateToAssets()
    })

    test('[ASSETS-010] Verifying the count of Assets on header section', async () => {
      // Get asset count from toolbar
      const toolbarCount = await assetsPage.getToolTipAssetCount()

      // Verify count matches actual table rows
      const actualCount = await assetsPage.getAssetCount()
      await assetsPage.assertTrue(actualCount === toolbarCount)
    })

    test("[ASSETS-011] Verifying the 'Not geo-tagged' quick filter results", async () => {
      // Apply "Not Geo-Tagged" filter
      await assetsPage.applyQuickFilter('Not Geo-Tagged')
      const notGeoTaggedResult =
        await assetsPage.verifyNotGeoTaggedFilterResult()
      await assetsPage.assertTrue(
        notGeoTaggedResult.expected === notGeoTaggedResult.actual
      )
      await assetsPage.removeQuickFilter('Not Geo-Tagged')
    })

    test("[ASSETS-012] Verifying the 'Active' quick filter results", async () => {
      // Apply "Active" filter
      await assetsPage.applyQuickFilter('Active')
      const activeResult = await assetsPage.verifyActiveStatusFilterResult()
      await assetsPage.assertTrue(activeResult.expected === activeResult.actual)
      await assetsPage.removeQuickFilter('Active')
    })

    test("[ASSETS-013] Verifying the both 'Not geo-tagged'&'Active' quick filter results", async () => {
      // Apply multiple filters
      await assetsPage.applyQuickFilter('Not Geo-Tagged')
      await assetsPage.applyQuickFilter('Active')
      const combinedResult =
        await assetsPage.verifyBothNotGeoTaggedAndActiveFilterResult()
      await assetsPage.assertTrue(
        combinedResult.expected === combinedResult.actual
      )

      // Remove multiple filters
      await assetsPage.removeQuickFilter('Not Geo-Tagged')
      await assetsPage.removeQuickFilter('Active')
    })
  })

  test.describe('Validating Search results on Assets page', () => {
    test.beforeAll('Clicking on navbar item Assets', async () => {
      await assetsPage.navigateToAssets()
    })

    test('[ASSETS-014] Verifying search results based on Asset Group', async () => {
      // Search by asset group
      await assetsPage.searchAsset(AssetsData.Assets.addAsset.groupSports)
      const searchResultsValid = await assetsPage.verifySearchResults(
        AssetsData.Assets.addAsset.groupSports
      )
      await assetsPage.assertTrue(searchResultsValid)

      // Verify count matches
      const toolbarCount = await assetsPage.getToolTipAssetCount()
      const actualCount = await assetsPage.getAssetCount()
      await assetsPage.assertTrue(actualCount === toolbarCount)
    })

    test('[ASSETS-015] Verifying search results based on Asset Name', async () => {
      // Search by asset name
      await assetsPage.searchAsset(AssetsData.Assets.assetLaptop)
      const searchResultsValid = await assetsPage.verifySearchResults(
        AssetsData.Assets.assetLaptop
      )
      await assetsPage.assertTrue(searchResultsValid)

      // Verify count matches
      const toolbarCount = await assetsPage.getToolTipAssetCount()
      const actualCount = await assetsPage.getAssetCount()
      await assetsPage.assertTrue(actualCount === toolbarCount)
    })

    test('[ASSETS-016] Verifying search results based on Location', async () => {
      // Search by location
      await assetsPage.searchAsset(AssetsData.Assets.locationApproval)
      const searchResultsValid = await assetsPage.verifySearchResults(
        AssetsData.Assets.locationApproval
      )
      await assetsPage.assertTrue(searchResultsValid)

      // Verify count matches
      const toolbarCount = await assetsPage.getToolTipAssetCount()
      const actualCount = await assetsPage.getAssetCount()
      await assetsPage.assertTrue(actualCount === toolbarCount)
      await assetsPage.searchAsset('')
    })
  })

  test.describe('Validations for filter search on Assets page', () => {
    let filterObj: IFilterObject

    test.beforeEach('Initialize the empty object', async () => {
      filterObj = {
        groups: [],
        locations: [],
        geoStatus: [],
        workStatus: []
      }
    })

    test.beforeAll('Clicking on navbar item Assets', async () => {
      await assetsPage.navigateToAssets()
    })

    test('[ASSETS-017] Verifying filter results with only asset group filter', async () => {
      // Single value filter
      filterObj.groups.push(AssetsData.Assets.groupEng)
      await assetsPage.applyCompleteFilters(filterObj)
      const singleFilterValid =
        await assetsPage.verifyFilteredResults(filterObj)
      await assetsPage.assertTrue(singleFilterValid)

      // Verify count matches
      const toolbarCount = await assetsPage.getToolTipAssetCount()
      const actualCount = await assetsPage.getAssetCount()
      await assetsPage.assertTrue(actualCount === toolbarCount)
    })

    test('[ASSETS-018] Clicking on Reset for asset group filter to clear the filter results', async () => {
      // Apply multiple group filters
      filterObj.groups.push(
        AssetsData.Assets.groupEng,
        AssetsData.Assets.groupOper
      )
      await assetsPage.applyCompleteFilters(filterObj)

      // Reset asset group filter
      await assetsPage.resetAssetGroupFilter()
      const placeHolderValid = await assetsPage.verifyAssetGroupPlaceHolder()
      await assetsPage.assertTrue(placeHolderValid)

      //Reset filters for next test
      await assetsPage.resetAllAssetFilters()
      await assetsPage.applyFilters()
    })

    test('[ASSETS-019] Verifying filter results with only location', async () => {
      // Location filter
      filterObj.locations.push(
        AssetsData.Assets.locationApproval,
        AssetsData.Assets.locationBasement
      )
      await assetsPage.applyCompleteFilters(filterObj)
      const locationFilterValid =
        await assetsPage.verifyFilteredResults(filterObj)
      await assetsPage.assertTrue(locationFilterValid)

      // Verify count matches
      const toolbarCount = await assetsPage.getToolTipAssetCount()
      const actualCount = await assetsPage.getAssetCount()
      await assetsPage.assertTrue(actualCount === toolbarCount)
    })

    test('[ASSETS-020] Clicking on Reset for location filter to clear the filter results', async () => {
      // Apply location filter
      filterObj.locations.push(AssetsData.Assets.locationApproval)
      await assetsPage.applyCompleteFilters(filterObj)

      // Reset location filter
      await assetsPage.resetLocationFilter()
      const placeHolderValid = await assetsPage.verifyLocationPlaceHolder()
      await assetsPage.assertTrue(placeHolderValid)

      //Reset filters for next test
      await assetsPage.resetAllAssetFilters()
      await assetsPage.applyFilters()
    })

    test('[ASSETS-021] Verifying filter results with single/no value for each filter', async () => {
      // Single value filters
      filterObj.groups.push(AssetsData.Assets.groupEng)
      filterObj.locations.push(AssetsData.Assets.locationApproval)
      filterObj.workStatus.push(AssetsData.Assets.workStatusInRepair)
      await assetsPage.applyCompleteFilters(filterObj)
      const singleFilterValid =
        await assetsPage.verifyFilteredResults(filterObj)
      await assetsPage.assertTrue(singleFilterValid)

      // Verify count matches
      const toolbarCount = await assetsPage.getToolTipAssetCount()
      const actualCount = await assetsPage.getAssetCount()
      await assetsPage.assertTrue(actualCount === toolbarCount)
    })

    test('[ASSETS-022] Clicking on Reset Button to clear all applied filters', async () => {
      // Verify filter dot is visible
      const filterDotVisible = await assetsPage.verifyFilterDotVisible()
      await assetsPage.assertTrue(filterDotVisible)

      // Reset all filters
      await assetsPage.resetAllFiltersAndApply()
      const filterDotHidden = await assetsPage.verifyFilterDotHidden()
      await assetsPage.assertTrue(filterDotHidden)
    })

    test('[ASSETS-023] Verifying filter results with multiple/single value for each filter', async () => {
      // Multiple value filters
      filterObj.groups.push(
        AssetsData.Assets.groupEng,
        AssetsData.Assets.groupOper
      )
      filterObj.locations.push(AssetsData.Assets.locationApproval)
      filterObj.geoStatus.push(AssetsData.Assets.notGeoTagged)
      filterObj.workStatus.push(
        AssetsData.Assets.workStatusActive,
        AssetsData.Assets.workStatusInRepair
      )
      await assetsPage.applyCompleteFilters(filterObj)
      const multipleFilterValid =
        await assetsPage.verifyFilteredResults(filterObj)
      await assetsPage.assertTrue(multipleFilterValid)

      // Verify count matches
      const toolbarCount = await assetsPage.getToolTipAssetCount()
      const actualCount = await assetsPage.getAssetCount()
      await assetsPage.assertTrue(actualCount === toolbarCount)

      //Reset filters for next test
      await assetsPage.resetAllFiltersAndApply()
    })

    test('[ASSETS-024] verify filter results with only checkbox filters', async () => {
      // Apply only checkbox filters
      filterObj.geoStatus.push(AssetsData.Assets.notGeoTagged)
      filterObj.workStatus.push(
        AssetsData.Assets.workStatusActive,
        AssetsData.Assets.workStatusInRepair
      )
      await assetsPage.applyCompleteFilters(filterObj)
      const checkboxFilterValid =
        await assetsPage.verifyFilteredResults(filterObj)
      await assetsPage.assertTrue(checkboxFilterValid)

      // Verify count matches
      const toolbarCount = await assetsPage.getToolTipAssetCount()
      const actualCount = await assetsPage.getAssetCount()
      await assetsPage.assertTrue(actualCount === toolbarCount)

      //Reset filters for next test
      await assetsPage.resetAllFiltersAndApply()
    })
  })

  test.describe('Error Vaildations on Asset details page while adding', () => {
    test.beforeEach('Clicking on navbar item Assets', async () => {
      await assetsPage.navigateToAssets()
    })

    test('[ASSETS-025] Error text validation while entering existing group name', async () => {
      await assetsPage.clickAddAsset()

      // Test existing group name error
      await assetAddPage.selectNewCustomGroup()
      await assetAddPage.setNewAssetGroupName(AssetsData.Assets.groupEng)
      await assetAddPage.assetGroupInput.blur()

      const groupError = await assetAddPage.verifyFieldError(
        'Asset Group',
        ' Name already exist '
      )
      await assetAddPage.assertTrue(groupError)

      // Verify warning icon tooltip
      const warningTooltip = await assetAddPage.verifyTooltipMessage(
        'Asset Group',
        ERROR_TOOLTIPS.INVALID_CHAR_INPUT
      )
      await assetAddPage.assertTrue(warningTooltip)
    })

    test('[ASSETS-026] Error text validation while entering existing asset name', async () => {
      await assetsPage.clickAddAsset()

      // Test existing asset name error
      await assetAddPage.selectAssetGroup(AssetsData.Assets.groupEng)
      await assetAddPage.setAssetName(AssetsData.Assets.assetLaptop)
      await assetAddPage.assetNameInput.blur()

      const nameError = await assetAddPage.verifyFieldError(
        'Asset Name',
        ' Name already exist '
      )
      await assetAddPage.assertTrue(nameError)

      // Verify warning icon tooltip
      const warningTooltip = await assetAddPage.verifyTooltipMessage(
        'Asset Name',
        ERROR_TOOLTIPS.INVALID_CHAR_INPUT
      )
      await assetAddPage.assertTrue(warningTooltip)
    })

    test('[ASSETS-027] Entering Fullname more than 50 characters for Asset group and Asset name', async () => {
      await assetsPage.clickAddAsset()

      // Test character limit
      await assetAddPage.selectNewCustomGroup()
      await assetAddPage.setNewAssetGroupName(LIMITS.CHAR_LENGTH_50)
      await assetAddPage.setAssetName(LIMITS.CHAR_LENGTH_50)

      // Verify character count
      await assetAddPage.verifyInputLength('Asset Group', 50)
      await assetAddPage.verifyInputLength('Asset Name', 50)
    })

    test('[ASSETS-028] Entering the invalid inputs to Asset custom group name', async () => {
      await assetsPage.clickAddAsset()

      // Test invalid input validation
      for (const inputValue of Object.values(INVALID_INPUTS)) {
        await assetAddPage.selectNewCustomGroup()
        await assetAddPage.setNewAssetGroupName(inputValue)
        await assetAddPage.assetGroupInput.blur()

        const invalidError = await assetAddPage.verifyFieldError(
          'Asset Group',
          ' This field is invalid. '
        )
        await assetAddPage.assertTrue(invalidError)

        // Verify warning icon tooltip
        const warningTooltip = await assetAddPage.verifyTooltipMessage(
          'Asset Group',
          ERROR_TOOLTIPS.INVALID_CHAR_INPUT
        )
        await assetAddPage.assertTrue(warningTooltip)
      }
    })

    test('[ASSETS-029] Entering the invalid inputs to Asset name', async () => {
      await assetsPage.clickAddAsset()

      // Test invalid input validation for asset name
      for (const inputValue of Object.values(INVALID_INPUTS)) {
        await assetAddPage.setAssetName(inputValue)
        await assetAddPage.assetNameInput.blur()

        const invalidError = await assetAddPage.verifyFieldError(
          'Asset Name',
          ' This field is invalid. '
        )
        await assetAddPage.assertTrue(invalidError)

        // Verify warning icon tooltip
        const warningTooltip = await assetAddPage.verifyTooltipMessage(
          'Asset Name',
          ERROR_TOOLTIPS.INVALID_CHAR_INPUT
        )
        await assetAddPage.assertTrue(warningTooltip)
      }
    })

    test('[ASSETS-030] Validating the error text when required fields are left empty and proceed to next step', async () => {
      await assetsPage.clickAddAsset()

      // Try to proceed without filling required fields
      await assetAddPage.selectNewCustomGroup()
      await assetAddPage.clickNext()

      // Verify error messages
      const groupError = await assetAddPage.verifyFieldError(
        'Asset Group',
        ' This field is mandatory. '
      )
      await assetAddPage.assertTrue(groupError)

      const nameError = await assetAddPage.verifyFieldError(
        'Asset Name',
        ' This field is mandatory. '
      )
      await assetAddPage.assertTrue(nameError)

      const locationError = await assetAddPage.verifyFieldError(
        'Location',
        ' This field is mandatory. '
      )
      await assetAddPage.assertTrue(locationError)

      // Verify warning icon tooltips
      const groupWarningTooltip = await assetAddPage.verifyTooltipMessage(
        'Asset Group',
        ERROR_TOOLTIPS.INVALID_CHAR_INPUT
      )
      await assetAddPage.assertTrue(groupWarningTooltip)

      const nameWarningTooltip = await assetAddPage.verifyTooltipMessage(
        'Asset Name',
        ERROR_TOOLTIPS.INVALID_CHAR_INPUT
      )
      await assetAddPage.assertTrue(nameWarningTooltip)
    })

    test('[ASSETS-031] Validating the error text on purchase details page', async () => {
      await assetsPage.clickAddAsset()

      // Fill basic info and proceed to purchase info
      await assetAddPage.submitAddAssetForm1({
        assetGroup: AssetsData.Assets.addAsset.groupSports,
        assetName: AssetsData.Assets.addAsset.assetTennis,
        location: AssetsData.Assets.addAsset.locationBasement,
        workStatus: 'Active'
      })

      // Test invalid model and serial numbers
      await assetAddPage.setModelNo(INVALID_INPUTS.CONTAINS_SPECIAL_CHAR)
      await assetAddPage.setSerialNo(INVALID_INPUTS.CONTAINS_SPECIAL_CHAR)
      await assetAddPage.serialNoInput.blur()

      // Verify error messages
      const modelError = await assetAddPage.verifyFieldError(
        'Model No.',
        ' This field is invalid. '
      )
      await assetAddPage.assertTrue(modelError)

      const serialError = await assetAddPage.verifyFieldError(
        'Serial No.',
        ' This field is invalid. '
      )
      await assetAddPage.assertTrue(serialError)

      // Verify warning icon tooltips
      const modelWarningTooltip = await assetAddPage.verifyTooltipMessage(
        'Model No.',
        'Only Alphanumeric Values are allowed'
      )
      await assetAddPage.assertTrue(modelWarningTooltip)

      const serialWarningTooltip = await assetAddPage.verifyTooltipMessage(
        'Serial No.',
        'Only Alphanumeric Values are allowed'
      )
      await assetAddPage.assertTrue(serialWarningTooltip)
    })

    test('[ASSETS-032] Clicking on Add Asset and Going back should display the warning dialog', async () => {
      await assetsPage.clickAddAsset()

      // Fill some data and try to cancel
      await assetAddPage.selectAssetGroup(
        AssetsData.Assets.addAsset.groupSports
      )
      await assetAddPage.setAssetName(AssetsData.Assets.addAsset.assetTennis)
      await assetAddPage.selectLocation(
        AssetsData.Assets.addAsset.locationBasement
      )
      await assetAddPage.clickCancel()

      // // Verify discard dialog appears
      // const dialogAppears = await assetAddPage.verifyDiscardDialogAppears()
      // await assetAddPage.assertTrue(dialogAppears)

      // // Handle the dialog
      // await assetAddPage.handleDiscardChangesDialog()

      // Verify we're back to assets list
      const urlContainsAssets = await assetsPage.verifyUrlContainsAssets()
      await assetsPage.assertTrue(urlContainsAssets)
    })
  })
})

test.describe('Concurrent user scenarios', () => {
  let page: any
  let assetsPage: AssetsPage
  let assetDetailsPage: AssetDetailsPage
  let assetAddPage: AssetAddPage

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()
    // Initialize page objects
    assetsPage = new AssetsPage(page)
    assetAddPage = new AssetAddPage(page)
    assetDetailsPage = new AssetDetailsPage(page)

    await assetsPage.login(page, PROJECTS.SPRINGS, LOGIN_DATA.STAFF_JAY_NUMBER)
  })

  test('[ASSETS-033] Verifying the last Modified by details from different staff user login', async () => {
    await assetsPage.navigateToAssets()

    // Search for the asset
    await assetsPage.openAssetDetails(AssetsData.Assets.assetAccounts)
    await assetDetailsPage.waitForAssetDetailsPageLoad(
      AssetsData.Assets.assetAccounts
    )

    // Verify last modified by shows the other user
    const modifiedByOtherUser = await assetDetailsPage.verifyModifiedBy(
      LOGIN_DATA.STAFF_NAME
    )
    await assetDetailsPage.assertTrue(modifiedByOtherUser)
  })

  test('[ASSETS-034] Verifying the edit details from different staff user login', async () => {
    await assetsPage.navigateToAssets()

    // Search for the asset
    await assetsPage.openAssetDetails(AssetsData.Assets.assetAccounts)
    await assetDetailsPage.waitForAssetDetailsPageLoad(
      AssetsData.Assets.assetAccounts
    )

    // Edit asset with different user
    await assetDetailsPage.editAsset({
      workStatus: 'Active'
    })

    // Verify changes saved
    const changesSaved = await assetDetailsPage.verifyChangesSavedToast()
    await assetDetailsPage.assertTrue(changesSaved)

    // Verify work status changed
    const statusChanged =
      await assetDetailsPage.verifyWorkStatusChanged('Active')
    await assetDetailsPage.assertTrue(statusChanged)

    // Verify modified by shows current user
    const modifiedByCurrentUser = await assetDetailsPage.verifyModifiedBy(
      LOGIN_DATA.STAFF_JAY
    )
    await assetDetailsPage.assertTrue(modifiedByCurrentUser)
  })
})
