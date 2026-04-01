import { Page, Locator, expect } from '@playwright/test'
import { BASE_URL, LOGIN_DATA, PROJECTS } from '@constants'
import { MainPage } from '@utils/common-utils'

export class LoginPageObject extends MainPage {
  // Test data properties
  baseURL: string
  masterOTP: string
  validPhoneNumber: string
  secondPhoneNumber: string
  invalidPhoneNumber: string
  specificUserPhone: string
  users: {
    readonly uday: { readonly name: string; readonly number: string }
    readonly jay: { readonly name: string; readonly number: string }
  }
  countries: {
    readonly india: {
      readonly name: string
      readonly code: string
      readonly displayCode: string
    }
    readonly uae: {
      readonly name: string
      readonly code: string
      readonly displayCode: string
    }
  }
  projects: {
    readonly spire: string
    readonly springs: string
    readonly insider: string
    readonly spectra: string
  }
  appLinks: { readonly playStore: string; readonly appStore: string }
  storeType: { readonly playStore: string; readonly appStore: string }
  messages: {
    readonly loginHeader: string
    readonly enterOTP: string
    readonly noActiveStaff: string
    readonly phoneInvalid: string
    readonly resendOTP: string
  }
  timer: { readonly initialValue: RegExp; readonly waitTime: number }
  searchTerms: {
    readonly country: { readonly partial: string; readonly full: string }
    readonly project: string
  }

  // Page selectors (inherited from MainPage)
  readonly activeProject: Locator
  readonly toastMessage: Locator
  readonly otpInputElements: Locator
  readonly sendOTPButton: Locator
  readonly countryCodeDropdown: Locator
  readonly countrySearchInput: Locator
  readonly otpInputs: Locator
  readonly otpTimer: Locator
  readonly resendOTPButton: Locator
  readonly loginButton: Locator
  readonly playStoreLink: Locator
  readonly appStoreLink: Locator
  readonly projectSearchInput: Locator
  readonly userInfo: Locator
  readonly projectInfo: Locator

  constructor(page: Page) {
    super(page)

    // Initialize test data
    this.baseURL = BASE_URL
    this.masterOTP = LOGIN_DATA.OTP
    this.validPhoneNumber = LOGIN_DATA.STAFF_NUMBER
    this.secondPhoneNumber = '8888888888'
    this.invalidPhoneNumber = '8748436494'
    this.specificUserPhone = '6666666666'
    this.users = {
      uday: { name: LOGIN_DATA.STAFF_NAME, number: LOGIN_DATA.STAFF_NUMBER },
      jay: { name: 'Jay', number: '9999999997' }
    }
    this.countries = {
      india: { name: 'India', code: '(91)', displayCode: '+91' },
      uae: { name: 'United Arab Emirates', code: '(971)', displayCode: '+971' }
    }
    this.projects = {
      spire: PROJECTS.SPIRE,
      springs: PROJECTS.SPRINGS,
      insider: PROJECTS.INSIDER,
      spectra: PROJECTS.SPECTRA
    }
    this.appLinks = {
      playStore:
        'https://play.google.com/store/apps/details?id=com.inncircles.asbl.manage',
      appStore:
        'https://apps.apple.com/in/app/manage-by-asbl-homes/id6740307548'
    }
    this.storeType = {
      playStore: 'playStore',
      appStore: 'appStore'
    }
    this.messages = {
      loginHeader: "Let's login you in",
      enterOTP: 'Enter OTP',
      noActiveStaff: ' No active staff found with the given phone number. ',
      phoneInvalid: 'Phone number is invalid.',
      resendOTP: 'Resend OTP'
    }
    this.timer = {
      initialValue: /^00:2[0-9]$|^00:30$/,
      waitTime: 10000
    }
    this.searchTerms = {
      country: { partial: 'Ind', full: 'India' },
      project: 'Insider'
    }

    // Initialize additional selectors not in MainPage
    this.activeProject = page.locator('.active-project')
    this.toastMessage = page.locator(
      '#toast-container .toast-wrapper.error .toast-content'
    )
    this.otpInputElements = page.locator('.otp-inputs-flex input')
    this.sendOTPButton = page.locator('.otp-btn-wrapper button')
    this.countryCodeDropdown = page.locator('.country-code')
    this.countrySearchInput = page.getByPlaceholder('Search country')
    this.otpInputs = page.locator('.otp-inputs-flex')
    this.otpTimer = page.locator('.otp-timer')
    this.resendOTPButton = page.locator('.button-content', {
      hasText: 'Resend OTP'
    })
    this.loginButton = page.locator('.button-base', { hasText: ' Login ' })
    this.playStoreLink = page.locator('a:has(img[alt="google play"])')
    this.appStoreLink = page.locator('a:has(img[alt="app store"])')
    this.projectSearchInput = page.locator('.projects-dialog .search-box input')
    this.userInfo = page.locator('.user-info .user-name')
    this.projectInfo = page.locator('.user-info .project')
  }

