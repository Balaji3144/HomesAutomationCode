import test, { BrowserContext, Page } from '@playwright/test'
const fs = require('fs')
import { HelpersPage } from './helpers.page'
import {
  PROJECTS,
  LOGIN_DATA,
  MODULES,
  VALIDATIONS_ERROR_MESSAGES,
  BUTTON_TEXT
} from '../../constants'

test.describe('Helpers', () => {
  let page: Page
  let helpers: HelpersPage
  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()
    helpers = new HelpersPage(page, context)
    await helpers.login(page, PROJECTS.SPRINGS, LOGIN_DATA.STAFF_NUMBER)
  })

  test('[HELPERS-001] Clicking on helpers in Side Navbar', async () => {
    await helpers.clicknavbarItem(page, MODULES.HELPERS)
  })

  test('[HELPERS-002] Checking whether a Helper is present in the list', async () => {
    await helpers.helperNameCheck()
  })

  test('[HELPERS-003] Adding a helper', async () => {
    await helpers.addHelperStep1()
    await helpers.addHelperStep2()
    await helpers.addHelperStep3()
  })

  test('[HELPERS-004] Aadhar card masking verification', async () => {
    await helpers.openAadharCard()
    await helpers.downloadAndverify('masked-aadhaar-card')
    await helpers.closeDialog()
  })

  test('[HELPERS-005] Editing a helper', async () => {
    await helpers.clickEditHelper()
    await helpers.editHelperStep1()
    await helpers.editHelperStep2()
  })
  test('[HELPERS-006] KYC Document Verification', async () => {
    await helpers.verifyKycDocument()
  })
  test('[HELPERS-007] Clicking on Edit and Going back should display the warning dialog', async () => {
    await helpers.warningDialog()
  })

  test('[HELPERS-008] Deletion of Helper', async () => {
    await helpers.deleteHelper()
  })

  test('[HELPERS-009] Clicking on delete and Cancel ', async () => {
    await page.locator(helpers.deleteIcon).click()
    await page
      .locator('.button-content')
      .filter({ hasText: BUTTON_TEXT.CANCEL })
      .first()
      .click()
  })

  test('[HELPERS-010] Vehicle Number case for vehicle type other than none ', async () => {
    await helpers.vehicleNumbervisible()
  })

  test.describe('Error Vaildatios while adding a Helper', () => {
    test.beforeEach('Clicking on navbar item Helpers', async () => {
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
    })
    test('[HELPERS-011] Entering Fullname more than 50 characters', async () => {
      await helpers.fullNameLength()
    })
    test('[HELPERS-012] Entering no details and clicking on Next', async () => {
      await helpers.clickAddHelper()
      await helpers.clickNext()
      await helpers.errorMessageCount(5)
    })
    test('[HELPERS-013] Tooltips text for the inputs error messages', async () => {
      await helpers.clickAddHelper()
      await helpers.clickNext()
      await helpers.verifyTooltips()
    })
    test('[HELPERS-014] Drop downs Error messages', async () => {
      await helpers.clickAddHelper()
      await helpers.openDropdown(page, 'Type of Service*')
      await helpers.closeDropdown(page, 'Type of Service*')
      await helpers.openDropdown(page, 'Organization Name*')
      await helpers.closeDropdown(page, 'Organization Name*')
      await helpers.waitForContentLoad(page)
      await helpers.errorMessageCount(2)
    })
    test('[HELPERS-015] Select languages error message', async () => {
      await helpers.clickAddHelper()
      await helpers.openDropdown(page, 'Languages*')
      await helpers.closeDropdown(page, 'Languages*')
      await helpers.ErrorMessage(VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY)
    })
    test('[HELPERS-016] Invalid Cases while adding a helper in email, phone number and Fullname', async () => {
      await helpers.clickAddHelper()
      await helpers.invalidCase()
      await helpers.verifyDropDownError('Choose Vehicle Type', ' ')
      await helpers.errorMessageCount(3)
    })
    test('[HELPERS-017] Profile photo size greater than 5 MB', async () => {
      await helpers.clickAddHelper()
      await helpers.uploadProfilePhoto('profile-size-error.jpg')
    })
    test('[HELPERS-018] Profile photo format error', async () => {
      await helpers.clickAddHelper()
      await helpers.uploadProfilePhoto('voter-id.pdf')
    })
    test('[HELPERS-019] Document type mandatory error message ', async () => {
      await helpers.clickAddHelper()
      await helpers.documentMandatoryError()
      await helpers.closeDialog()
    })
    test('[HELPERS-020] Email duplicate error message', async () => {
      await helpers.waitForContentLoad(page)
      await helpers.clickAddHelper()
      await helpers.emailDuplicateError()
    })
  })
  test('[HELPERS-021] KYC deletion after adding the file ', async () => {
    await helpers.clicknavbarItem(page, ' Helpers ')
    await helpers.clickAddHelper()
    await helpers.kycDeletion()
  })
  test('[HELPERS-022] Drag and Drop files', async () => {
    await helpers.clicknavbarItem(page, ' Helpers ')
    await helpers.clickEditHelper()
    await helpers.dragAndDropFiles()
  })
  test('[HELPERS-023] Total number of helpers in the project', async () => {
    await helpers.clicknavbarItem(page, MODULES.HELPERS)
    await helpers.totalHelpers()
  })
  test.describe('Search, Sort and Filter', () => {
    test('[HELPERS-024] Search by name and check the count', async () => {
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.searchByHelperName(helpers.searchHelper.name)
      await helpers.waitForContentLoad(page)
    })
    test('[HELPERS-025] Search by Employee ID and unique ID case', async () => {
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.searchByEmployeeID(helpers.searchHelper.EmployeeID)
    })
    test('[HELPERS-026] Search by phone number and check the count', async () => {
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.searchByPhoneNumber(helpers.searchHelper.phonenumber)
    })
    test('[HELPERS-027] Search by dummyname which displays NO results', async () => {
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.searchByDummyName(helpers.searchHelper.dummyname)
    })
    test('[HELPERS-028] Applying single Service Filter drop-down ', async () => {
      await helpers.applyFilter('Service', [
        helpers.filter.dropdown.service1,
        helpers.filter.dropdown.service2
      ])
      await helpers.clickApply()
      await helpers.helperListVisible()
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
    })

    test('[HELPERS-029] Applying Organisation Filter drop-down ', async () => {
      await helpers.applyFilter('Organization', [helpers.filter.organisation2])
      await helpers.clickApply()
    })

    test('[HELPERS-030] Clicking on Reset for service filter to clear the filter results', async () => {
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.resetServiceFilter()
    })

    test('[HELPERS-031] Clicking on Reset for organisation filter to clear the filter results', async () => {
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.resetOrganisationFilter()
    })

    test('[HELPERS-032] Opening Filter and Without selecting anything and Clicking Apply', async () => {
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.openAndCloseFilter()
    })

    test('[HELPERS-033] Applying both service and organisation filter', async () => {
      await helpers.applyFilter('Service', [
        helpers.filter.dropdown.service1,
        helpers.filter.dropdown.service2
      ])
      await helpers.clickApply()
      await helpers.applyFilter('Organization', [helpers.filter.organisation2])
      await helpers.clickApply()
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.assertBothFilters()
    })

    test('[HELPERS-034] Clicking on Reset Button to clear all applied filters', async () => {
      await helpers.resetAllFilter()
    })

    test('[HELPERS-035] Placeholder text for Multi-select drop-down', async () => {
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.ServiceFilterPlaceholder(
        [helpers.filter.dropdown.service1, helpers.filter.dropdown.service2],
        helpers.filter.placeholders.service1 + '+1 '
      )
    })

    test("[HELPERS-036] Clicking on Reset for single field filter which doesn't effect other fields", async () => {
      await helpers.applyFilter('Service', [helpers.filter.dropdown.service3])
      await helpers.clickApply()
      await helpers.applyFilter('Organization', [helpers.filter.organisation2])
      await helpers.clickApply()
      await helpers.resetOrganisationFilter()
      await helpers.ServicesFilter()
      await helpers.resetAllFilter()
    })
    test('[HELPERS-037] count of results for the filter data ', async () => {
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.waitForContentLoad(page)
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      const total = await helpers.totalCountOfHelpers()
      await helpers.applyFilter('Service', [helpers.filter.dropdown.service2])
      await helpers.clickApply()
      await helpers.filteredDataCount(total)
      await helpers.resetAllFilter()
    })
    test('[HELPERS-038] Sorting Helpers List Employee ID', async () => {
      await helpers.applySort(page, 'Employee ID')
      await helpers.clicknavbarItem(page, MODULES.HELPERS)
      await helpers.SortByID()
    })
    test('[HELPERS-039] Sorting By helper name', async () => {
      await helpers.applySort(page, 'Helpers Name(A-Z)')
      await helpers.assertSortByName()
    })
  })
  test('[HELPERS-040] Verify the created helper is project specific', async () => {
    await helpers.clicknavbarItem(page, MODULES.HELPERS)
    await helpers.switchProjects(page, PROJECTS.SPIRE)
    await helpers.clicknavbarItem(page, MODULES.HELPERS)
    await helpers.projectSpecificHelper()
    await helpers.switchProjects(page, PROJECTS.SPRINGS)
  })
  test('[HELPERS-041] Project specific Helper ID generation ', async () => {
    await helpers.clicknavbarItem(page, MODULES.HELPERS)
    await helpers.searchBarInput(helpers.openhelper.helperID)
    await helpers.switchProjects(page, PROJECTS.SPRINGS)
    await helpers.clicknavbarItem(page, MODULES.HELPERS)
    await helpers.searchBarInput(helpers.openhelper.helperID)
  })
})
