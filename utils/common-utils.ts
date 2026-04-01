import { expect, chromium } from '@playwright/test'
import { readFileSync } from 'fs'
//import ComparePdf from 'compare-pdf'
import { BASE_URL, BUTTON_TEXT, LOGIN_DATA } from '@constants'
import * as path from 'path'
import { AssertionUtils } from './assertion-utils'

export class MainPage extends AssertionUtils {
  constructor(public page: any) {
    super()
  }

  isElementVisible = async (page: any, selector: any) => {
    try {
      const element = await page.locator(selector)
      await element.waitFor({ state: 'visible', timeout: 5000 })
      console.log('Element is visible')
      return true
    } catch (error) {
      console.log('Element is not visible')
      return false
    }
  }

  createPage = async (
    headlessValue: boolean = false,
    contextArg: boolean = false
  ) => {
    const browser = await chromium.launch({ headless: headlessValue })
    const context = await browser.newContext()
    const page = await context.newPage()
    if (contextArg) return { pageValue: page, contextData: context }
    else return page
  }

  login = async (page: any, projectName: string, phoneNumber: string) => {
    await page.goto(BASE_URL)

    if (!(await this.isElementVisible(page, this.userProfile))) {
      await page.locator(this.loginHeader, {
        hasText: "Let's login you in"
      })

      await page.locator(this.phoneNumberInput).fill(phoneNumber)
      await page.locator(this.sendOTP).click()
      await this.isElementVisible(page, this.otpBox)

      // The otp input has the same selectors it is not possible to use the fill method so we need to make turn around to make as the user typing the otp
      let otpInput = await page.$$(this.eachOtpBox)
      await otpInput[0].click()
      await page.keyboard.type(LOGIN_DATA.OTP)

      await page.locator(this.button, { hasText: ' Login ' }).click()
      await page.locator(this.projectList, { hasText: projectName }).click()
      console.log('Selected project:', projectName)

      page.locator('.sub-heading', { hasText: "Let's help you get started" })
    } else {
      console.log('already logged in')
    }
  }

  clicknavbarItem = async (page: any, NavbarItem: string) => {
    await page
      .locator('.nav-route .leading')
      .filter({ hasText: NavbarItem })
      .click()
    await page
      .locator(this.headingText)
      .filter({ hasText: NavbarItem.trim() })
      .waitFor({ state: 'visible' })
  }

  singleSelect = async (
    page: any,
    label: string,
    selectedOption: string,
    fromFilter: boolean = false
  ) => {
    let dropDown = fromFilter
      ? await this.getLocatorByFilterLabel(page, label, this.dropDown)
      : await this.getLocatorByLabel(page, label, this.dropDown)

    await dropDown.click()
    const optionsList = page
      .locator('.options-wrapper')
      .waitFor({ state: 'visible' })
    const option = page
      .locator('.item-name', { hasText: selectedOption })
      .first()
    await option.click()
  }

  multiSelectDropDown = async (
    page: any,
    label: string,
    selectedOptions: Array<string>,
    fromFilter: boolean = false
  ) => {
    let dropDown = fromFilter
      ? await this.getLocatorByFilterLabel(page, label, this.dropDown)
      : await this.getLocatorByLabel(page, label, this.dropDown)

    await dropDown.click()
    const optionsList = page
      .locator('.options-wrapper')
      .waitFor({ state: 'visible' })
    for (let i = 0; i < selectedOptions.length; i++) {
      const option = page
        .locator(
          `.multi-list-item > .item-name:has-text("${selectedOptions[i]}")`
        )
        .first()
      await option.click()
    }
    await dropDown.click()
  }

  applySort = async (page: any, type: string) => {
    await page.locator(this.sortIcon).click()
    await page.locator('.items-wrap').getByText(type).click()
    await this.waitForContentLoad(page)
    await page.locator(this.sortIcon).click()
  }

  comparePDF = async (
    page: any,
    actualPdfPath: string,
    baselinePdfPath: string
  ) => {
    let config = {
      paths: {
        actualPdfRootFolder: process.cwd() + '/downloads',
        baselinePdfRootFolder: process.cwd() + '/tests/test-data/files/',
        actualPngRootFolder: process.cwd() + '/data/actualPngs',
        baselinePngRootFolder: process.cwd() + '/data/baselinePngs',
        diffPngRootFolder: process.cwd() + '/data/diffPngs'
      },
      settings: {
        imageEngine: 'imagemagick',
        density: 100,
        quality: 70,
        tolerance: 0,
        threshold: 0.05,
        cleanPngPaths: false,
        matchPageCount: true
      }
    }
    const result = new ComparePdf(config)
      .actualPdfFile(actualPdfPath)
      .baselinePdfFile(baselinePdfPath)
      .compare()
    console.log(result)
    return result
  }

  uploadFile = async (page: any, pdfName: string, fileSelector: string) => {
    const file = path.join(__dirname, `../test-data/files/${pdfName}`)
    await page.locator(fileSelector).setInputFiles(file)
  }