  // Go to URL and verify the login page
  navigateToLoginPage = async () => {
    await this.page.goto(this.baseURL)
    await this.assertPageURL(this.page, this.baseURL)
  }

  verifyLoginHeader = async (expectedText: string) => {
    const text = await this.page.locator(this.loginHeader).textContent()
    await this.assertTextEquals(text, expectedText)
  }

  // Validate Play Store and App Store links
  assertLink = async (linkType: string) => {
    await this.assertElementHasAttribute(
      this[`${linkType}Link`],
      'href',
      this.appLinks[linkType]
    )
  }

  clickStoreLink = async (linkType: string) => {
    if (this.page.isClosed()) {
      throw new Error('Page has been closed')
    }

    const [newPage] = await Promise.all([
      this.page.waitForEvent('popup'),
      this[`${linkType}Link`].click()
    ])
    return newPage
  }

  // Verify send OTP with valid phone number
  enterPhoneNumber = async (phoneNumber: string) => {
    await this.page.locator(this.phoneNumberInput).fill(phoneNumber)
  }

  clickSendOTP = async () => {
    await this.sendOTPButton.click()
  }

  verifyOTPInputVisible = async () => {
    await this.assertElementVisible(this.page.getByText('Enter OTP'))
  }

  // Edit number and verify send otp with new number
  clickPencilIcon = async () => {
    await this.page.locator(this.pencilIcon).click()
  }

  editPhoneNumber = async (newPhoneNumber: string) => {
    await this.clickPencilIcon()
    await this.page.locator(this.phoneNumberInput).fill(newPhoneNumber)
  }

  verifyPhoneNumberDisplay = async (expectedNumber: string) => {
    // Use a more flexible approach to find the phone number display
    // Look for the phone number with country code, allowing for flexible spacing
    const phoneNumberLocator = this.page.getByText(`+91${expectedNumber}`)
    await this.assertElementVisible(phoneNumberLocator)
  }

  // No active staff found error Toast validation
  verifyToastMessage = async (expectedMessage: string) => {
    const toastMessage = await this.toastMessage.textContent()
    await this.assertTextEquals(toastMessage, expectedMessage)
  }

  // Country code verification
  selectCountryCode = async (countryName: string, countryCode: string) => {
    await this.countryCodeDropdown.click()
    await this.page
      .locator(this.countryList)
      .filter({ hasText: countryName })
      .filter({ hasText: countryCode })
      .click()
  }

  assertCountryCodeSelection = async (
    countryName: string,
    countryCode: string
  ) => {
    await this.selectCountryCode(countryName, countryCode)
    await this.assertElementVisible(
      this.page.getByText('Phone number is invalid.')
    )
  }

  // Search country and count the list
  searchCountry = async (searchTerm: string) => {
    await this.countrySearchInput.fill(searchTerm)
  }

  getCountryListCount = async () => {
    return await this.page.locator(this.countryList).count()
  }

  assertCountrySearchAndCount = async () => {
    await this.countryCodeDropdown.click()
    await this.searchCountry('Ind')
    console.log(
      'Number of matching countries:',
      await this.getCountryListCount()
    )
    await this.searchCountry('India')
    const count = await this.getCountryListCount()
    await this.assertElementCount(this.page.locator(this.countryList), 2)
    await this.page
      .locator(this.countryList)
      .filter({ hasText: '(91)' })
      .click()
  }

  // Verify 30-second countdown timer and resend OTP
  verifyResendOTPDisabled = async () => {
    await this.assertElementDisabled(this.resendOTPButton)
    await this.otpInputs.waitFor({ state: 'visible' })
  }

  waitForOTPTimer = async () => {
    await this.otpTimer.waitFor({ state: 'visible' })
  }

  getTimerText = async () => {
    return await this.otpTimer.textContent()
  }

  assertTimerValue = async () => {
    const timerText = await this.getTimerText()
    console.log('Timer value:', timerText)
    await this.assertTextMatches(timerText, /^00:2[0-9]$|^00:30$/)

    await this.page.waitForTimeout(10000)
    const updatedTimerText = await this.getTimerText()
    console.log('Updated timer value:', updatedTimerText)

    // Wait for resend button to be enabled (30 seconds timeout)
    await this.assertElementEnabled(this.resendOTPButton, 30000)
  }

