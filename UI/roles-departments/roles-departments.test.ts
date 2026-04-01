import test, { Page } from '@playwright/test'
import { RolesDepartmentsPageObject } from './roles-departments.page'
import { LOGIN_DATA, PROJECTS, MODULES } from '@constants'
import { PermissionTab, SetPermissions } from '@utils/common-utils'

test.describe('Roles and Departments Test Suite', () => {
  let page: Page
  let rolesDepartmentsPage: RolesDepartmentsPageObject

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()
    rolesDepartmentsPage = new RolesDepartmentsPageObject(page)
    await rolesDepartmentsPage.login(
      page,
      PROJECTS.SPRINGS,
      LOGIN_DATA.STAFF_NUMBER
    )
  })

  test('[ROLES-DEPARTMENTS-001] Navigate to Roles and Departments module', async () => {
    await rolesDepartmentsPage.clicknavbarItem(
      page,
      MODULES.ROLES_AND_DEPARTMENTS
    )
  })

  test('[ROLES-DEPARTMENTS-002] Add department and verify it is added', async () => {
    await rolesDepartmentsPage.addDepartment()
    await rolesDepartmentsPage.verifyDepartmentAdded()
  })

  test('[ROLES-DEPARTMENTS-003] Edit Department name and verify', async () => {
    await rolesDepartmentsPage.editDepartment()
    await rolesDepartmentsPage.verifyDepartmentEdited()
  })

  test('[ROLES-DEPARTMENTS-004] Search Department name and verify department has no roles added', async () => {
    await rolesDepartmentsPage.searchDepartment(
      rolesDepartmentsPage.departments.automationRename
    )
    await rolesDepartmentsPage.verifyDepartmentSearchResults()
    await rolesDepartmentsPage.verifyDepartmentHasNoRoles()
    await rolesDepartmentsPage.clickOnDepartment()
  })

  test('[ROLES-DEPARTMENTS-005] Add role to the department and verify empty roles screen', async () => {
    await rolesDepartmentsPage.verifyEmptyRolesScreen()
    await rolesDepartmentsPage.addRole()
  })

  test('[ROLES-DEPARTMENTS-006] Verify new role is added in the department', async () => {
    await rolesDepartmentsPage.getRolesCountAndNames()
    await rolesDepartmentsPage.verifyRoleAdded()
  })

  test.describe('Role Permissions Management', () => {
    test('[ROLES-DEPARTMENTS-007] Edit Details and Permission of a role', async () => {
      await rolesDepartmentsPage.clickViewDetails()
      await rolesDepartmentsPage.editRole()
    })

    test('[ROLES-DEPARTMENTS-008] Select specific module first and select all modules', async () => {
      await rolesDepartmentsPage.checkedSingleModule()
      await rolesDepartmentsPage.AssertModuleIsChecked()
    })

    test('[ROLES-DEPARTMENTS-009] Assert module checkbox is unchecked when any one sub module is unselected', async () => {
      await rolesDepartmentsPage.uncheckedSingleModuleAndAssertCount()
    })

    test('[ROLES-DEPARTMENTS-010] Verify Advance access for sub module and all Nested modules in sub module', async () => {
      await rolesDepartmentsPage.clickCheckedModuleAndRadioButton()
      await rolesDepartmentsPage.assertAdvancePermissionsSelected()
    })

    test('[ROLES-DEPARTMENTS-011] Verify Unchecked Add contacts checkbox remains unchecked after deselecting and selecting back Submodule and select all', async () => {
      await rolesDepartmentsPage.uncheckedAddContactsCheckbox()
      await rolesDepartmentsPage.verifyAddContactsCheckboxIsUnchecked()
    })
    test('[ROLES-DEPARTMENTS-012] Verify all modules are selected after clicking Select all', async () => {
      await rolesDepartmentsPage.clickSelectAll()
      await rolesDepartmentsPage.verifyAllModulesSelected()
    })
    test('[ROLES-DEPARTMENTS-013] Save all the changes for the roles', async () => {
      await rolesDepartmentsPage.SavePermissionsChanges()
    })
  })

  test('[ROLES-DEPARTMENTS-014] Add another role with single module permission', async () => {
    await rolesDepartmentsPage.addSinglePermissionRole()
    await rolesDepartmentsPage.clickViewDetailsSinglePermissionRole()
    await rolesDepartmentsPage.switchTabandEditPermission()
    await PermissionTab(page, 'Security Supervisor', 'advance')
    await SetPermissions(page, {
      categories: ['Resident Management'],
      subCategories: 'Flats',
      type: 'advance'
    })
    await rolesDepartmentsPage.SavePermissionsChanges()
  })

  test('[ROLES-DEPARTMENTS-015] Search roles in the search bar and verify count', async () => {
    await rolesDepartmentsPage.searchRoleInput()
    await rolesDepartmentsPage.getRolesCountAndNames()
    await rolesDepartmentsPage.clickLeftBackIcon()
  })

  test('[ROLES-DEPARTMENTS-016] Verify Department is deleted with no roles and validate toast message', async () => {
    await rolesDepartmentsPage.addNewDepartment()
    await rolesDepartmentsPage.deleteDepartmentwithNoRoles()
  })

  test('[ROLES-DEPARTMENTS-017] Assert department cannot be deleted if it has roles', async () => {
    await rolesDepartmentsPage.AssertdeleteDepartmentwithRoles()
  })

  test('[ROLES-DEPARTMENTS-018] Delete roles inside the department and delete the department and validate toast message', async () => {
    // Get all department names before deletion
    const oldDepartmentList = await rolesDepartmentsPage.getAllDepartmentNames()
    await rolesDepartmentsPage.clickOnDepartment()
    await rolesDepartmentsPage.clickViewDetails()
    await rolesDepartmentsPage.deleteFirstRoleOfTheDepartment()
    await rolesDepartmentsPage.clickViewDetailsSinglePermissionRole()
    await rolesDepartmentsPage.deleteSecondRoleOfTheDepartment()
    await rolesDepartmentsPage.deleteDepartment()
    // Verify department is actually deleted by comparing arrays
    await rolesDepartmentsPage.verifyDepartmentDeleted(
      rolesDepartmentsPage.departments.automationRename,
      oldDepartmentList
    )
  })
})