  downloadFile = async (page, Text: string, fileName: string) => {
    const button = page.locator('.button-content').filter({ hasText: Text })
    await button.click()
    // await page.getByText(Text).click()
    const downloadPromise = page.waitForEvent('download')
    const downloadedPdf = await downloadPromise
    await downloadedPdf.saveAs('./downloads/' + fileName)
  }

  dragAndDrop = async (
    page: any,
    fileSelector: string,
    fileType: string,
    fileName: string
  ) => {
    const filePath = path.join(__dirname, `../test-data/files/${fileName}`)
    const buffer = readFileSync(filePath)
    const dataTransfer = await page.evaluateHandle(
      ({ data, fileType }: { data: any; fileType: any }) => {
        const dt = new DataTransfer()
        const file = new File(
          [new Uint8Array(data)],
          `staff-id-card.${fileType}`,
          {
            type: `application/${fileType}`
          }
        )
        dt.items.add(file)
        return dt
      },
      { data: Array.from(buffer), fileType: fileType }
    )

    await page.dispatchEvent(fileSelector, 'drop', { dataTransfer })
  }

  getToast = async (page: any) => {
    const toastLocator = page.locator('.toast-wrapper .toast-content')
    await toastLocator.waitFor({ state: 'visible', timeout: 5000 })
    return toastLocator
  }

  getToastText = async (page: any, nth: number = 0) => {
    const toastLocator = page
      .locator('.toast-wrapper .toast-content')
      .nth(nth)
      .textContent()
    return toastLocator
  }

  switchProjects = async (page: any, projectName: string) => {
    await page.locator(this.userProfile).click()
    if (
      await this.isElementVisible(
        page,
        `.project-listing li:has-text("${projectName}")`
      )
    )
      await page
        .locator(`.project-listing li:has-text("${projectName}")`)
        .click()
    else {
      console.log(`no project found with that name ${projectName}`)
      await page.locator(this.headingText + ' ' + this.closeIcon).click()
    }
  }

  logout = async (page: any) => {
    await page.click('body')
    await page.click(this.rightArrow)
    await page.click(this.logoutButton)
  }

  selectDateForInput = async (page: any, dateStr: string, selector: any) => {
    const date = new Date(dateStr)
    const year = date.getFullYear()
    const month = date.getMonth()
    const day = date.getDate()

    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sept',
      'Oct',
      'Nov',
      'Dec'
    ]

    await selector.click()
    await page.waitForSelector(this.calender)

    while (true) {
      // Get all visible years
      const years = await page.$$eval(this.calenderCell, (cells: any) =>
        cells.map((cell: any) => parseInt(cell.textContent || ''))
      )
      if (years.includes(year)) {
        await page.locator(this.calenderCell, { hasText: String(year) }).click()
        break
      } else {
        const yearRange = await page.textContent(this.calenderYearRange)
        const [startYearStr, endYearStr] = (yearRange || '')
          .split('–')
          .map((s: any) => s.trim())
        const startYear = parseInt(startYearStr)
        const endYear = parseInt(endYearStr)

        if (year < startYear) {
          await page.click(this.calenderPrevButton)
        } else if (year > endYear) {
          await page.click(this.calenderNextButton)
        }
      }
    }
    //selecting month
    await page
      .locator(this.calenderCell, { hasText: monthNames[month] })
      .click()
    //selecting date
    await page.locator(this.calenderCell, { hasText: String(day) }).click()
  }

  waitForContentLoad = async (page: any) => {
    await page.waitForTimeout(302) // Waiting for the loader to be visible
    await page.locator(this.loader).waitFor({ state: 'hidden' })
  }

  getLocatorByLabel = (page: any, label: string, baseLocator: string) => {
    let locator = page
      .locator(this.label, { hasText: label })
      .locator('..')
      .locator(baseLocator)
    return locator
  }

  getLocatorByFilterLabel = (page: any, label: string, baseLocator: string) => {
    let locator = page
      .locator(this.label, { hasText: label })
      .locator('..')
      .locator('..')
      .locator(baseLocator)
    return locator
  }

  clickByLocator = async (
    locator: any,
    filterOptions?: { hasText?: string; index?: number }
  ) => {
    try {
      let targetLocator = locator
      if (filterOptions?.hasText) {
        targetLocator = locator.filter({ hasText: filterOptions.hasText })
      }
      if (filterOptions?.index !== undefined) {
        targetLocator = targetLocator.nth(filterOptions.index)
      }
      await targetLocator.waitFor({ state: 'visible' })
      await targetLocator.click()
    } catch (error) {
      console.error('Failed to click element using locator:', error)
      throw error
    }
  }

  clickBySelector = async (
    page: any,
    selector: string,
    filterOptions?: { hasText?: string; index?: number }
  ) => {
    try {
      let locator = page.locator(selector)
      if (filterOptions?.hasText) {
        locator = locator.filter({ hasText: filterOptions.hasText })
      }
      if (filterOptions?.index !== undefined) {
        locator = locator.nth(filterOptions.index)
      }
      await locator.waitFor({ state: 'visible' })
      await locator.click()
    } catch (error) {
      console.error(
        `Failed to click element using selector ${selector}:`,
        error
      )
      throw error
    }
  }
}

