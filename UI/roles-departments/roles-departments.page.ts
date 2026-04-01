import { Page, Locator, expect } from '@playwright/test'
import { MainPage, setTimeInput } from '@utils/common-utils'
import { BASE_URL, BUTTON_TEXT, MODULES, URL_ROUTES } from '@constants'
import { CommonSelectorsIcons } from '@ui/selectors'

export class RolesDepartmentsPageObject extends MainPage {
  // Selectors instance
  private selectorsIcons = new CommonSelectorsIcons()

  // Test data properties
  baseURL: string
  departments: {
    readonly automation: string
    readonly automationRename: string
    readonly newTestDepartment: string
  }
  roles: {
    readonly automationRole: string
    readonly automationRoleEdit: string
    readonly singlePermissionRole: string
  }
  permissions: {
    readonly securitySupervisor: string
    readonly adminAccess: string
    readonly advanceAccess: string
  }
  timeSettings: {
    readonly startHour: string
    readonly startMinute: string
    readonly startMeridiem: string
    readonly endHour: string
    readonly endMinute: string
    readonly endMeridiem: string
  }
  reportingManager: string
  messages: {
    readonly emptyRolesMessage: string
    readonly addDepartmentDialog: string
    readonly deleteRolesMessage: string
  }
  selectors: {
    readonly rolesDepartmentsNavItem: string
    readonly addDepartmentButton: string
    readonly departmentNameInput: string
    readonly addDepartmentDialog: string
    readonly addButton: string
    readonly departmentName: string
    readonly editDepartmentIcon: string
    readonly saveButton: string
    readonly searchInput: string
    readonly roleCount: string
    readonly addRoleButton: string
    readonly roleNameInput: string
    readonly reportingManagerSearch: string
    readonly reportingManagerSearchInput: string
    readonly reportingManagerOption: string
    readonly shiftSwitch: string
    readonly nextButton: string
    readonly permissionDropdowns: string
    readonly rolesTable: string
    readonly roleName: string
    readonly rolesDetails: string
    readonly viewDetails: string
    readonly permissionsTab: string
    readonly emptyRolesMessage: string
    readonly headingText: string
    readonly editButton: string
    readonly roleSearchInput: string
  }

  // Page selectors
  readonly addDepartmentButton: Locator
  readonly departmentNameInput: Locator
  readonly addDepartmentDialog: Locator
  readonly addButton: Locator
  readonly departmentName: Locator
  readonly editDepartmentIcon: Locator
  readonly saveButton: Locator
  readonly searchInput: Locator
  readonly roleCount: Locator
  readonly addRoleButton: Locator
  readonly roleNameInput: Locator
  readonly reportingManagerSearch: Locator
  readonly reportingManagerSearchInput: Locator
  readonly reportingManagerOption: Locator
  readonly shiftSwitch: Locator
  readonly nextButton: Locator
  readonly permissionDropdowns: Locator
  readonly rolesTable: Locator
  readonly roleName: Locator
  readonly rolesDetails: Locator
  readonly editButton: Locator
  readonly viewDetails: Locator
  readonly permissionsTab: Locator
  readonly emptyRolesMessage: Locator
  readonly roleSearchInput: Locator

  // Additional locators for dynamic elements
  readonly departmentElement: Locator
  readonly departmentRow: Locator
  readonly dialogMessage: Locator
  readonly roleRow: Locator
  readonly itemName: Locator
  readonly generalCheckbox: Locator
  readonly generalUncheckedCheckboxes: Locator
  readonly generalSelectedCount: Locator
  readonly quickContactsCheckbox: Locator
  readonly quickContactsAdvanceRadio: Locator
  readonly advanceOptionsCheckboxes: Locator
  readonly addContactsCheckbox: Locator
  readonly selectAllCheckbox: Locator
  readonly allMainCheckboxes: Locator
  readonly allMainCheckedBoxes: Locator
  readonly departmentElements: Locator
  readonly permissionsTabButton: Locator

