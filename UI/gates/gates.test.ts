import { test } from '@playwright/test'
import { GatesData } from './gates.data'
import { GatesPage } from '@ui/gates/gates.page'
import {
  ERROR_TOOLTIPS,
  INVALID_INPUTS,
  LIMITS,
  LOGIN_DATA,
  PROJECTS
} from '@constants'

test.describe('Gates', () => {
  let page
  let gatesPage: GatesPage

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()

    // Initialize page object
    gatesPage = new GatesPage(page)
    await gatesPage.login(page, PROJECTS.SPRINGS, LOGIN_DATA.STAFF_NUMBER)
  })

  test('[GATES-001] Clicking on Gates in Side Navbar', async () => {
    await gatesPage.navigateToGates()

    const isPageTitleValid = await gatesPage.verifyPageTitle()
    await gatesPage.assertTrue(isPageTitleValid)

    const urlContainsGates = await gatesPage.verifyUrlContainsGates()
    await gatesPage.assertTrue(urlContainsGates)
  })

  test('[GATES-002] Adding a new gate with both entry and exit allowed', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.clickAddGate()

    await gatesPage.submitAddGateForm({
      gateName: GatesData.Gates.gateMain,
      allowEntry: true,
      allowExit: true
    })

    // Verify gate created dialog
    const gateCreated = await gatesPage.verifyGateCreatedDialog(
      GatesData.Gates.gateMain
    )
    await gatesPage.assertTrue(gateCreated)
  })

  test('[GATES-003] Adding a new gate with only entry allowed', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.clickAddGate()

    await gatesPage.submitAddGateForm({
      gateName: GatesData.Gates.gateService,
      allowEntry: true,
      allowExit: false
    })

    // Verify gate created dialog
    const gateCreated = await gatesPage.verifyGateCreatedDialog(
      GatesData.Gates.gateService
    )
    await gatesPage.assertTrue(gateCreated)
  })

  test('[GATES-004] Adding a new gate with only exit allowed', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.clickAddGate()

    await gatesPage.submitAddGateForm({
      gateName: GatesData.Gates.gateEmergency,
      allowEntry: false,
      allowExit: true
    })

    // Verify gate created dialog
    const gateCreated = await gatesPage.verifyGateCreatedDialog(
      GatesData.Gates.gateEmergency
    )
    await gatesPage.assertTrue(gateCreated)
  })

  test('[GATES-005] Adding a new gate with neither entry nor exit allowed', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.clickAddGate()

    await gatesPage.submitAddGateForm({
      gateName: GatesData.Gates.gateVisitor,
      allowEntry: false,
      allowExit: false
    })

    // Verify gate created dialog
    const gateCreated = await gatesPage.verifyGateCreatedDialog(
      GatesData.Gates.gateVisitor
    )
    await gatesPage.assertTrue(gateCreated)
  })

  test('[GATES-006] Checking whether added gates are present in the list', async () => {
    await gatesPage.navigateToGates()

    // Verify all added gates exist
    const mainGateExists = await gatesPage.verifyGateExists(
      GatesData.Gates.gateMain
    )
    await gatesPage.assertTrue(mainGateExists)

    const serviceGateExists = await gatesPage.verifyGateExists(
      GatesData.Gates.gateService
    )
    await gatesPage.assertTrue(serviceGateExists)

    const emergencyGateExists = await gatesPage.verifyGateExists(
      GatesData.Gates.gateEmergency
    )
    await gatesPage.assertTrue(emergencyGateExists)

    const visitorGateExists = await gatesPage.verifyGateExists(
      GatesData.Gates.gateVisitor
    )
    await gatesPage.assertTrue(visitorGateExists)
  })

  test('[GATES-007] Verifying gate details from Table on main page', async () => {
    await gatesPage.navigateToGates()

    // Verify Main Gate has both entry and exit allowed (check icons)
    await gatesPage.searchGate(GatesData.Gates.gateMain)
    const mainGateNames = await gatesPage.getAllGateNames()
    await gatesPage.assertTextEquals(mainGateNames[0], GatesData.Gates.gateMain)

    const mainGateEntryAllowed = await gatesPage.verifyAllowEntryIconStatus(
      GatesData.Gates.gateMain,
      true
    )
    await gatesPage.assertTrue(mainGateEntryAllowed)

    const mainGateExitAllowed = await gatesPage.verifyAllowExitIconStatus(
      GatesData.Gates.gateMain,
      true
    )
    await gatesPage.assertTrue(mainGateExitAllowed)

    const mainGateAddedDates = await gatesPage.getAllAddedDates()
    await gatesPage.assertTextEquals(
      mainGateAddedDates[0],
      new Date().toLocaleDateString('en-GB')
    )

    // Verify Service Gate has only entry allowed
    await gatesPage.searchGate(GatesData.Gates.gateService)
    const serviceGateNames = await gatesPage.getAllGateNames()
    await gatesPage.assertTextEquals(
      serviceGateNames[0],
      GatesData.Gates.gateService
    )

    const serviceGateEntryAllowed = await gatesPage.verifyAllowEntryIconStatus(
      GatesData.Gates.gateService,
      true
    )
    await gatesPage.assertTrue(serviceGateEntryAllowed)

    const serviceGateExitAllowed = await gatesPage.verifyAllowExitIconStatus(
      GatesData.Gates.gateService,
      false
    )
    await gatesPage.assertTrue(serviceGateExitAllowed)

    const serviceGateAddedDates = await gatesPage.getAllAddedDates()
    await gatesPage.assertTextEquals(
      serviceGateAddedDates[0],
      new Date().toLocaleDateString('en-GB')
    )
    await gatesPage.clearSearch()
  })

  test('[GATES-008] Opening gate details dialog and verify the details', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.openGateDetails(GatesData.Gates.gateVisitor)

    await gatesPage.waitForGateDetailsDialog()

    // Verify gate details are displayed correctly
    const gateName = await gatesPage.getGateName()
    await gatesPage.assertTextEquals(gateName, GatesData.Gates.gateVisitor)

    const allowEntry = await gatesPage.getAllowEntryStatusFromDetails()
    await gatesPage.assertTextEquals(allowEntry, 'No')

    const allowExit = await gatesPage.getAllowExitStatusFromDetails()
    await gatesPage.assertTextEquals(allowExit, 'No')

    // Verify added by and added date are present
    const addedBy = await gatesPage.getAddedBy()
    await gatesPage.assertTextContains(addedBy, LOGIN_DATA.STAFF_NAME)

    const addedDate = await gatesPage.getAddedDate()
    await gatesPage.assertTextEquals(
      new Date(addedDate).toLocaleDateString('en-GB'),
      new Date().toLocaleDateString('en-GB')
    )
    // Verify updated by and updated date are present
    const lastUpdatedBy = await gatesPage.getLastUpdatedBy()
    await gatesPage.assertTextContains(lastUpdatedBy, LOGIN_DATA.STAFF_NAME)

    const lastUpdatedDate = await gatesPage.getLastUpdatedOn()
    await gatesPage.assertTextEquals(
      new Date(lastUpdatedDate).toLocaleDateString('en-GB'),
      new Date().toLocaleDateString('en-GB')
    )
    await gatesPage.closeDetailsDialog()
  })

  test('[GATES-009] Editing gate details', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.openGateDetails(GatesData.Gates.gateStaff)

    await gatesPage.waitForGateDetailsDialog()

    // Edit the gate
    await gatesPage.clickEdit()
    await gatesPage.submitEditGateForm({
      gateName: GatesData.Gates.gateStaff,
      allowEntry: false,
      allowExit: true
    })

    // Verify changes were saved
    const changesSaved = await gatesPage.verifyChangesSavedToast()
    await gatesPage.assertTrue(changesSaved)
    await gatesPage.closeToast()

    // Verifying updated details after edit
    await gatesPage.openGateDetails(GatesData.Gates.gateStaff)
    await gatesPage.waitForGateDetailsDialog()

    const entryStatusChanged =
      await gatesPage.verifyAllowEntryStatusChanged('No')
    await gatesPage.assertTrue(entryStatusChanged)

    const exitStatusChanged =
      await gatesPage.verifyAllowExitStatusChanged('Yes')
    await gatesPage.assertTrue(exitStatusChanged)

    const modifiedBy = await gatesPage.verifyModifiedBy(LOGIN_DATA.STAFF_NAME)
    await gatesPage.assertTrue(modifiedBy)

    const modifiedDate = await gatesPage.getLastUpdatedOn()
    await gatesPage.assertTextEquals(
      new Date(modifiedDate).toLocaleDateString('en-GB'),
      new Date().toLocaleDateString('en-GB')
    )
    await gatesPage.closeDetailsDialog()
  })

  test('[GATES-010] Clicking on Edit and Going back without making any changes should not display any dialog', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.openGateDetails(GatesData.Gates.gateStaff)

    await gatesPage.waitForGateDetailsDialog()

    // Click edit and then cancel without changes
    await gatesPage.clickEdit()
    await gatesPage.clickDialogCancel()

    // Verify no dialog appears
    const noChangesMade = await gatesPage.verifyNoChangesMade()
    await gatesPage.assertTrue(noChangesMade)
  })

  test('[GATES-011] Deleting Main gate', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.openGateDetails(GatesData.Gates.gateMain)
    await gatesPage.waitForGateDetailsDialog()
    await gatesPage.deleteGate()
    const deletedToast = await gatesPage.verifyGateDeletedToast(
      GatesData.Gates.gateMain
    )
    await gatesPage.assertTrue(deletedToast)
    await gatesPage.closeToast()
  })

  test('[GATES-012] Deleting Service gate', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.openGateDetails(GatesData.Gates.gateService)
    await gatesPage.waitForGateDetailsDialog()
    await gatesPage.deleteGate()
    const deletedToast = await gatesPage.verifyGateDeletedToast(
      GatesData.Gates.gateService
    )
    await gatesPage.assertTrue(deletedToast)
    await gatesPage.closeToast()
  })

  test('[GATES-013] Deleting Emergency gate', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.openGateDetails(GatesData.Gates.gateEmergency)
    await gatesPage.waitForGateDetailsDialog()
    await gatesPage.deleteGate()
    const deletedToast = await gatesPage.verifyGateDeletedToast(
      GatesData.Gates.gateEmergency
    )
    await gatesPage.assertTrue(deletedToast)
    await gatesPage.closeToast()
  })

  test('[GATES-014] Deleting Visitor gate', async () => {
    await gatesPage.navigateToGates()
    await gatesPage.openGateDetails(GatesData.Gates.gateVisitor)
    await gatesPage.waitForGateDetailsDialog()
    await gatesPage.deleteGate()
    const deletedToast = await gatesPage.verifyGateDeletedToast(
      GatesData.Gates.gateVisitor
    )
    await gatesPage.assertTrue(deletedToast)
    await gatesPage.closeToast()
  })

  test('[GATES-015] Verifying deleted gate is not present in the list', async () => {
    await gatesPage.navigateToGates()

    // Verify gate no longer exists
    const gateNotExists = await gatesPage.verifyGateExists(
      GatesData.Gates.gateVisitor
    )
    await gatesPage.assertFalse(gateNotExists)
    await gatesPage.clearSearch()
  })

  test.describe('Validating quick filters on Assets page', () => {
    test.beforeAll('Clicking on navbar item Assets', async () => {
      await gatesPage.navigateToGates()
    })

    test('[GATES-016] Verifying the count of Gates on header section', async () => {
      const toolbarCount = await gatesPage.getToolTipGateCount()
      const actualCount = await gatesPage.getGateCount()
      await gatesPage.assertTrue(actualCount === toolbarCount)
    })

    test("[GATES-017] Verifying the 'Allow Entry' quick filter results", async () => {
      await gatesPage.applyQuickFilter('Allow Entry')
      const entryFilterValid =
        await gatesPage.verifyAllowEntryQuickFilterResults()
      await gatesPage.assertTrue(entryFilterValid)
      await gatesPage.removeQuickFilter('Allow Entry')
    })

    test("[GATES-018] Verifying the 'Allow Exit' quick filter results", async () => {
      await gatesPage.applyQuickFilter('Allow Exit')
      const exitFilterValid =
        await gatesPage.verifyAllowExitQuickFilterResults()
      await gatesPage.assertTrue(exitFilterValid)
      await gatesPage.removeQuickFilter('Allow Exit')
    })

    test("[GATES-019] Verifying both 'Allow Entry' and 'Allow Exit' quick filter results", async () => {
      await gatesPage.applyMultipleQuickFilters(['Allow Entry', 'Allow Exit'])
      const bothFiltersValid = await gatesPage.verifyBothQuickFilterResults()
      await gatesPage.assertTrue(bothFiltersValid)
      await gatesPage.removeMultipleQuickFilters(['Allow Entry', 'Allow Exit'])
    })
  })

  test.describe('Validating search on Gates page', () => {
    test.beforeAll('Clicking on navbar item Gates', async () => {
      await gatesPage.navigateToGates()
    })

    test('[GATES-020] Verifying search results based on Gate Name', async () => {
      // Search by gate name
      await gatesPage.searchGate(GatesData.Gates.gateStaff)
      const searchResultsValid = await gatesPage.verifySearchResults(
        GatesData.Gates.gateStaff
      )
      await gatesPage.assertTrue(searchResultsValid)

      // Verify count matches
      const toolbarCount = await gatesPage.getToolTipGateCount()
      const actualCount = await gatesPage.getGateCount()
      await gatesPage.assertTrue(actualCount === toolbarCount)
    })

    test('[GATES-021] Verifying search with non-existent gate name', async () => {
      // Search by non-existent gate name
      await gatesPage.searchGate('NonExistentGate')
      const searchResultsValid =
        await gatesPage.verifySearchResults('NonExistentGate')
      await gatesPage.assertTrue(searchResultsValid)

      // Clear search
      await gatesPage.clearSearch()
    })
  })

  test.describe('Error Validations on Gate creation', () => {
    test.beforeAll('Clicking on navbar item Gates', async () => {
      await gatesPage.navigateToGates()
    })

    test('[GATES-022] Error text validation while entering existing gate name', async () => {
      await gatesPage.clickAddGate()

      // Test existing gate name error
      await gatesPage.setGateName(GatesData.Gates.gateStaff)
      await gatesPage.clickDialogAddGate()

      const nameError = await gatesPage.verifyFieldError(
        'Name *',
        ' Gate name already exist '
      )
      await gatesPage.assertTrue(nameError)

      // Verify warning icon tooltip
      const warningTooltip = await gatesPage.verifyTooltipMessage(
        'Name *',
        ERROR_TOOLTIPS.INVALID_CHAR_INPUT
      )
      await gatesPage.assertTrue(warningTooltip)
      await gatesPage.clickDialogCancel()
    })

    test('[GATES-023] Entering gate name more than 50 characters', async () => {
      await gatesPage.clickAddGate()

      // Test character limit
      await gatesPage.setGateName(LIMITS.CHAR_LENGTH_50)

      // Verify character count
      await gatesPage.verifyInputLength('Name *', 50)
      await gatesPage.clickDialogCancel()
    })

    test('[GATES-024] Entering invalid inputs to gate name', async () => {
      await gatesPage.clickAddGate()
      // Test invalid input validation
      for (const inputValue of Object.values(INVALID_INPUTS)) {
        await gatesPage.setGateName(inputValue)
        await gatesPage.clickDialogAddGate()

        const invalidError = await gatesPage.verifyFieldError(
          'Name *',
          ' This field is invalid. '
        )
        await gatesPage.assertTrue(invalidError)

        // Verify warning icon tooltip
        const warningTooltip = await gatesPage.verifyTooltipMessage(
          'Name *',
          ERROR_TOOLTIPS.INVALID_CHAR_INPUT
        )
        await gatesPage.assertTrue(warningTooltip)
      }
      await gatesPage.clickDialogCancel()
    })

    test('[GATES-025] Validating the error text when required fields are left empty', async () => {
      await gatesPage.clickAddGate()

      // Try to proceed without filling required fields
      await gatesPage.clickDialogAddGate()

      // Verify error messages
      const nameError = await gatesPage.verifyFieldError(
        'Name *',
        ' This field is mandatory. '
      )
      await gatesPage.assertTrue(nameError)
      await gatesPage.clickDialogCancel()
    })

    test('[GATES-026] Clicking on Add Gate and cancel should go to gates page without any dialog', async () => {
      await gatesPage.clickAddGate()

      // Fill some data and try to cancel
      await gatesPage.setGateName(GatesData.Gates.gateService)
      await gatesPage.setAllowEntry(true)
      await gatesPage.clickDialogCancel()

      // Verify we're back to gates list
      const urlContainsGates = await gatesPage.verifyUrlContainsGates()
      await gatesPage.assertTrue(urlContainsGates)
    })
  })

  test.describe('Switch functionality validation', () => {
    test.beforeEach('Clicking on navbar item Gates', async () => {
      await gatesPage.navigateToGates()
    })

    test('[GATES-027] Verifying switch status updates dynamically', async () => {
      await gatesPage.clickAddGate()

      // Test entry switch
      await gatesPage.setAllowEntry(true)
      let entryStatus = await gatesPage.getAllowEntryStatus()
      await gatesPage.assertTrue(entryStatus === true)

      await gatesPage.setAllowEntry(false)
      entryStatus = await gatesPage.getAllowEntryStatus()
      await gatesPage.assertTrue(entryStatus === false)

      // Test exit switch
      await gatesPage.setAllowExit(true)
      let exitStatus = await gatesPage.getAllowExitStatus()
      await gatesPage.assertTrue(exitStatus === true)

      await gatesPage.setAllowExit(false)
      exitStatus = await gatesPage.getAllowExitStatus()
      await gatesPage.assertTrue(exitStatus === false)
    })
  })
})

