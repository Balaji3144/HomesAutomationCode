import test, { Page } from '@playwright/test'
import {
  MODULES,
  PROJECTS,
  LOGIN_DATA,
  VALIDATIONS_ERROR_MESSAGES,
  TOASTS
} from '@constants'
import { QuickContactsPage } from './quick-contacts.page'

test.describe('Quick Contacts', () => {
  let page: Page
  let quickContacts: QuickContactsPage
  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()
    quickContacts = new QuickContactsPage(page, context)
    await quickContacts.login(page, PROJECTS.SPRINGS, LOGIN_DATA.STAFF_NUMBER)
  })
  test('[QUICK-CONTACTS-001] Header Text', async () => {
    await quickContacts.clicknavbarItem(page, MODULES.QUICK_CONTACTS)
  })
  test('[QUICK-CONTACTS-002] Adding a Contact', async () => {
    await quickContacts.addContactButton()
    await quickContacts.assertDialogTitle('Add Contact')
    await quickContacts.fillContactType(quickContacts.mainContact.type)
    await quickContacts.fillContactName(quickContacts.mainContact.name)
    await quickContacts.fillPhoneNumber(quickContacts.mainContact.number)
    await quickContacts.dialogAddContactButton()
    await quickContacts.waitForContentLoad(page)
  })
  test('[QUICK-CONTACTS-003] Display the First Contact Details ', async () => {
    await quickContacts.waitForContentLoad(page)
    await quickContacts.assertContactDetails()
  })
  test('[QUICK-CONTACTS-004] Copy phone number', async () => {
    await quickContacts.assertHeaderText(quickContacts.moduleName)
    await quickContacts.openContact(
      quickContacts.mainContact.name,
      quickContacts.mainContact.type
    )
    await quickContacts.copyText()
    const toastError = await quickContacts.getToastText(page)
    await quickContacts.assertTextEquals(toastError, ' ' + TOASTS.COPY + ' ')
  })
  test('[QUICK-CONTACTS-005] Editing Contact Details', async () => {
    await quickContacts.assertHeaderText(quickContacts.moduleName)
    await quickContacts.openContact(
      quickContacts.mainContact.name,
      quickContacts.mainContact.type
    )
    await quickContacts.editContact()
    await quickContacts.waitForContentLoad(page)
    const toastError = await quickContacts.getToastText(page)
    await quickContacts.assertTextEquals(
      toastError,
      ' ' + TOASTS.CHANGES_SAVED + ' '
    )
    await quickContacts.isFindContact(
      quickContacts.subContact.name + quickContacts.subContact.type,
      true
    )
    await quickContacts.waitForContentLoad(page)
  })
  test('[QUICK-CONTACTS-006] Clicking Delete Contact and then Clicking cancel button', async () => {
    await quickContacts.assertHeaderText(quickContacts.moduleName)
    await quickContacts.openContact(
      quickContacts.subContact.name,
      quickContacts.subContact.type
    )
    await quickContacts.deleteAndCancel()
    await quickContacts.isFindContact(
      quickContacts.subContact.name + quickContacts.subContact.type
    )
  })
  test('[QUICK-CONTACTS-007] Deleting a Contact', async () => {
    await quickContacts.assertHeaderText(quickContacts.moduleName)
    await quickContacts.openContact(
      quickContacts.subContact.name,
      quickContacts.subContact.type
    )
    await quickContacts.deleteContact(quickContacts.subContact.name)
    await quickContacts.waitForContentLoad(page)
    const toastError = await quickContacts.getToastText(page)
    await quickContacts.assertTextEquals(
      toastError,
      ' ' + TOASTS.DELETED + ' ' + `'${quickContacts.subContact.name}'` + ' '
    )
    await quickContacts.isFindContact(
      quickContacts.subContact.name + quickContacts.subContact.type,
      false
    )
    await quickContacts.waitForContentLoad(page)
  })
  test('[QUICK-CONTACTS-008] Count of total contacts present', async () => {
    await quickContacts.assertCountOfContacts()
  })

  test.describe('Error Messages', () => {
    test('[QUICK-CONTACTS-009] Drop-down Error message', async () => {
      await quickContacts.addContactButton()
      await quickContacts.assertHeaderText(quickContacts.moduleName)
      await quickContacts.openDropdown(page, 'Contact type *')
      await quickContacts.closeDropdown(page, 'Contact type *')
      await quickContacts.assertErrorTextCheck(
        VALIDATIONS_ERROR_MESSAGES.FIELD_MANDATORY
      )
      await quickContacts.closeDialog()
      await quickContacts.waitForContentLoad(page)
    })
    test('[QUICK-CONTACTS-010] Multiple Mandatory Error Validations', async () => {
      await quickContacts.addContactButton()
      await quickContacts.fillContactName('He')
      await quickContacts.clearField('Name *')
      await quickContacts.fillPhoneNumber('232423')
      await quickContacts.clearField('Phone Number *')
      await quickContacts.inputClick('Email')
      await quickContacts.assertErrorCount(2)
      await quickContacts.closeDialog()
    })
    test('[QUICK-CONTACTS-011] Multiple Invalid Validations', async () => {
      await quickContacts.waitForContentLoad(page)
      await quickContacts.addContactButton()
      await quickContacts.fillContactName(' ')
      await quickContacts.fillPhoneNumber('2')
      await quickContacts.fillPhoneNumber('2')
      await quickContacts.inputClick('Email')
      await quickContacts.assertErrorCount(2)
      await quickContacts.closeDialog()
      await quickContacts.waitForContentLoad(page)
    })
    test('[QUICK-CONTACTS-012] Full name Validation', async () => {
      await quickContacts.addContactButton()
      await quickContacts.fillContactName(' ')
      await quickContacts.inputClick('Phone Number *')
      await quickContacts.assertErrorTextCheck(
        VALIDATIONS_ERROR_MESSAGES.FIELD_INVALID
      )
      await quickContacts.closeDialog()
      await quickContacts.waitForContentLoad(page)
    })
    test('[QUICK-CONTACTS-013] Full name Duplicate Error Message', async () => {
      await quickContacts.addContactButton()
      await quickContacts.fillContactType(quickContacts.mainContact.type)
      await quickContacts.fillContactName(quickContacts.duplicateContact.name)
      await quickContacts.fillPhoneNumber('9123456789')
      await quickContacts.dialogAddContactButton()
      await quickContacts.assertErrorTextCheck(
        VALIDATIONS_ERROR_MESSAGES.DUPLICATE_CONTACT
      )
      await quickContacts.closeDialog()
      await quickContacts.waitForContentLoad(page)
    })
    test('[QUICK-CONTACTS-014] Phone number validation', async () => {
      await quickContacts.addContactButton()
      await quickContacts.fillPhoneNumber('10')
      await quickContacts.fillPhoneNumber('10')
      await quickContacts.assertErrorTextCheck(
        VALIDATIONS_ERROR_MESSAGES.FIELD_INVALID
      )
      await quickContacts.inputClick('Email')
      await quickContacts.closeDialog()
      await quickContacts.waitForContentLoad(page)
    })
  })
  test.describe('Quick contact Name Search Result', () => {
    test('[QUICK-CONTACTS-015] Search Funtionality with Count', async () => {
      await quickContacts.waitForContentLoad(page)
      const listcount = await quickContacts.totalCountOfContacts()
      console.log(listcount)
      await quickContacts.searchContact('Hospital')
      await quickContacts.waitForContentLoad(page)
      await quickContacts.assertSearchResult(listcount, 1)
      await quickContacts.clearSearchField()
    })
    test('[QUICK-CONTACTS-016] More Search results ', async () => {
      await quickContacts.waitForContentLoad(page)
      const tcount = await quickContacts.totalCountOfContacts()
      console.log(tcount)
      const data = await quickContacts.searchResultChecker('h')
      await quickContacts.assertToolbarText(tcount, data)
      await quickContacts.clearSearchField()
      await quickContacts.waitForContentLoad(page)
    })
  })
  test.describe('Sort By', () => {
    test('[QUICK-CONTACTS-017] Sort : Contact name (A-Z)', async () => {
      await quickContacts.applySort(page, 'Contact Name(A-Z)')
      await quickContacts.assertSortByName()
    })
    test('[QUICK-CONTACTS-018] Sort : Type', async () => {
      await quickContacts.applySort(page, 'Type')
      await quickContacts.waitForContentLoad(page)
      await quickContacts.assertSortByType()
    })
  })
  test.describe(' Quick-Filters', () => {
    ;['Ambulance', 'Fire Brigade', 'Hospital', 'Police', 'Society'].forEach(
      (filterType) => {
        test(`[QUICK-CONTACTS-019] Quick filter with ${filterType}`, async () => {
          await quickContacts.applyQuickFilters(filterType)
          await quickContacts.waitForContentLoad(page)
        })
      }
    )
  })
  test('[QUICK-CONTACTS-020] Selecting Multiple Quick filters ', async () => {
    await quickContacts.applyMultipleQuickFilters()
  })
})