  constructor(page: Page) {
    super(page)

    // Initialize test data
    this.baseURL = BASE_URL
    this.departments = {
      automation: 'Department Automation',
      automationRename: 'Department Automation Rename',
      newTestDepartment: 'New Test Department'
    }
    this.roles = {
      automationRole: 'Automation Role',
      automationRoleEdit: 'Automation Role Edit',
      singlePermissionRole: 'Single permission role'
    }
    this.permissions = {
      securitySupervisor: 'Security Supervisor',
      adminAccess: 'Admin Access',
      advanceAccess: 'Advance Access'
    }
    this.timeSettings = {
      startHour: '10',
      startMinute: '30',
      startMeridiem: 'am',
      endHour: '07',
      endMinute: '15',
      endMeridiem: 'pm'
    }
    this.reportingManager = 'Self'
    this.messages = {
      emptyRolesMessage: 'No Roles have been added for the society',
      addDepartmentDialog: ' Add Department ',
      deleteRolesMessage: 'Delete 2 roles to continue.'
    }
    this.selectors = {
      rolesDepartmentsNavItem: MODULES.ROLES_AND_DEPARTMENTS,
      addDepartmentButton: '.button-base font-weight-600',
      departmentNameInput: 'Enter Department Name',
      addDepartmentDialog: '.add-department-dialog',
      addButton: 'Add',
      departmentName: '.department-name',
      editDepartmentIcon: this.selectorsIcons.editIcon,
      saveButton: BUTTON_TEXT.SAVE,
      searchInput: '.page-header-toolbar .search-input',
      roleCount: '.trailing:has-text("0 Role")',
      addRoleButton: ' Add Role ',
      roleNameInput: 'Role Name',
      reportingManagerSearch: ' Search for Reporting Manager ',
      reportingManagerSearchInput: 'Search',
      reportingManagerOption: '.list-item',
      shiftSwitch: '.shift-switch-wrapper',
      nextButton: BUTTON_TEXT.NEXT,
      permissionDropdowns: '.select-input',
      rolesTable: 'table.roles-table',
      roleName: '.role-name',
      rolesDetails: '.roles-details',
      viewDetails: '.roles-details-btn:has-text("View Details")',
      permissionsTab: 'Permissions',
      emptyRolesMessage: '.heading.font-weight-600',
      headingText: '.heading',
      editButton: BUTTON_TEXT.EDIT,
      roleSearchInput:
        'input.search-input.font-weight-300[placeholder*="Role Name"]'
    }

    // Initialize selectors
    this.addDepartmentButton = page.getByRole('button', {
      name: 'Add Department'
    })
    this.departmentNameInput = page.getByPlaceholder(
      this.selectors.departmentNameInput
    )
    this.addDepartmentDialog = page.locator(this.selectors.addDepartmentDialog)
    this.addButton = this.addDepartmentDialog
      .locator('.button-base')
      .filter({ hasText: this.selectors.addButton })
    this.departmentName = page.locator(this.selectors.departmentName)
    this.editDepartmentIcon = page.locator(this.selectorsIcons.editIcon)
    this.saveButton = page.getByRole('button', {
      name: this.selectors.saveButton
    })
    this.searchInput = page.locator(this.selectors.searchInput)
    this.roleCount = page.locator(this.selectors.roleCount)
    this.addRoleButton = page.getByText(this.selectors.addRoleButton)
    this.roleNameInput = page
      .getByPlaceholder(this.selectors.roleNameInput)
      .nth(1)
    this.reportingManagerSearch = page.getByText(
      this.selectors.reportingManagerSearch
    )
    this.reportingManagerSearchInput = page
      .getByPlaceholder(this.selectors.reportingManagerSearchInput)
      .nth(1)
    this.reportingManagerOption = page
      .locator(this.selectors.reportingManagerOption)
      .nth(0)
    this.shiftSwitch = page.locator('.switch-track')
    this.nextButton = page.getByText(this.selectors.nextButton)
    this.permissionDropdowns = page.locator(this.selectors.permissionDropdowns)
    this.rolesTable = page.locator(this.selectors.rolesTable)
    this.roleName = this.rolesTable.locator(this.selectors.roleName)
    this.rolesDetails = page.locator(this.selectors.rolesDetails)
    this.editButton = page.getByText(BUTTON_TEXT.EDIT)
    this.viewDetails = page.locator(this.selectors.viewDetails)
    this.permissionsTab = page.getByRole('tab', {
      name: this.selectors.permissionsTab
    })
    this.emptyRolesMessage = page.locator(this.selectors.emptyRolesMessage)
    this.roleSearchInput = page.locator(this.selectors.roleSearchInput)
    this.departmentElement = page.locator('.department-name')
    this.departmentRow = page.locator('.department-name')
    this.dialogMessage = page.locator('.dialog-msg')
    this.roleRow = page.locator('tr')
    this.itemName = page.locator('.item-name')
    this.generalCheckbox = page.locator(
      '.main-permission-category-wrapper:has-text("General") mat-checkbox input[type="checkbox"]'
    )
    this.generalUncheckedCheckboxes = page.locator(
      '.main-permission-category-wrapper:has-text("General") mat-checkbox input[type="checkbox"]:not(:checked)'
    )
    this.generalSelectedCount = page.locator(
      '.main-permission-category-wrapper:has-text("General") .selected-count'
    )
    this.quickContactsCheckbox = page.locator(
      '.sub-permission-category-wrapper:has-text("Quick Contacts") mat-checkbox input[type="checkbox"]'
    )
    this.quickContactsAdvanceRadio = page.locator(
      '.sub-permission-category-wrapper:has-text("Quick Contacts") .permission-level-options:has-text("Advance") input[type="radio"]'
    )
    this.advanceOptionsCheckboxes = page.locator(
      '.advance-options-container mat-checkbox input[type="checkbox"]:checked'
    )
    this.addContactsCheckbox = page.locator('input[name="Add Contacts"]')
    this.selectAllCheckbox = page.locator('input[type="checkbox"]').first()
    this.allMainCheckboxes = page.locator(
      '.main-permission-category-wrapper mat-checkbox input[type="checkbox"]'
    )
    this.allMainCheckedBoxes = page.locator(
      '.main-permission-category-wrapper mat-checkbox input[type="checkbox"]:checked'
    )
    this.departmentElements = page.locator('.department-name')
    this.permissionsTabButton = page.locator('.mdc-tab:has-text("Permissions")')
  }

