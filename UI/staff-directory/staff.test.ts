import test, { Page, expect } from '@playwright/test'
import { PROJECTS, LOGIN_DATA, MODULES, BUTTON_TEXT } from '../../constants'
import { StaffPage } from './staff.page'

test.describe('Staff Directory', () => {
  let page: Page
  let staffDirectory: StaffPage
  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()
    staffDirectory = new StaffPage(page, context)
    await staffDirectory.login(page, PROJECTS.SPRINGS, LOGIN_DATA.STAFF_NUMBER)
  })
  test('[STAFF-DIRECTORY-001] Clicking on Staff Directory in Side Navbar', async () => {
    await staffDirectory.clicknavbarItem(page, MODULES.STAFF_DIRECTORY)
  })
  test('[STAFF-DIRECTORY-002] Adding a Staff Member with Account - UPI ', async () => {
    await staffDirectory.addAccountStaffStep1()
    await staffDirectory.addStaffStep2()
    await staffDirectory.addStaffStep3()
    await staffDirectory.addStaffStep4()
    await staffDirectory.addStaffStep5()
    await staffDirectory.addStaffStep6()
    await staffDirectory.addStaffStep7()
  })
  test('[STAFF-DIRECTORY-003] Adding a Staff Member with UPI - Bank ', async () => {
    await staffDirectory.addUpiStaffStep1()
    await staffDirectory.addStaffStep2()
    await staffDirectory.addUpiStaffStep3()
    await staffDirectory.addStaffStep4()
    await staffDirectory.addUpiStaffStep5()
    await staffDirectory.addUpiStaffStep6()
    await staffDirectory.addUpiStaffStep7()
  })
  test('[STAFF-DIRECTORY-004] KYC Document Verification', async () => {
    await staffDirectory.openAadharCard()
    await staffDirectory.downloadAndverify('masked-aadhaar-card')
    await staffDirectory.closeDialog()
  })
  test('[STAFF-DIRECTORY-005] Discard dialog for editing a staff', async () => {
    await staffDirectory.discardChangesDialog()
  })
  test('[STAFF-DIRECTORY-006] Id CARD Download', async () => {
    await staffDirectory.downloadIdCard()
  })

  test('[STAFF-DIRECTORY-007] Id CARD name Verification', async () => {
    await staffDirectory.idCardVerification()
  })
  test('[STAFF-DIRECTORY-008] Opening a Staff Member by clicking on card', async () => {
    await staffDirectory.clickOnStaffCard()
  })

  test('[STAFF-DIRECTORY-009] Checking whether a Staff is present in the list', async () => {
    await staffDirectory.checkStaffIsPresent()
  })

  test('[STAFF-DIRECTORY-010] Editing a Staff Member', async () => {
    await staffDirectory.editStaffStep1()
    await staffDirectory.editStaffStep2()
    await staffDirectory.editStaffStep3()
    await staffDirectory.editStaffStep3()
    await staffDirectory.editStaffStep4()
    await staffDirectory.editStaffStep5()
  })

  test('[STAFF-DIRECTORY-011] Navigating back without editing a staff member should not display a warning', async () => {
    await staffDirectory.clickOnEditIcon()
    await staffDirectory.clickOnLeftBackIcon()
  })

  test('[STAFF-DIRECTORY-012] Deleting a Staff', async () => {
    await staffDirectory.deleteStaffAndConfirm()
  })
  test('[STAFF-DIRECTORY-013] Clicking on Delete and Cancel', async () => {
    await staffDirectory.deleteAndCancel()
  })
  test.describe('Error Validations while adding a helper', () => {
    test.beforeEach('Clicking on navbar item Helpers', async () => {
      await staffDirectory.clicknavbarItem(page, MODULES.STAFF_DIRECTORY)
    })
    // Step-1 Validations Error Messages
    test('[STAFF-DIRECTORY-014] Entering No Details and Clicking on next', async () => {
      await staffDirectory.clickAddStaff()
      await staffDirectory.enterNoDetailsAndClickOnNext()
    })
    test('[STAFF-DIRECTORY-015] Validation for other country codes in phone number', async () => {
      await staffDirectory.clickAddStaff()
      await staffDirectory.countryCodeValidation()
    })
    test('[STAFF-DIRECTORY-016] Phone number Invalid case', async () => {
      await staffDirectory.clickAddStaff()
      await staffDirectory.InvalidPhoneNumber()
    })
    test('[STAFF-DIRECTORY-017] Full Name Invalid Case', async () => {
      await staffDirectory.clickAddStaff()
      await staffDirectory.InvalidFullName()
    })
    test('[STAFF-DIRECTORY-018] Email Invalid Case', async () => {
      await staffDirectory.clickAddStaff()
      await staffDirectory.InvalidEmail()
    })
    test('[STAFF-DIRECTORY-019] Entering Fullname more than 50 characters', async () => {
      await staffDirectory.clickAddStaff()
      await staffDirectory.fullNameLengthCheck()
    })
    test('[STAFF-DIRECTORY-020] Tooltips text for the inputs error messages', async () => {
      await staffDirectory.clickAddStaff()
      await staffDirectory.errorTooltips()
    })
    test('[STAFF-DIRECTORY-021] Document type mandatory error message ', async () => {
      await staffDirectory.clickAddStaff()
      await staffDirectory.documentMandatoryError()
    })
    test('[STAFF-DIRECTORY-022] Profile photo size greater than 5 MB', async () => {
      await staffDirectory.clickAddStaff()
      await staffDirectory.profilePhotoError()
    })

    // step-2 Documents Limit Validation
    test('[STAFF-DIRECTORY-023] Maximum Additional Documents Testcase', async () => {
      await staffDirectory.staffValidation('step2')
      await staffDirectory.documentsLimitValidation()
    })
    // step-3 Employment details validation
    test('[STAFF-DIRECTORY-024] Mandatory Fields Error messages', async () => {
      await staffDirectory.staffValidation('step3')
      await staffDirectory.clickNext()
      const arr = await staffDirectory.page.$$(staffDirectory.errorMsgVisible)
      expect(arr.length).toBe(2)
    })
    test('[STAFF-DIRECTORY-025] Role is mandatory error message', async () => {
      await staffDirectory.staffValidation('step3')
      await staffDirectory.roleMandatoryError()
    })
    test('[STAFF-DIRECTORY-026] Selecting the Organisation and Clicking on Next ', async () => {
      await staffDirectory.staffValidation('step3')
      await staffDirectory.organisationMandatoryError()
    })
    //step-4 Shift Details Error validations
    test('[STAFF-DIRECTORY-027] Atleast One Shift is to be selected', async () => {
      await staffDirectory.staffValidation('step4')
      await staffDirectory.atleastOneShiftError()
    })
    test('[STAFF-DIRECTORY-028] Should Not select all 7 days in the single shift', async () => {
      await staffDirectory.staffValidation('step4')
      await staffDirectory.notMoreThanSixShiftsError()
    })

    //step-5 Bank Details Error validations
    test('[STAFF-DIRECTORY-029] No Account Type is Required', async () => {
      await staffDirectory.staffValidation('step5')
      await staffDirectory.accountTypeMandatoryError()
    })
    test('[STAFF-DIRECTORY-030] Account type- UPI AND UPI_ID is mandatory', async () => {
      await staffDirectory.staffValidation('step5')
      await staffDirectory.upiIdMandatoryError()
    })
    test('[STAFF-DIRECTORY-031] Invalid UPI ID error message', async () => {
      await staffDirectory.staffValidation('step5')
      await staffDirectory.invalidUpiIdError()
    })
    test('[STAFF-DIRECTORY-032] Account Type: Bank Account-> Fields are mandatory', async () => {
      await staffDirectory.staffValidation('step5')
      await staffDirectory.bankAccountMandatoryError()
    })
    test('[STAFF-DIRECTORY-033] Invalid bank Account details', async () => {
      await staffDirectory.staffValidation('step5')
      await staffDirectory.invalidBankAccountDetails()
    })
    test('[STAFF-DIRECTORY-034] Mandatory of IFSC CODE and Account number', async () => {
      await staffDirectory.staffValidation('step5')
      await staffDirectory.ifscCodeAndAcoountNumberMandatoryError()
    })
    test('[STAFF-DIRECTORY-035] Invalid IFSC code error message', async () => {
      await staffDirectory.staffValidation('step5')
      await staffDirectory.invalidIfscCodeError()
    })
  })
  test.describe('Search Functionality', () => {
    test('[STAFF-DIRECTORY-036] Search by name', async () => {
      await staffDirectory.clicknavbarItem(page, MODULES.STAFF_DIRECTORY)
      await staffDirectory.searchByName(staffDirectory.editStaff.Fullname)
      await staffDirectory.waitForContentLoad(page)
    })
    test('[STAFF-DIRECTORY-037] Search by Employee ID', async () => {
      await staffDirectory.searchByID('20002')
      await staffDirectory.waitForContentLoad(page)
    })
    test('[STAFF-DIRECTORY-038] Search by phone number', async () => {
      await staffDirectory.searchByPhoneNumber(
        staffDirectory.editStaff.phoneNumber
      )
      await staffDirectory.waitForContentLoad(page)
    })
  })
  test.describe('Sort By', () => {
    test('[STAFF-DIRECTORY-039] Sort : Staff name (A-Z)', async () => {
      await staffDirectory.applySort(page, 'Staff Name(A-Z)')
      await staffDirectory.assertSortByName()
    })
    test('[STAFF-DIRECTORY-040] Sort : Employee ID (Low to High)', async () => {
      await staffDirectory.applySort(page, 'Employee ID')
      await staffDirectory.waitForContentLoad(page)
      await staffDirectory.assertSortByEmployeeID()
    })
  })
  test.describe('Filters Functionality', () => {
    test('[STAFF-DIRECTORY-041] Applying Department Filter', async () => {
      await staffDirectory.applyFilter('Department', 'Helpdesk Automation')
      await staffDirectory.clickApply()
      await staffDirectory.waitForContentLoad(page)
    })
    test('[STAFF-DIRECTORY-042] Applying Role Filter', async () => {
      await staffDirectory.applyFilter('Role', 'Tester')
      await staffDirectory.clickApply()
      await staffDirectory.waitForContentLoad(page)
    })
    test('[STAFF-DIRECTORY-043] Applying Organisation Filter', async () => {
      await staffDirectory.applyMultiSelectFilter('Organization', ['ASBL'])
      await staffDirectory.clickApply()
      await staffDirectory.waitForContentLoad(page)
    })
    test('[STAFF-DIRECTORY-044] Reset All Filters', async () => {
      await staffDirectory.resetFilters()
      await staffDirectory.waitForContentLoad(page)
    })
    test('[STAFF-DIRECTORY-045] Single Field Filter Reset', async () => {
      await staffDirectory.applyFilter('Department', 'Helpdesk Automation')
      await staffDirectory.clickApply()
      await staffDirectory.waitForContentLoad(page)
      await staffDirectory.resetDepartmentFilter()
    })
    test('[STAFF-DIRECTORY-046] Reset Organization filter', async () => {
      await staffDirectory.applyMultiSelectFilter('Organization', ['ASBL'])
      await staffDirectory.clickApply()
      await staffDirectory.waitForContentLoad(page)
      await staffDirectory.resetOrganizationFilter()
    })
    test('[STAFF-DIRECTORY-047] Multiple Field Filter Reset( Deparment Reset should work Role Reset)', async () => {
      await staffDirectory.applyFilter('Department', 'Helpdesk Automation')
      await staffDirectory.clickApply()
      await staffDirectory.waitForContentLoad(page)
      await staffDirectory.applyFilter('Role', 'Tester')
      await staffDirectory.clickApply()
      await staffDirectory.waitForContentLoad(page)
      await staffDirectory.resetDepartmentFilter()
    })
  })
  test.describe('Date Picker Verification', () => {
    test('[STAFF-DIRECTORY-048] Clicking on Date Picker', async () => {
      await staffDirectory.clickDatePicker()
    })
    test('[STAFF-DIRECTORY-049] By default Joining Date should be selected', async () => {
      await staffDirectory.assertDefaultJoiningDate()
    })
    test('[STAFF-DIRECTORY-050] Selecting From date and To date', async () => {
      await staffDirectory.selectFromDate()
      await staffDirectory.selectToDate()
      await staffDirectory.applyDatePickerFilter()
    })
    test('[STAFF-DIRECTORY-051] Reset Date Filter', async () => {
      await staffDirectory.resetDateFilter()
    })
    test('[STAFF-DIRECTORY-052] Clicking on Month and Year Button', async () => {
      await staffDirectory.clickMonthAndYearButton()
      await staffDirectory.selectYearAndMonth()
      await staffDirectory.applyDatePickerFilter()
      await staffDirectory.waitForContentLoad(page)
      await staffDirectory.resetDateFilter()
    })
    test('[STAFF-DIRECTORY-053] Reset Date Filter', async () => {
      await staffDirectory.resetDateFilter()
    })
    test('[STAFF-DIRECTORY-054] Changing Date Picker Filter', async () => {
      await staffDirectory.changeDatePickerFilter(
        staffDirectory.datePickerFilters[0]
      )
      await staffDirectory.applyDatePickerFilter()
    })
    test('[STAFF-DIRECTORY-055] Specific Range Date Picker Filter', async () => {
      await staffDirectory.changeDatePickerFilter(
        staffDirectory.datePickerFilters[1]
      )
      await staffDirectory.waitForContentLoad(page)
      await staffDirectory.clickfromDate()
      await staffDirectory.selectDate(2)
      await staffDirectory.clicktoDate()
      await staffDirectory.selectDate(5)
      await staffDirectory.applyDatePickerFilter()
      await staffDirectory.waitForContentLoad(page)
    })
    test('[STAFF-DIRECTORY-056] Reset From date and To date', async () => {
      await staffDirectory.clickDatePicker()
      await staffDirectory.resetFromDate()
      await staffDirectory.resetToDate()
      await staffDirectory.applyDatePickerFilter()
      await staffDirectory.waitForContentLoad(page)
      await staffDirectory.page.waitForTimeout(2000)
    })
    test('[STAFF-DIRECTORY-057] From and To Required Error message', async () => {
      await staffDirectory.FromAndToRequiredErrorMessage()
    })
    //  test('[STAFF-DIRECTORY-058] Month/Year Date Picker Filter', async () => {
    //   await staffDirectory.changeDatePickerFilter(staffDirectory.datePickerFilters[2])
    //   // await staffDirectory.page.waitForTimeout(2000)
    //   await staffDirectory.fillYear(staffDirectory.year)
    //   await staffDirectory.fillMonth(staffDirectory.month)
    //   await staffDirectory.applyDatePickerFilter()
    //   await staffDirectory.waitForContentLoad(page)
    //  })
    //  test('[STAFF-DIRECTORY-059] Reset Month/Year Date Picker Filter', async () => {
    //   await staffDirectory.clickDatePicker()
    //   await staffDirectory.resetDateFilter()
    //   await staffDirectory.applyDatePickerFilter()
    //   await staffDirectory.waitForContentLoad(page)
    //  })
    test('[STAFF-DIRECTORY-060] Shifting Month Calendar', async () => {
      await staffDirectory.shiftMonthCalendar()
    })
  })
})
