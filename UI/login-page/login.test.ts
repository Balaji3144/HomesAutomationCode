import test, { Page } from '@playwright/test'
import { LoginPageObject } from './login.page'
import { LOGIN_DATA, PROJECTS } from '@constants'

test.describe('Login Page Test Suite', () => {
  let page: Page
  let loginPage: LoginPageObject

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()
    loginPage = new LoginPageObject(page)
  })

  test('[login-001] Go to URL and verify the login page', async () => {
    await loginPage.navigateToLoginPage()
    await loginPage.verifyLoginHeader(loginPage.messages.loginHeader)
  })

  test('[login-002] Validate Play Store link', async () => {
    await loginPage.navigateToLoginPage()
    await loginPage.assertLink(loginPage.storeType.playStore)
    const newPage = await loginPage.clickStoreLink(
      loginPage.storeType.playStore
    )
    await newPage.close()
  })

  test('[login-003] Validate iOS App Store link', async () => {
    await loginPage.navigateToLoginPage()
    await loginPage.assertLink(loginPage.storeType.appStore)
    const newPage = await loginPage.clickStoreLink(loginPage.storeType.appStore)
    await newPage.close()
  })

  test('[login-004] Verify send OTP with valid phone number', async () => {
    await loginPage.navigateToLoginPage()
    await loginPage.enterPhoneNumber(loginPage.validPhoneNumber)
    await loginPage.clickSendOTP()
    await loginPage.verifyOTPInputVisible()
  })

  test('[login-005] Edit number and verify send otp with new number', async () => {
    await loginPage.editPhoneNumber(loginPage.secondPhoneNumber)
    await loginPage.clickSendOTP()
    await loginPage.verifyPhoneNumberDisplay(loginPage.secondPhoneNumber)
    await loginPage.clickPencilIcon()
  })

  test('[login-006] No active staff found error Toast validation', async () => {
    await loginPage.enterPhoneNumber(loginPage.invalidPhoneNumber)
    await loginPage.clickSendOTP()
    await loginPage.verifyToastMessage(loginPage.messages.noActiveStaff)
  })

  test('[login-007] Country code verification', async () => {
    await loginPage.enterPhoneNumber(loginPage.validPhoneNumber)
    await loginPage.assertCountryCodeSelection(
      loginPage.countries.uae.name,
      loginPage.countries.uae.code
    )
  })

  test('[login-008] Search country and count the list', async () => {
    await loginPage.assertCountrySearchAndCount()
  })

  test('[login-009] Verify 30-second countdown timer and resend OTP', async () => {
    await loginPage.enterPhoneNumber(loginPage.validPhoneNumber)
    await loginPage.clickSendOTP()
    await loginPage.verifyResendOTPDisabled()
    await loginPage.waitForOTPTimer()
    await loginPage.assertTimerValue()
    await loginPage.waitForResendOTP()
    await loginPage.clickResendOTP()
    await loginPage.otpInputs.waitFor({ state: 'visible' })
    await loginPage.enterOTP(loginPage.masterOTP)
    await loginPage.clickLogin()
  })

  test('[login-010] Verify project list content', async () => {
    await loginPage.verifyProjectListContent()
  })

  test.describe('Specific User Login Flow', () => {
    test.beforeAll(async () => {
      await loginPage.login(page, PROJECTS.SPRINGS, LOGIN_DATA.STAFF_NUMBER)
    })

    test('[login-011] Verifying project and user name', async () => {
      await loginPage.assertUserInfo(LOGIN_DATA.STAFF_NAME)
      await loginPage.assertProjectInfo(PROJECTS.SPRINGS)
    })

    test('[login-012] Verify by clicking corousel and check active project selection', async () => {
      await loginPage.clickRightCorouselInProfile()
      await loginPage.assertActiveProject()
    })

    test('[login-013] Verify by searching project name', async () => {
      await loginPage.searchProject(loginPage.searchTerms.project)
      await loginPage.searchAndSelectProject(loginPage.searchTerms.project)
    })

    test('[login-014] Logout', async () => {
      await loginPage.logout()
    })
  })

  test('[login-015] Verify projects for specific user', async () => {
    await loginPage.assertUserProjects(loginPage.specificUserPhone, [
      PROJECTS.SPIRE,
      PROJECTS.SPRINGS
    ])
    await loginPage.selectProject(PROJECTS.SPIRE)
    await loginPage.switchProjects(page, PROJECTS.SPRINGS)

    await loginPage.logout()
  })
})