  // Test 2: Add department and verify it is added
  addDepartment = async (
    departmentName: string = this.departments.automation
  ) => {
    await this.addDepartmentButton.click()
    // Wait for the input field to be visible instead of the heading
    await this.departmentNameInput.waitFor({ state: 'visible', timeout: 10000 })
    await this.departmentNameInput.fill(departmentName)
    await this.addButton.click()
  }

  // Add new department with different name
  addNewDepartment = async (
    departmentName: string = this.departments.newTestDepartment
  ) => {
    await this.addDepartmentButton.click()
    // Wait for the input field to be visible instead of the heading
    await this.departmentNameInput.waitFor({ state: 'visible', timeout: 10000 })
    await this.departmentNameInput.fill(departmentName)
    await this.addButton.click()
  }

  verifyDepartmentAdded = async (
    departmentName: string = this.departments.automation
  ) => {
    const departmentElement = this.departmentElement
      .filter({ hasText: departmentName })
      .first()
    await this.assertElementVisible(departmentElement)
    await this.assertElementHasText(departmentElement, departmentName)
  }

  // Test 3: Edit Department name and verify
  editDepartment = async (
    departmentName: string = this.departments.automation,
    newName: string = this.departments.automationRename
  ) => {
    // Find the department row that contains the department name and hover over the entire row
    const departmentRow = this.departmentRow
      .filter({ hasText: departmentName })
      .first()
      .locator('..')
    await departmentRow.hover()
    // Wait for the edit icon to be visible after hover and click it
    //await departmentRow.locator(this.selectorsIcons.editIcon).waitFor({ state: 'visible', timeout: 5000 });
    await departmentRow.locator(this.selectorsIcons.editIcon).click()
    await this.departmentNameInput.fill(newName)
    await this.saveButton.click()
  }

  verifyDepartmentEdited = async (
    newName: string = this.departments.automationRename
  ) => {
    const departmentElement = this.departmentElement
      .filter({ hasText: newName })
      .first()
    await this.assertElementVisible(departmentElement)
    await this.assertElementHasText(departmentElement, newName)
  }

  // Delete department by hovering and clicking delete icon
  deleteDepartmentwithNoRoles = async (
    departmentName: string = this.departments.newTestDepartment
  ) => {
    // Find the department row that contains the department name and hover over the entire row
    const departmentRow = this.departmentRow
      .filter({ hasText: departmentName })
      .first()
      .locator('..')
    await departmentRow.hover()
    // Wait for the delete icon to be visible after hover and click it
    await departmentRow.locator(this.selectorsIcons.deleteIcon).click()
    // Click the delete button in the confirmation dialog
    await this.page.getByRole('button', { name: BUTTON_TEXT.DELETE }).click()
    //Validate toast message
    const toastMessage = await this.getToastText(this.page)
    console.log('Toast message:', toastMessage)
  }