test.describe('Concurrent user scenarios', () => {
  let page, context
  let gatesPage: GatesPage

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()

    // Initialize page object
    gatesPage = new GatesPage(page)
    await gatesPage.login(page, PROJECTS.SPRINGS, LOGIN_DATA.STAFF_JAY_NUMBER)
  })

  test('[GATES-028] Verifying the last Modified by details from different staff user login', async () => {
    await gatesPage.navigateToGates()

    // Search for the gate
    await gatesPage.openGateDetails(GatesData.Gates.gateStaff)
    await gatesPage.waitForGateDetailsDialog()

    // Verify last modified by shows the other user
    const modifiedByOtherUser = await gatesPage.verifyModifiedBy(
      LOGIN_DATA.STAFF_NAME
    )
    await gatesPage.assertTrue(modifiedByOtherUser)
    await gatesPage.closeDetailsDialog()
  })

  test('[GATES-029] Verifying the edit details from different staff user login', async () => {
    await gatesPage.navigateToGates()

    // Search for the gate
    await gatesPage.openGateDetails(GatesData.Gates.gateStaff)
    await gatesPage.waitForGateDetailsDialog()

    // Edit gate with different user
    await gatesPage.editGate({
      allowEntry: true,
      allowExit: false
    })

    // Verify changes saved
    const changesSaved = await gatesPage.verifyChangesSavedToast()
    await gatesPage.assertTrue(changesSaved)

    // Verifying updated details after edit
    await gatesPage.openGateDetails(GatesData.Gates.gateStaff)
    await gatesPage.waitForGateDetailsDialog()

    const entryStatusChanged =
      await gatesPage.verifyAllowEntryStatusChanged('Yes')
    await gatesPage.assertTrue(entryStatusChanged)

    // Verify exit status changed
    const exitStatusChanged = await gatesPage.verifyAllowExitStatusChanged('No')
    await gatesPage.assertTrue(exitStatusChanged)

    // Verify modified by shows current user
    const modifiedByCurrentUser = await gatesPage.verifyModifiedBy(
      LOGIN_DATA.STAFF_JAY
    )
    await gatesPage.assertTrue(modifiedByCurrentUser)
  })
})