export const setTimeInput = async (
  page,
  controlName,
  hour,
  minute,
  meridiem
) => {
  const timeInput = page
    .locator(`app-time-input[formcontrolname=${controlName}]`)
    .first()
  // Wait for the input fields to be enabled and visible
  const hourInput = timeInput.locator('.time-input').nth(0)
  const minuteInput = timeInput.locator('.time-input').nth(1)
  // Wait for inputs to be visible and enabled
  await expect(hourInput).toBeVisible()
  await expect(hourInput).toBeEnabled()
  await hourInput.fill(hour.padStart(2, '0'))
  await expect(minuteInput).toBeVisible()
  await expect(minuteInput).toBeEnabled()
  await minuteInput.fill(minute.padStart(2, '0'))
  await timeInput.locator('.time-btn', { hasText: meridiem }).click()
}

export const PermissionTab = async (page, secureOption, accessType) => {
  // Select Secure Mobile App permission
  const secureDropdown = page.locator(
    'app-select[formcontrolname="secureMobileAppPermission"] .select-input'
  )
  await secureDropdown.click()
  await page
    .locator(`.option-list .item-name:text-is("${secureOption}")`)
    .click()
  // Select the access type based on parameter
  const manageDropdown = page.locator(
    'app-select[formcontrolname="manageWebAndMobileAppPermission"] .select-input'
  )
  await manageDropdown.click()
  if (accessType === 'admin') {
    await page
      .locator('.option-list .list-item')
      .filter({ hasText: 'Admin Access' })
      .click()
  } else if (accessType === 'advance') {
    await page
      .locator('.option-list .list-item')
      .filter({ hasText: 'Advance Access' })
      .click()
    // Only click edit button for advance access
    const editButton = page.locator(
      'div.permission-item:has-text("Manage Web And Mobile App") button.edit-button'
    )
  }
}

export const SetPermissions = async (page, options) => {
  const { categories, subCategories, type, nested } = options
  // Wait for the permissions page to be fully loaded
  await page.waitForLoadState('networkidle')
  // Step 1: click category checkboxes if provided
  if (categories) {
    for (const name of categories) {
      // Use the correct selector for main permission category checkboxes
      const categoryCheckbox = page.locator(
        `.main-permission-category-wrapper:has-text("${name}") mat-checkbox input[type="checkbox"]`
      )
      await categoryCheckbox.waitFor({ state: 'attached' })
      await categoryCheckbox.check()
    }
  }
  // Step 2: click subcategory checkboxes if provided (only if no categories were clicked)
  if (subCategories && !categories) {
    for (const name of subCategories) {
      // Use the correct selector for sub-permission category checkboxes
      const subCategoryCheckbox = page
        .locator(
          `.sub-permission-category-wrapper:has-text("${name}") mat-checkbox input[type="checkbox"]`
        )
        .first()
      await subCategoryCheckbox.waitFor({ state: 'attached' })
      await subCategoryCheckbox.check()
    }
  }
  // Step 3: handle type checkbox
  if (type) {
    // Determine which subcategory to target for type selection
    let targetSubCategory = null
    if (subCategories?.length) {
      // Use the first provided subcategory
      targetSubCategory = subCategories[0]
    } else if (categories?.length) {
      // If no subcategories provided but categories are, use "Quick Contacts" as default
      targetSubCategory = 'Quick Contacts'
    }
    if (targetSubCategory) {
      if (type === 'admin') {
        // Click admin radio button for the target subcategory
        const adminRadio = page.locator(
          `.sub-permission-category-wrapper:has-text("${targetSubCategory}") .permission-level-options:has-text("Admin") input[type="radio"]`
        )
        await adminRadio.waitFor({ state: 'attached' })
        await adminRadio.check()
      } else if (type === 'advance') {
        // Click advance radio button for the target subcategory
        const advanceRadio = page.locator(
          `.sub-permission-category-wrapper:has-text("${targetSubCategory}") .permission-level-options:has-text("Advance") input[type="radio"]`
        )
        await advanceRadio.waitFor({ state: 'attached' })
        await advanceRadio.check()
        console.log(`Set ${targetSubCategory} to advance type`)
        // Step 4: handle nested only if type is advance
        if (nested) {
          for (const name of nested) {
            const nestedCheckbox = page.locator(
              `.advance-options-container input[name="${name}"]`
            )
            await nestedCheckbox.waitFor({ state: 'attached' })
            await nestedCheckbox.check()
          }
        }
      }
    }
  }
}