  AssertdeleteDepartmentwithRoles = async (
    departmentName: string = this.departments.automationRename
  ) => {
    // Find the department row that contains the department name and hover over the entire row
    const departmentRow = this.departmentRow
      .filter({ hasText: departmentName })
      .first()
      .locator('..')
    await departmentRow.hover()
    // Wait for the delete icon to be visible after hover and click it
    await departmentRow.locator(this.selectorsIcons.deleteIcon).click()

    // Assert delete button is disabled
    const deleteButton = this.page.getByRole('button', {
      name: BUTTON_TEXT.DELETE
    })
    await this.assertElementDisabled(deleteButton)

    // Assert dialog message text
    await this.assertElementHasText(
      this.dialogMessage,
      this.messages.deleteRolesMessage
    )
    await this.page.getByRole('button', { name: BUTTON_TEXT.CANCEL }).click()
  }

  deleteFirstRoleOfTheDepartment = async () => {
    // Delete first role (2 clicks needed)
    await this.page.getByRole('button', { name: BUTTON_TEXT.DELETE }).click()
    await this.page.waitForTimeout(1000)
    await this.page.getByRole('button', { name: BUTTON_TEXT.DELETE }).click()
    // Get and verify toast message using getToastText
    const toastMessage = await this.getToastText(this.page)
    console.log('Toast message:', toastMessage)
  }

  deleteSecondRoleOfTheDepartment = async () => {
    await this.page
      .getByRole('button', { name: BUTTON_TEXT.DELETE })
      .first()
      .click()
    await this.page.waitForTimeout(1000)
    await this.page
      .getByRole('button', { name: BUTTON_TEXT.DELETE })
      .first()
      .click()
    // Get and verify toast message using getToastText
    const toastMessage = await this.getToastText(this.page)
    console.log('Toast message:', toastMessage)
    await this.page.click(this.selectorsIcons.leftbackIcon)
  }

  deleteDepartment = async (
    departmentName: string = this.departments.automationRename
  ) => {
    // Find the department row that contains the department name and hover over the entire row
    const departmentRow = this.departmentRow
      .filter({ hasText: departmentName })
      .first()
      .locator('..')
    await departmentRow.hover()
    // Wait for the delete icon to be visible after hover and click it
    await departmentRow.locator(this.selectorsIcons.deleteIcon).click()
    // Click the delete button in the confirmation dialog
    await this.page.getByRole('button', { name: BUTTON_TEXT.DELETE }).click()
    //Validate toast message
    const toastMessage = await this.getToastText(this.page)
    console.log('Toast message:', toastMessage)
  }

  // Test 4: Search Department name in search bar and verify department has no roles added
  searchDepartment = async (searchTerm: string) => {
    await this.searchInput.fill(searchTerm)
  }

  verifyDepartmentSearchResults = async (
    departmentName: string = this.departments.automationRename
  ) => {
    const department = this.departmentElement
      .filter({ hasText: departmentName })
      .first()
    await this.assertElementVisible(department)
  }

  verifyDepartmentHasNoRoles = async () => {
    await this.assertElementVisible(this.roleCount.nth(0))
  }

  clickOnDepartment = async (
    departmentName: string = this.departments.automationRename
  ) => {
    await this.departmentElement
      .filter({ hasText: departmentName })
      .first()
      .click()
  }

  // Click on View Details button for a specific role
  clickViewDetails = async (roleName: string = this.roles.automationRole) => {
    // Click directly on the View Details text in the same row as the role
    await this.roleRow
      .filter({ hasText: roleName })
      .getByText('View Details')
      .click()
  }
  clickViewDetailsSinglePermissionRole = async (
    roleName: string = this.roles.singlePermissionRole
  ) => {
    // Click directly on the View Details text in the same row as the role
    await this.roleRow
      .filter({ hasText: roleName })
      .getByText('View Details')
      .click()
  }

  // Test 5: Add role to the department and verify empty roles screen
  verifyEmptyRolesScreen = async () => {
    await this.assertElementHasText(
      this.emptyRolesMessage,
      this.messages.emptyRolesMessage
    )
  }

