import { Page, Locator, BrowserContext } from '@playwright/test'
import { MainPage } from '@utils/common-utils'
import { BUTTON_TEXT, DIALOG_MESSAGES } from '@constants'

export class QuickContactsPage extends MainPage {
  readonly context: BrowserContext
  readonly contactCard: Locator
  readonly addcontactButton: Locator
  readonly navbarItem: Locator
  readonly dialogMessaage: Locator
  readonly contactCardName: Locator
  readonly contactCardDesignation: Locator
  readonly contactName: Locator
  readonly contactDesignation: Locator
  readonly headerName: Locator
  readonly selectedContactCard: Locator
  readonly selectedContactCardName: Locator
  readonly selectedContactCardDesignation: Locator
  readonly dialogSubmessage: Locator
  readonly deleteButton: Locator
  readonly saveButton: Locator
  readonly cancelButton: Locator
  readonly errorMessage: Locator
  readonly searchText: Locator
  readonly chipsWrapper: Locator
  readonly searchInput: Locator
  readonly dialogCloseIcon: Locator

  // Test data properties
  moduleName: string
  mainContact: {
    readonly type: string
    readonly Dropdowntype: string
    readonly name: string
    readonly number: string
    readonly mail: string
    readonly address: string
    readonly description: string
  }
  subContact: {
    readonly type: string
    readonly Dropdowntype: string
    readonly name: string
    readonly number: string
    readonly mail: string
    readonly address: string
    readonly description: string
  }
  duplicateContact: {
    readonly name: string
  }
  card: {
    readonly type: string
    readonly name: string
  }
  contactsSelectors: {
    readonly fireIcon: string
    readonly societyIcon: string
    readonly ambulanceIcon: string
    readonly hospitalIcon: string
    readonly policeIcon: string
  }

  constructor(page: Page, context: BrowserContext) {
    super(page)
    this.page = page
    this.context = context

    // Initialize test data first
    this.moduleName = 'Quick Contacts'
    this.mainContact = {
      type: 'Fire Brigade',
      Dropdowntype: ' Fire Brigade ',
      name: 'A11 automation purpose',
      number: '9383838293',
      mail: 'automation@gmail.com',
      address: '',
      description: 'Quick Contacts'
    }
    this.subContact = {
      type: 'Police',
      Dropdowntype: ' Police ',
      name: 'A12 automation purpose',
      number: '8474838494',
      mail: 'homesinnncricles@gmail.com',
      address: 'Gachobowli, Hyderabad',
      description: 'Hello'
    }
    ;((this.card = {
      type: 'Ambulance',
      name: 'harsha'
    }),
      (this.duplicateContact = {
        name: 'Hospital'
      }),
      (this.contactsSelectors = {
        fireIcon: '.ph-fire-extinguisher',
        societyIcon: '.ph-buildings',
        ambulanceIcon: '.ph-first-aid',
        hospitalIcon: '.ph-stethoscope',
        policeIcon: '.ph-police-car'
      }))

    this.contactCard = page.locator('.contact-card')
    this.addcontactButton = page.locator('.button-base', {
      hasText: ' Add Contact '
    })
    this.navbarItem = page.locator('.nav-route', { hasText: this.moduleName })
    this.dialogMessaage = page.locator('.dialog-message')
    this.contactCardName = page.locator('.contact-card-details .contact-name')
    this.contactCardDesignation = page.locator(
      '.contact-card-details .contact-designation'
    )
    this.contactName = page.locator('.contact-card-name')
    this.contactDesignation = page.locator('.contact-card-designation')
    this.headerName = page.locator('.heading')
    this.selectedContactCard = page.locator('.contact-card.selected-card')
    this.selectedContactCardName = page.locator(
      '.contact-card.selected-card .contact-name'
    )
    this.selectedContactCardDesignation = page.locator(
      '.contact-card.selected-card .contact-designation'
    )
    this.dialogSubmessage = page.locator('.dialog-msg')
    this.deleteButton = page.locator('.button-base', {
      hasText: BUTTON_TEXT.DELETE
    })
    this.saveButton = page.locator('.button-base', {
      hasText: BUTTON_TEXT.SAVE
    })
    this.cancelButton = page.locator('.button-base', {
      hasText: BUTTON_TEXT.CANCEL
    })
    this.errorMessage = page.locator('.error-text')
    this.searchText = page.locator('.toolbar-text')
    this.chipsWrapper = page.locator('.chips-wrapper')
    this.searchInput = page.locator('.search-input')
    this.dialogCloseIcon = page.locator('.dialog-header .ph-x')
  }

  addContactButton = async () => {
    await this.addcontactButton.click()
  }

