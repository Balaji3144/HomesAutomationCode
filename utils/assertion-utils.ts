import { expect, Locator, Page } from '@playwright/test'
import { CommonSelectorsIcons } from '@ui/selectors'

export class AssertionUtils extends CommonSelectorsIcons {
  // ==================== TEXT CONTENT ASSERTIONS ====================

  async assertTextEquals(
    actualText: string | null | number,
    expectedText: string | number
  ): Promise<void> {
    expect(actualText).toBe(expectedText)
  }

  async assertTextContains(
    actualText: string | null,
    expectedText: string
  ): Promise<void> {
    expect(actualText).toContain(expectedText)
  }

  async assertTextMatches(
    actualText: string | null,
    pattern: RegExp
  ): Promise<void> {
    expect(actualText).toMatch(pattern)
  }

  async assertTextLength(
    actualText: string | null,
    expectedLength: number
  ): Promise<void> {
    expect(actualText?.length).toBe(expectedLength)
  }

  // ==================== ELEMENT VISIBILITY ASSERTIONS ====================

  async assertElementVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible()
  }

  async assertElementHidden(locator: Locator): Promise<void> {
    await expect(locator).toBeHidden()
  }

  async assertElementEnabled(
    locator: Locator,
    timeout?: number
  ): Promise<void> {
    await expect(locator).toBeEnabled({ timeout: timeout || 1000 })
  }

  async assertElementDisabled(locator: Locator): Promise<void> {
    await expect(locator).toBeDisabled()
  }

  async assertElementChecked(locator: Locator): Promise<void> {
    await expect(locator).toBeChecked()
  }

  async assertElementNotChecked(locator: Locator): Promise<void> {
    await expect(locator).not.toBeChecked()
  }

  async assertElementFocused(locator: Locator): Promise<void> {
    await expect(locator).toBeFocused()
  }

  // ==================== ELEMENT ATTRIBUTE ASSERTIONS ====================

  async assertElementHasAttribute(
    locator: Locator,
    attribute: string,
    value: string
  ): Promise<void> {
    await expect(locator).toHaveAttribute(attribute, value)
  }

  async assertElementHasClass(
    locator: Locator,
    className: string
  ): Promise<void> {
    await expect(locator).toHaveClass(new RegExp(`\\b${className}\\b`))
    // const hasClass = await locator.evaluate((el, cls) => el.classList.contains(cls), className);
    // expect(hasClass).toBe(true);
  }

  async assertElementHasCSS(
    locator: Locator,
    property: string,
    value: string
  ): Promise<void> {
    await expect(locator).toHaveCSS(property, value)
  }

  // ==================== ELEMENT TEXT ASSERTIONS ====================

  async assertElementHasText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toHaveText(text)
  }

  async assertElementContainsText(
    locator: Locator,
    text: string
  ): Promise<void> {
    await expect(locator).toContainText(text)
  }

  async assertElementHasValue(locator: Locator, value: string): Promise<void> {
    await expect(locator).toHaveValue(value)
  }

  // ==================== COUNT ASSERTIONS ====================

  async assertElementCount(
    locator: Locator,
    expectedCount: number
  ): Promise<void> {
    await expect(locator).toHaveCount(expectedCount)
  }

  async assertArrayLength(array: any[], expectedLength: number): Promise<void> {
    expect(array.length).toBe(expectedLength)
  }

  // ==================== ARRAY ASSERTIONS ====================

  async assertArrayContains(array: any[], item: any): Promise<void> {
    expect(array).toContain(item)
  }

  async assertArrayNotContains(array: any[], item: any): Promise<void> {
    expect(array).not.toContain(item)
  }

  async assertArraysEqual(
    actualArray: any[],
    expectedArray: any[]
  ): Promise<void> {
    expect(actualArray).toEqual(expectedArray)
  }

  // ==================== NUMERIC ASSERTIONS ====================

  async assertGreaterThan(actual: number, expected: number): Promise<void> {
    expect(actual).toBeGreaterThan(expected)
  }

  async assertLessThan(actual: number, expected: number): Promise<void> {
    expect(actual).toBeLessThan(expected)
  }

  async assertGreaterThanOrEqual(
    actual: number,
    expected: number
  ): Promise<void> {
    expect(actual).toBeGreaterThanOrEqual(expected)
  }

  async assertLessThanOrEqual(actual: number, expected: number): Promise<void> {
    expect(actual).toBeLessThanOrEqual(expected)
  }

  // ==================== URL ASSERTIONS ====================

  async assertPageURL(page: Page, expectedURL: string): Promise<void> {
    await expect(page).toHaveURL(expectedURL)
  }

  async assertPageURLContains(page: Page, urlPart: string): Promise<void> {
    await expect(page).toHaveURL(new RegExp(urlPart))
  }

  // ==================== BOOLEAN ASSERTIONS ====================

  async assertTrue(value: boolean): Promise<void> {
    expect(value).toBe(true)
  }

  async assertFalse(value: boolean): Promise<void> {
    expect(value).toBe(false)
  }

  // ==================== NULL/UNDEFINED ASSERTIONS ====================

  async assertNull(value: any): Promise<void> {
    expect(value).toBeNull()
  }

  async assertNotNull(value: any): Promise<void> {
    expect(value).not.toBeNull()
  }

  async assertUndefined(value: any): Promise<void> {
    expect(value).toBeUndefined()
  }

  async assertNotUndefined(value: any): Promise<void> {
    expect(value).not.toBeUndefined()
  }
}