  addRole = async (
    roleName: string = this.roles.automationRole,
    reportingManager: string = this.reportingManager,
    startHour: string = this.timeSettings.startHour,
    startMinute: string = this.timeSettings.startMinute,
    startMeridiem: string = this.timeSettings.startMeridiem,
    endHour: string = this.timeSettings.endHour,
    endMinute: string = this.timeSettings.endMinute,
    endMeridiem: string = this.timeSettings.endMeridiem,
    firstPermission: string = this.permissions.securitySupervisor,
    secondPermission: string = this.permissions.adminAccess,
    useSinglePermissionRole: boolean = false
  ) => {
    await this.addRoleButton.click()
    const finalRoleName = useSinglePermissionRole
      ? this.roles.singlePermissionRole
      : roleName
    await this.roleNameInput.fill(finalRoleName)
    await this.reportingManagerSearch.click()
    await this.reportingManagerSearchInput.fill(reportingManager)
    await this.assertElementHasText(
      this.reportingManagerOption,
      this.reportingManager
    )
    await this.reportingManagerOption.click()
    await this.shiftSwitch.nth(0).check()
    await setTimeInput(
      this.page,
      'startTime',
      startHour,
      startMinute,
      startMeridiem
    )
    await setTimeInput(this.page, 'endTime', endHour, endMinute, endMeridiem)
    await this.nextButton.click()
    await this.permissionDropdowns.nth(0).click()
    await this.itemName.filter({ hasText: firstPermission }).click()
    await this.permissionDropdowns.nth(1).click()
    await this.itemName.filter({ hasText: secondPermission }).click()
    await this.saveButton.click()
  }

  addSinglePermissionRole = async (
    roleName: string = this.roles.singlePermissionRole,
    reportingManager: string = this.reportingManager,
    startHour: string = this.timeSettings.startHour,
    startMinute: string = this.timeSettings.startMinute,
    startMeridiem: string = this.timeSettings.startMeridiem,
    endHour: string = this.timeSettings.endHour,
    endMinute: string = this.timeSettings.endMinute,
    endMeridiem: string = this.timeSettings.endMeridiem,
    firstPermission: string = this.permissions.securitySupervisor,
    secondPermission: string = this.permissions.adminAccess
  ) => {
    await this.addRoleButton.click()
    await this.roleNameInput.fill(roleName)
    await this.reportingManagerSearch.click()
    await this.reportingManagerSearchInput.fill(reportingManager)
    await this.assertElementHasText(
      this.reportingManagerOption,
      this.reportingManager
    )
    await this.reportingManagerOption.click()
    await this.shiftSwitch.nth(0).check()
    await setTimeInput(
      this.page,
      'startTime',
      startHour,
      startMinute,
      startMeridiem
    )
    await setTimeInput(this.page, 'endTime', endHour, endMinute, endMeridiem)
    await this.nextButton.click()
    await this.permissionDropdowns.nth(0).click()
    await this.itemName.filter({ hasText: firstPermission }).click()
    await this.permissionDropdowns.nth(1).click()
    await this.itemName.filter({ hasText: secondPermission }).click()
    await this.saveButton.click()
  }

  // Test 6: Verify new role is added in the department
  getRolesCount = async () => {
    // Wait for the roles table to be visible first
    await this.rolesTable.waitFor({ state: 'visible', timeout: 10000 })
    const count = await this.roleName.count()
    console.log('Roles found in table: ', count)
    return count
  }

  getAllRoleNames = async () => {
    return await this.roleName.allTextContents()
  }

  verifyRoleAdded = async (roleName: string = this.roles.automationRole) => {
    const roleElement = this.roleName.filter({ hasText: roleName })
    await this.assertElementVisible(roleElement)
  }

  // Test 7: Edit Details and Permissions of a role
  editRole = async (
    roleName: string = this.roles.automationRole,
    newRoleName: string = this.roles.automationRoleEdit,
    newPermission: string = this.permissions.advanceAccess
  ) => {
    // Click the edit button using the existing locator with force
    await this.editButton.click({ force: true })

    await this.roleNameInput.fill(newRoleName)
    await this.permissionsTab.click()
    await this.permissionDropdowns.nth(2).click()
    await this.itemName.filter({ hasText: newPermission }).click()
  }

  // Utility methods
  getDepartmentElement = async (departmentName: string) => {
    return this.departmentName.filter({ hasText: departmentName })
  }

  getRoleElement = async (roleName: string) => {
    return this.roleName.filter({ hasText: roleName })
  }

  waitForPageLoad = async () => {
    await this.page.waitForLoadState('networkidle')
  }