  assertDialogTitle = async (expectedText: string) => {
    const actualText = await this.page.locator(this.dialogTitle).textContent()
    await this.assertTextEquals(expectedText, actualText || '')
  }

  fillContactType = async (type: string) => {
    await this.singleSelect(this.page, 'Contact type *', type)
  }

  fillContactName = async (contactName: string) => {
    const contactNameField = await this.getLocatorByLabel(
      this.page,
      'Name *',
      this.inputField
    )
    await contactNameField.fill(contactName)
  }

  fillPhoneNumber = async (number: string) => {
    const phoneNumberField = await this.getLocatorByLabel(
      this.page,
      'Phone Number *',
      this.inputField
    )
    await phoneNumberField.fill(number)
  }

  fillEmail = async (email: string) => {
    const emailField = await this.getLocatorByLabel(
      this.page,
      'Email',
      this.inputField
    )
    await emailField.fill(email)
  }

  fillDescription = async (description: string) => {
    const descriptionField = await this.getLocatorByLabel(
      this.page,
      'Description',
      this.inputField
    )
    await descriptionField.fill(description)
  }
  dialogAddContactButton = async () => {
    await this.addcontactButton.nth(1).click()
  }

  assertContactDetails = async () => {
    await this.assertTextEquals(
      this.mainContact.name,
      (await this.selectedContactCardName.textContent()) || ''
    )
    await this.assertTextEquals(
      this.mainContact.type,
      (await this.selectedContactCardDesignation.textContent()) || ''
    )
  }

  saveContact = async () => {
    await this.saveButton.click()
  }

  copyText = async () => {
    await this.page.locator(this.copyIcon).click()
    await this.context.grantPermissions(['clipboard-read', 'clipboard-write'])
    const handle = await this.page.evaluateHandle(() =>
      navigator.clipboard.readText()
    )
    console.log(handle)
    const clipboardContent = await handle.jsonValue()
    await this.assertTextEquals(clipboardContent, this.mainContact.number)
  }
  assertHeaderText = async (expectedText: string) => {
    await this.assertTextEquals(
      expectedText,
      (await this.headerName.textContent()) || ''
    )
  }
  openContact = async (contactName: string, contactType: string) => {
    let contact = await this.selectedContactCard.textContent()
    if (contact == contactName + contactType) {
      console.log(contactName + 'Contact already selected')
    } else {
      await this.contactCardName.click()
      await this.assertTextEquals(
        contactName,
        (await this.contactCardName.textContent()) || ''
      )
      await this.assertTextEquals(
        contactType,
        (await this.contactCardDesignation.textContent()) || ''
      )
    }
  }

  editContact = async () => {
    await this.page.locator(this.editIcon).click()
    await this.fillContactType(this.subContact.type)
    await this.fillContactName(this.subContact.name)
    await this.fillPhoneNumber(this.subContact.number)
    await this.fillEmail(this.subContact.mail)
    await this.saveContact()
    await this.waitForContentLoad(this.page)
  }

  isFindContact = async (findElement: string, available: boolean = true) => {
    const contacts: Array<string> = await this.page.$$eval(
      '.contact-card',
      (elements) => elements.map((el) => el.textContent?.trim() || '')
    )
    await this.waitForContentLoad(this.page)
    const isPresent = contacts.includes(findElement)
    console.log(isPresent, available)
    await this.assertTextEquals(available.toString(), isPresent.toString())
  }

  deleteAndCancel = async () => {
    await this.page.locator(this.deleteIcon).click()
    await this.assertTextEquals(
      DIALOG_MESSAGES.DELETE_CONFIRMATION,
      (await this.dialogSubmessage.textContent()) || ''
    )
    await this.cancelButton.click()
  }
  deleteContact = async (contactName: string) => {
    await this.page.locator(this.deleteIcon).click()
    await this.assertTextEquals(
      DIALOG_MESSAGES.DELETE_CONFIRMATION,
      (await this.dialogSubmessage.textContent()) || ''
    )
    await this.deleteButton.click()
  }
  totalCountOfContacts = async () => {
    const items = await this.page.$$('.contact-card')
    return items.length
  }

  assertCountOfContacts = async () => {
    const listcount = await this.totalCountOfContacts()
    const headerCount = await this.searchText.textContent()
    await this.assertTextEquals(` ${listcount} contacts `, headerCount || '')
  }

  openDropdown = async (page, label: string, fromFilter: boolean = false) => {
    let dropDown
    if (fromFilter) {
      dropDown = await this.getLocatorByFilterLabel(page, label, this.dropDown)
    } else {
      dropDown = await this.getLocatorByLabel(page, label, this.dropDown)
    }
    await dropDown.click()
    const optionsList = page.locator('.options-wrapper')
    await this.assertElementVisible(optionsList)
  }

