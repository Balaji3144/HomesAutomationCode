import test, { Page } from '@playwright/test'
import {
  MODULES,
  PROJECTS,
  LOGIN_DATA,
  TOASTS,
  VALIDATIONS_ERROR_MESSAGES
} from '@constants'
import { HelpdesksetupData } from '@ui/helpdesk-setup/helpdesk-setup.data'
import { HelpdeskSetupPage } from '@ui/helpdesk-setup/helpdesk-setup.page'

let previousCategoryCount: string

let categoryCount1: string
let categoryCount: string

test.describe('Helpdesk Setup', () => {
  let page: Page
  let helpdeskSetup: HelpdeskSetupPage

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()
    helpdeskSetup = new HelpdeskSetupPage(page, context)
    await helpdeskSetup.login(page, PROJECTS.SPRINGS, LOGIN_DATA.STAFF_NUMBER)
  })

  test('[HELPDESK-SETUP-001] Go to Helpdesk Setup from navbar', async () => {
    await helpdeskSetup.clicknavbarItem(page, MODULES.HELPDESK_SETUP)
   previousCategoryCount = await helpdeskSetup.getHeaderCount()
  })

  test('[HELPDESK-SETUP-002] Add Helpdesk Category with Subcategory', async () => {
    await helpdeskSetup.clickAddCategoryButton()
    await helpdeskSetup.fillCategoryAndSubcategory(
      HelpdesksetupData.helpdeskSetup.testCategory.name,
      HelpdesksetupData.helpdeskSetup.testCategory.subCategory
    )
    await helpdeskSetup.verifyAddedSubcategoryInput(
      HelpdesksetupData.helpdeskSetup.testCategory.subCategory
    )
    await helpdeskSetup.clickOnNextButton()
    await helpdeskSetup.selectDepartmentAndRole(
      HelpdesksetupData.helpdeskSetup.testDepartment.deptName,
      HelpdesksetupData.helpdeskSetup.testRole.roleName
    )
    await helpdeskSetup.addEsclateTime(HelpdesksetupData.helpdeskSetup.escalationTime.input)
    await helpdeskSetup.selectEscalateTo(
      HelpdesksetupData.helpdeskSetup.escalateStaffTo.staffName
    )
    await helpdeskSetup.clickOnNextButton()
    await helpdeskSetup.selectDeptandRoleInServiceStaff(
      HelpdesksetupData.helpdeskSetup.testDepartment.deptName,
      HelpdesksetupData.helpdeskSetup.testRole.roleName
    )
  })

  test('HELPDESK-SETUP-003] validate created category', async () => {
    await helpdeskSetup.verifyCategoryAddedDialog()
    await helpdeskSetup.verifyCreatedCategoryAndSupervisor(
      HelpdesksetupData.helpdeskSetup.testCategory.name,
      HelpdesksetupData.helpdeskSetup.testCategory.supervisorNameInTable
    )
  })

 test('[HELPDESK-SETUP-004] Total number of category in the project', async () => {
   const categoryCountNumber = parseInt(previousCategoryCount) + 1
    categoryCount1 = await helpdeskSetup.getHeaderCount()
    await helpdeskSetup.verfiyCategoryCount(categoryCount1, categoryCountNumber)
 })

  test.describe('View And Edit Details', () => {
    test('[HELPDESK-SETUP-005] view details', async () => {
      await helpdeskSetup.clickOnViewDetails()
    })

    test('[HELPDESK-SETUP-006] verfiry added Details in Helpdesk Category with sub cat', async () => {
      await helpdeskSetup.assertVerifyDataInDetails(
        HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.category,
        HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.subcategory,
        HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.department,
        HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.role,
        HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.assigntickets
      )
      await helpdeskSetup.clickOnSubcategoryTab()
      await helpdeskSetup.assertVerifyDataInSubCat(' 1 Sub-Categories added ')
      await helpdeskSetup.clickOnEscalateTab()
      await helpdeskSetup.assertVerifyDataInEscalate(
        HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.turnaroundtime,
        HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.escalateto
      )
    })

    test('[HELPDESK-SETUP-007] Edit Details in Helpdesk Category with sub cat', async () => {
      await helpdeskSetup.editDetailsForCategory(
        HelpdesksetupData.helpdeskSetup.editDetails.subCategory,
        HelpdesksetupData.helpdeskSetup.editDetails.escalateTo
      )
      await helpdeskSetup.assertToastMsg(TOASTS.CHANGES_SAVED)
    })
   })

   test.describe('Add a category using Manual Assign Tickets Option', () => {
    test('[HELPDESK-SETUP-009] Add Category without Subcategory', async () => {
      await helpdeskSetup.clickAddCategoryButton()
      await helpdeskSetup.fillCategoryWithoutSubCat(
        HelpdesksetupData.helpdeskSetup.testCategory.newCatName
      )
      await helpdeskSetup.clickOnNextButton()
      await helpdeskSetup.selectDepartmentAndRole(
        HelpdesksetupData.helpdeskSetup.testDepartment.deptName,
        HelpdesksetupData.helpdeskSetup.testRole.roleName
      )
      await helpdeskSetup.addEsclateTime(HelpdesksetupData.helpdeskSetup.escalationTime.input)
      await helpdeskSetup.selectEscalateTo(
        HelpdesksetupData.helpdeskSetup.escalateStaffTo.staffName
      )
      await helpdeskSetup.clickOnNextButton()
      await helpdeskSetup.selectManualAssignAllTime()
      await helpdeskSetup.verifyCategoryAddedDialog()
    })

    test.describe('View Details', () => {
      test('[HELPDESK-SETUP-010] verfiry added Details in Helpdesk Category with sub cat', async () => {
        await helpdeskSetup.clickViewDetailsWithoutSubCat()
        await helpdeskSetup.assertVerifyDataInDetails(
          HelpdesksetupData.helpdeskSetup.viewDetalisDataWithoutSubCat.category,
          HelpdesksetupData.helpdeskSetup.viewDetalisDataWithoutSubCat.subcategory,
          HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.department,
          HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.role,
          HelpdesksetupData.helpdeskSetup.viewDetalisDataWithoutSubCat.assigntickets
        )
        await helpdeskSetup.clickOnSubcategoryTab()
        await helpdeskSetup.assertVerifyDataInSubCat(' 0 Sub-Categories added ')
        await helpdeskSetup.clickOnEscalateTab()
        await helpdeskSetup.assertVerifyDataInEscalate(
          HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.turnaroundtime,
          HelpdesksetupData.helpdeskSetup.viewDetalisDataWithSubCat.escalateto
        )
        await helpdeskSetup.clickOnCloseIcon()
      })
})

    test('[HELPDESK-SETUP-011] Total number of category in the project', async () => {
      const categoryCountNumber = parseInt(categoryCount1) + 1
      categoryCount = await helpdeskSetup.getHeaderCount()
      await helpdeskSetup.verfiyCategoryCount(
        categoryCount,
        categoryCountNumber
      )
    })
  })

  test.describe('Search category and supervisor Using Searchbar and Validation', () => {
    test('[HELPDESK-Setup-012] Search by asset and check the count', async () => {
      await helpdeskSetup.searchFilter(HelpdesksetupData.helpdeskSetup.searchfilter.category)
      await helpdeskSetup.waitForContentLoad(helpdeskSetup.page)// Required time for loading list
      await helpdeskSetup.verifySearchCount(1, categoryCount)
    })
    test('[HELPDESK-Setup-013] Search by dummy name and check the count', async () => {
      await helpdeskSetup.searchFilter(HelpdesksetupData.helpdeskSetup.searchfilter.supervisor)
      await helpdeskSetup.waitForContentLoad(helpdeskSetup.page)// Required time for loading list
      await helpdeskSetup.verifySearchCount(1, categoryCount)
    })

    test('[HELPDESK-Setup-014] Search by dummycatname and check the count', async () => {
      await helpdeskSetup.searchFilter(HelpdesksetupData.helpdeskSetup.searchfilter.catDummyName)
     await helpdeskSetup.waitForContentLoad(helpdeskSetup.page) // Required time for loading list
      await helpdeskSetup.verifySearchCount(0, categoryCount)
      await helpdeskSetup.clickOnCloseIcon()
    })
  })

  //quick filter

  test.describe('Search with Filters and Validation', () => {
    test('[HELPDESK-Setup-015] Search with category filter and check the count', async () => {
      await page.reload()
      await helpdeskSetup.filterforcategory(
        HelpdesksetupData.helpdeskSetup.quickFilter.Categorydropdown.searchcategory,
        categoryCount
      )
      await helpdeskSetup.resetCatfilter()
    })

    test('[HELPDESK-Setup-016] Search with supervisor filter and check the count', async () => {
      await helpdeskSetup.filterforSupervisor(
        [HelpdesksetupData.helpdeskSetup.quickFilter.Supervisordropdown.searchsupervisor],
        categoryCount
      )
      await helpdeskSetup.resetSupervisorfilter()
    })

    test('[HELPDESK-Setup-017] Search with service staff filter and check the count', async () => {
      await helpdeskSetup.filterforservisestaff(
        [HelpdesksetupData.helpdeskSetup.quickFilter.Servicestaffdropdown.searchservicestaff],
        categoryCount
      )
      await helpdeskSetup.resetServiceStafffilter()
    })
    test('[HELPDESK-Setup-018] Applying Multiple filter', async () => {
      await helpdeskSetup.applyingmultiplefilters(
        HelpdesksetupData.helpdeskSetup.quickFilter.Categorydropdown.searchcategory,
        [HelpdesksetupData.helpdeskSetup.quickFilter.Supervisordropdown.searchsupervisor],
        [HelpdesksetupData.helpdeskSetup.quickFilter.Servicestaffdropdown.searchservicestaff],
        categoryCount
      )
      await helpdeskSetup.applyingoverallreset()
    })
  })

  test.describe('Error Validations', () => {
    test('[HELPDESK-SETUP-019] Error validation for category', async () => {
      await helpdeskSetup.clickAddCategoryButton()
      await helpdeskSetup.clickOnNextButton()
      await helpdeskSetup.verifyErrorMsgForCategory()
    })

    test('[HELPDESK-SETUP-020] Error Validation for department in supervisor tab', async () => {
      await helpdeskSetup.fillCategoryWithoutSubCat('testcase')
      await helpdeskSetup.clickOnNextButton()
    


      await helpdeskSetup.openDropdownInHelpDesk(
        helpdeskSetup.departmentDropdown
      )
      await helpdeskSetup.closeDropdownInHelpDesk(
        helpdeskSetup.departmentDropdown
      )
      await helpdeskSetup.ErrorMessage(
        VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY
      )
    })

    test('[HELPDESK-SETUP-021] Error Validation for role in supervisor tab', async () => {
      await helpdeskSetup.selectDepartment(
        HelpdesksetupData.helpdeskSetup.testDepartment.deptName
      )
      await helpdeskSetup.openDropdownInHelpDesk(helpdeskSetup.roleDropdown)
      await helpdeskSetup.closeDropdownInHelpDesk(helpdeskSetup.roleDropdown)
      await helpdeskSetup.ErrorMessage(
        VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY
      )
    })

    test('[HELPDESK-SETUP-022] Error Validation for escalate to in escalation tab', async () => {
      await helpdeskSetup.selectRole(HelpdesksetupData.helpdeskSetup.testRole.roleName)
      await helpdeskSetup.clickOnNextButton()
      await helpdeskSetup.openDropdownInHelpDesk(helpdeskSetup.escalateToDrop)
      await helpdeskSetup.closeDropdownInHelpDesk(helpdeskSetup.escalateToDrop)
      await helpdeskSetup.ErrorMessage(
        VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY
      )
    })

    test('[HELPDESK-SETUP-023] Error Validation for turn around time in escalation tab', async () => {
      await helpdeskSetup.selectEscalateTo(
        HelpdesksetupData.helpdeskSetup.escalateStaffTo.staffName
      )
      await helpdeskSetup.clickOnNextButton()
      await helpdeskSetup.assertToastMsg(' TAT and Escalate to are required! ')
      await helpdeskSetup.clickOnCloseIcon()
    })
  })

  test.describe('Downloads and Validation', () => {
    test('[HELPDESK-SETUP-024] Verify Default Selection', async () => {
      await helpdeskSetup.Opendownload()
      await helpdeskSetup.verifyListAndDefaultSelection()
    })

    test('[HELPDESK-Setup-025] Verify File type and download', async () => {
      const filename = await helpdeskSetup.getFileName()
      await helpdeskSetup.downloadSetupFile(filename)
    })
  })

  test('[HELPDESK-SETUP-026] Delete category', async () => {
    await helpdeskSetup.clickOnViewDetails()
    await helpdeskSetup.SelectDeleteandCancelButton()
  })
})