  checkedSingleModule = async () => {
    // Click on the General module checkbox using label text
    await this.generalCheckbox.waitFor({ state: 'visible' })
    await this.generalCheckbox.check()
  }

  AssertModuleIsChecked = async () => {
    // Verify all checkboxes in the General category are checked
    // This checks that there are 0 unchecked checkboxes in the General category
    await this.assertElementCount(this.generalUncheckedCheckboxes, 0)
    // Assert that the General category shows "3 of 3 selected"
    await this.assertElementHasText(
      this.generalSelectedCount,
      '3 of 3 selected'
    )
  }

  // Click, verify unchecked, and assert count
  uncheckedSingleModuleAndAssertCount = async (
    expectedCount: string = '2 of 3 selected'
  ) => {
    // Target the "Quick Contacts" sub-module specifically by its text
    // Click the Quick Contacts checkbox to uncheck it
    await this.quickContactsCheckbox.first().click({ force: true })
    // Verify the count shows 2 of 3 selected
    await this.assertElementHasText(this.generalSelectedCount, expectedCount)
  }

  // Click checked checkbox and radio button
  clickCheckedModuleAndRadioButton = async () => {
    await this.quickContactsCheckbox.first().click({ force: true })

    // Click the Advance radio button specifically for Quick Contacts
    await this.quickContactsAdvanceRadio.click({ force: true })
  }

  // Assert all advance permission checkboxes are selected
  assertAdvancePermissionsSelected = async (expectedCount: number = 4) => {
    await this.assertElementCount(this.advanceOptionsCheckboxes, expectedCount)
  }

  // Click and verify Add Contacts checkbox is unchecked
  uncheckedAddContactsCheckbox = async () => {
    // Click the Add Contacts checkbox
    await this.addContactsCheckbox.click({ force: true })

    // Verify the checkbox is unchecked
    await this.assertElementNotChecked(this.addContactsCheckbox)
    await this.quickContactsCheckbox.first().click({ force: true })
    await this.generalCheckbox.check()
  }

  // Verify Add Contacts checkbox is unchecked
  verifyAddContactsCheckboxIsUnchecked = async () => {
    await this.assertElementNotChecked(this.addContactsCheckbox)
  }

  // Click on Select All checkbox
  clickSelectAll = async () => {
    await this.selectAllCheckbox.click()
  }

  // Verify all modules are selected/checked
  verifyAllModulesSelected = async () => {
    const totalCount = await this.allMainCheckboxes.count()

    await this.assertElementCount(this.allMainCheckedBoxes, totalCount)
    await this.addContactsCheckbox.click({ force: true })
  }

  SavePermissionsChanges = async () => {
    await this.page.getByText(BUTTON_TEXT.SAVE).click()
    await this.page.getByText(BUTTON_TEXT.SAVE).click()
  }

  searchRoleInput = async (searchText: string = this.roles.automationRole) => {
    await this.roleSearchInput.click()
    await this.roleSearchInput.fill(searchText)
  }

  clickLeftBackIcon = async () => {
    await this.page.click(this.selectorsIcons.leftbackIcon)
  }

  // Get all department names as an array
  getAllDepartmentNames = async () => {
    const departmentNames = await this.departmentElements.allTextContents()
    console.log('All department names:', departmentNames)
    return departmentNames
  }

  // Get roles count and names for verification
  getRolesCountAndNames = async () => {
    const count = await this.getRolesCount()
    console.log('Total roles: ', count)
    const roleNames = await this.getAllRoleNames()
    console.log('Role Names: ', roleNames)
  }

  // Verify department is deleted by comparing arrays
  verifyDepartmentDeleted = async (
    departmentName: string,
    oldDepartmentList: string[]
  ) => {
    const newDepartmentList = await this.getAllDepartmentNames()
    const isDeleted = !newDepartmentList.includes(departmentName)
    const oldCount = oldDepartmentList.length
    const newCount = newDepartmentList.length
    console.log(`Department "${departmentName}" deleted: ${isDeleted}`)
    console.log(`Department count - Before: ${oldCount}, After: ${newCount}`)
    return isDeleted && newCount === oldCount - 1
  }

  switchTabandEditPermission = async () => {
    await this.editButton.click()
    //UI is taking time to load the edit button, so waiting for 1 second
    await this.page.waitForTimeout(1000)
    await this.permissionsTabButton.click()
  }
}