  closeDropdown = async (page, label: string, fromFilter: boolean = false) => {
    let dropDown
    if (fromFilter) {
      dropDown = await this.getLocatorByFilterLabel(page, label, this.dropDown)
    } else {
      dropDown = await this.getLocatorByLabel(page, label, this.dropDown)
    }
    dropDown.click()
  }

  assertErrorTextCheck = async (errorText: string) => {
    let text = await this.page.locator(this.errorMsgVisible).textContent()
    await this.assertTextEquals(errorText, text || '')
  }
  clearField = async (label: string) => {
    const phoneNumberField = await this.getLocatorByLabel(
      this.page,
      label,
      this.inputField
    )
    await phoneNumberField.clear()
  }

  clearSearchField = async () => {
    await this.page.locator(this.searchBar).clear()
  }

  assertErrorCount = async (count: number) => {
    const text = await this.page.$$('.error-text:visible')
    await this.assertTextEquals(count.toString(), text.length.toString())
  }
  inputClick = async (label: string) => {
    const inputField = await this.getLocatorByLabel(
      this.page,
      label,
      this.inputField
    )
    await inputField.click()
  }
  closeDialog = async () => {
    await this.dialogCloseIcon.click()
  }

  assertContactName = async (contactName: string) => {
    let cardName = await this.contactCardName.textContent()
    await this.assertTextEquals(contactName, cardName || '')
  }

  assertContactDesignation = async (contactDesignation: string) => {
    let cardDesignation = await this.contactCardDesignation.textContent()
    await this.assertTextEquals(contactDesignation, cardDesignation || '')
  }

  searchContact = async (contactName: string) => {
    await this.page.locator(this.searchBar).fill(contactName)
    await this.waitForContentLoad(this.page)
  }

  assertSearchResult = async (value: number, totalValue: number) => {
    await this.assertToolbarText(value, totalValue)
    await this.waitForContentLoad(this.page)
    await this.assertContactDesignation(this.card.type)
    const iconVisibilty = await this.page.locator(
      `this.contactCard ${this.contactsSelectors.ambulanceIcon}`
    )
    console.log(await iconVisibilty.isVisible())
  }

  assertToolbarText = async (totalValue: number, value: number) => {
    const headerCount = await this.page.locator(this.toolbarText).textContent()
    await this.assertTextEquals(
      headerCount,
      ` ${value} of ${totalValue} results `
    )
  }

  searchResultChecker = async (searchTerm: string) => {
    await this.searchContact(searchTerm)
    await this.waitForContentLoad(this.page)
    const data = await this.page.$$eval('.contact-name', (elements) =>
      elements.map((el) => el.textContent)
    )
    return data.length
  }

  assertSortByName = async () => {
    const lis = await this.page.$$eval('.contact-name', (elements) =>
      elements.map((el) => el.textContent?.toLowerCase())
    )
    let texts = lis.slice()
    texts.sort()
    await this.assertArraysEqual(texts, lis)
  }

  assertSortByType = async () => {
    const lis = await this.page.$$eval('.contact-designation', (elements) =>
      elements.map((el) => el.textContent)
    )
    await this.assertTextEquals(lis[0], 'Ambulance')
  }

  applyQuickFilters = async (filterType: string) => {
    const contactslist = await this.page.$$eval('.contact-name', (elements) =>
      elements.map((el) => el.textContent)
    )
    const contactsCount = contactslist.length
    await this.chipsWrapper.getByText(filterType).click()
    await this.waitForContentLoad(this.page)
    const lis = await this.page.$$eval('.contact-designation', (elements) =>
      elements.map((el) => el.textContent)
    )
    await this.waitForContentLoad(this.page)
    const nameCount = lis.length
    await this.assertTextEquals(lis[nameCount - 1], filterType)
    await this.assertTextEquals(lis[0], filterType)
    await this.assertToolbarText(contactsCount, nameCount)
    await this.chipsWrapper.getByText(filterType).click()
  }

  applyMultipleQuickFilters = async () => {
    const contactslist = await this.page.$$eval('.contact-name', (elements) =>
      elements.map((el) => el.textContent)
    )
    const contactsCount = contactslist.length
    await this.chipsWrapper.getByText(this.mainContact.type).click()
    await this.chipsWrapper.getByText(this.subContact.type).click()
    await this.waitForContentLoad(this.page)
    const typelist = await this.page.$$eval(
      '.contact-designation',
      (elements) => elements.map((el) => el.textContent)
    )
    const excludedTypes = ['Ambulance', 'Hospital', 'Society']
    for (const type of excludedTypes) {
      await this.assertArrayNotContains(typelist, type)
    }
    await this.assertToolbarText(contactsCount, typelist.length)
  }
}