  waitForResendOTP = async () => {
    await this.resendOTPButton.waitFor({ state: 'visible' })
  }

  clickResendOTP = async () => {
    await this.resendOTPButton.waitFor({ state: 'visible', timeout: 30000 })
    await this.assertElementEnabled(this.resendOTPButton, 30000)
    await this.resendOTPButton.click()
  }

  enterOTP = async (otp: string) => {
    await this.otpInputs.waitFor({ state: 'visible' })
    const otpInputElements = await this.otpInputElements.all()
    await otpInputElements[0].click()
    await this.page.keyboard.type(otp)
  }

  clickLogin = async () => {
    await this.loginButton.click()
  }

  // Verify project list content
  getProjectList = async () => {
    await this.page
      .locator(this.projectList)
      .first()
      .waitFor({ state: 'visible' })
    const projectItems = await this.page
      .locator(this.projectList)
      .allTextContents()
    return projectItems.map((name) => name.trim())
  }

  selectProject = async (projectName: string) => {
    await this.page
      .locator(this.projectList)
      .first()
      .waitFor({ state: 'visible' })
    await this.page
      .locator(this.projectList)
      .filter({ hasText: projectName })
      .click()
  }

  verifyProjectListContent = async () => {
    const projectList = await this.getProjectList()
    await this.assertArraysEqual(projectList, Object.values(this.projects))
    await this.selectProject(this.projects.spire)
  }

  // Verifying project and user name
  assertUserInfo = async (expectedUserName: string) => {
    await this.assertElementContainsText(this.userInfo, expectedUserName)
  }

  assertProjectInfo = async (expectedProject: string) => {
    await this.assertElementHasText(this.projectInfo, expectedProject)
  }

  // Verify by clicking corousel and check active project selection
  clickRightCorouselInProfile = async () => {
    await this.page.locator(this.rightArrow).click()
    await this.page.waitForTimeout(2000)
  }

  assertActiveProject = async () => {
    let activeProject = await this.page.locator(this.projectNames).all()
    console.log(activeProject.length)
    let activeProjectValue = activeProject[0].locator(this.activeProject)
    console.log(await activeProject[0].textContent())
    await this.assertNotNull(activeProjectValue)
  }

  // Verify by searching project name
  searchProject = async (searchTerm: string) => {
    await this.projectSearchInput.fill(searchTerm)
  }

  searchAndSelectProject = async (searchTerm: string) => {
    await this.searchProject(searchTerm)
    await this.page.waitForTimeout(3000)
    const projectList = await this.page.locator(this.projectNames).all()
    console.log(await projectList.length)
    console.log(await projectList[0].textContent())
    await projectList[0].click()
  }

  // Logout
  clickLogoutButton = async () => {
    await this.page.locator(this.logoutButton).click()
  }

  logout = async () => {
    await this.clickRightCorouselInProfile()
    await this.clickLogoutButton()
  }

  // Verify projects for specific user
  assertUserProjects = async (
    phoneNumber: string,
    expectedProjects: string[]
  ) => {
    await this.enterPhoneNumber(phoneNumber)
    await this.clickSendOTP()
    await this.page.waitForTimeout(5000)
    await this.enterOTP(this.masterOTP)
    await this.clickLogin()
    await this.page.waitForTimeout(5000)

    const actualProjects = await this.page
      .locator(this.projectList)
      .allTextContents()
    await this.assertArraysEqual(
      actualProjects.map((name) => name.trim()),
      expectedProjects
    )
  }

  // Complete login flow functions
  completeLogin = async (phoneNumber: string, otp: string) => {
    await this.navigateToLoginPage()
    await this.enterPhoneNumber(phoneNumber)
    await this.clickSendOTP()
    await this.enterOTP(otp)
    await this.clickLogin()
  }

  completeLoginWithProject = async (
    phoneNumber: string,
    otp: string,
    projectName: string
  ) => {
    await this.navigateToLoginPage()
    await this.enterPhoneNumber(phoneNumber)
    await this.clickSendOTP()
    await this.enterOTP(otp)
    await this.clickLogin()
    await this.selectProject(projectName)
  }

  // Utility functions
  assertTimerFunctionality = async () => {
    await this.waitForOTPTimer()
    const timerText = await this.getTimerText()
    await this.assertTextMatches(timerText, this.timer.initialValue)

    await this.page.waitForTimeout(this.timer.waitTime)
    await this.waitForResendOTP()
  }

  verifyCountrySearch = async (searchTerm: string, expectedCount: number) => {
    await this.searchCountry(searchTerm)
    const count = await this.getCountryListCount()
    await this.assertElementCount(
      this.page.locator(this.countryList),
      expectedCount
    )
  }
}
