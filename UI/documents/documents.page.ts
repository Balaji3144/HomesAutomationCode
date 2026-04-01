import { Page, Locator, BrowserContext, selectors, Selectors, expect } from '@playwright/test'
import { MainPage } from '@utils/common-utils'
import { BUTTON_TEXT, DIALOG_MESSAGES,MODULES } from '@constants'
import { DocumentsData } from './documents.data'
import { hasUncaughtExceptionCaptureCallback, throwDeprecation } from 'process'
import { threadId } from 'worker_threads'
import Module from 'module'
import { promises } from 'dns'
import { CommonSelectorsIcons } from '@ui/selectors'
import { asyncWrapProviders } from 'async_hooks'

export class DocumentsPage extends MainPage {
 // Main page Locators
  readonly navbarItem: Locator
  readonly documentsHeader: Locator
  readonly tabs: Locator
  readonly searchInput: Locator
  readonly folderHeader: Locator
  readonly newFolder: Locator
  readonly folderList: Locator

  //Mainpage Card Locator
  readonly folderCard: Locator
  readonly folderIcon: Locator
  readonly folderMenuDot: Locator
  readonly folderMenuOptions: Locator
  readonly folderName: Locator
  readonly folderTypeAndCount: Locator

  // New and edit Folder pop-up Locator
  readonly newHeader: Locator
  readonly editNewHeader: Locator
  readonly fileNameInput: Locator
  readonly editFileNameInput: Locator
  readonly editFolderType: Locator
  readonly editFolderTypes: Locator
  readonly folderType: Locator
  readonly folderTypes: Locator
  readonly cancelButton: Locator
  readonly createButton: Locator
  readonly editSaveButton: Locator

  //Main page dialogbox Locator
  readonly viewDetailsButton: Locator
  readonly downloadButton: Locator
  readonly editButton: Locator
  readonly deleteButton: Locator

  //Details dailog header
  readonly detailsDialogHeader: Locator
  readonly detailsFolderName: Locator
  readonly createdBy: Locator
  readonly createdOn: Locator
  readonly visibilityType: Locator


  //Delete confirmation dialogbox Locator
  readonly deleteDailogCloseButton: Locator
  readonly deleteDialogTitle: Locator
  readonly deleteDialogMessage: Locator
  readonly confirmDeleteButton: Locator
  readonly cancelDeleteButton: Locator



  // Error and validation locators
  readonly errorMessages: Locator
  readonly tooltipIcon: Locator
  readonly tooltipMessage: Locator


constructor(page: Page) {
  super(page)
  this.page =page
 
  //Header and navigation
  this.documentsHeader = page.locator(this.headingText,{
    hasText: 'Documents'
  })
  this.documentsHeader
 
  // Add and edit dialog Locator
  this.searchInput = page.locator(this.searchBar)
  this.newHeader = page.locator(this.dialogWrapper,{hasText:'New Folder'})
  this.editNewHeader = page.locator(this.dialogWrapper,{hasText:'Edit'})
  this.newFolder = page.locator(this.button,{hasText: ' New Folder '
  })
  this.fileNameInput = this.getLocatorByLabel(page,'File Name',this.inputField)
  this.folderType = page.locator(DocumentsData.selectors.radioitem,{hasText:' Only me'})
  this.folderTypes = page.locator(DocumentsData.selectors.radioitem,{hasText:' All Staff'})
  this.editFolderType = page.locator(DocumentsData.selectors.radioitem,{hasText:' Only me'})
  this.editFolderTypes = page.locator(DocumentsData.selectors.radioitem,{hasText:' All Staff'})
  this.createButton = page.locator(this.button,{hasText:BUTTON_TEXT.CREATE})
  this.cancelButton = page.locator(this.button,{hasText:BUTTON_TEXT.CANCEL})
  this.editSaveButton = page.locator(this.button,{hasText:BUTTON_TEXT.SAVE})

  //Delete Dailog Locator
  this.confirmDeleteButton = page.locator(this.dialogAlert +' '+this.button,{hasText:BUTTON_TEXT.DELETE})
  this.deleteDialogTitle = page.locator(this.dialogAlert +' '+this.dialogTitle,{hasText:'Delete'})
  this.deleteDialogMessage = page.locator(this.dialogAlert +' '+this.dialogMsg)

  // Error and Validation Locator
  this.errorMessages = page.locator(this.errorMsgVisible)
  this.tooltipIcon = page.locator(this.warningIcon)
  this.tooltipMessage = page.locator(this.warningMsg)

  //Mainpage and Cards
  this.folderList = page.locator(DocumentsData.selectors.folderList)
  this.folderIcon = page.locator(DocumentsData.selectors.folderIcon)
  this.folderCard = page.locator(DocumentsData.selectors.folderCard)
  this.folderName = page.locator(DocumentsData.selectors.folderName)
  this.folderTypeAndCount = page.locator(DocumentsData.selectors.folderTypeAndCount)

  //Main page dailog Locator
  this.folderMenuDot = page.locator(DocumentsData.selectors.folderMenuDot)
  this.folderMenuOptions = page.locator(DocumentsData.selectors.folderMenuOptions)
  this.viewDetailsButton = page.locator(DocumentsData.selectors.folderOptions,{hasText:' View Details '})
  this.downloadButton = page.locator(DocumentsData.selectors.folderOptions,{hasText:'Download '})
  this.editButton = page.locator(DocumentsData.selectors.folderOptions,{hasText:' Edit '})
  this.deleteButton = page.locator(DocumentsData.selectors.folderOptions,{hasText:' Delete '})

// Details Dialog Locator
this.detailsDialogHeader = page.locator(this.dialogTitle,{hasText:'Folder Details'})
this.deleteDailogCloseButton = page.locator(this.dialogHeader).locator(this.closeIcon)
this.detailsFolderName = page.locator('.label-name',{hasText: ' Folder Name '}).locator('..').locator('.label-text')
this.createdBy = page.locator('.label-name',{hasText:' Created By'}).locator('..').locator('.label-text')
this.createdOn = page.locator('.label-name',{hasText: ' Created On'}).locator('..').locator('.label-text')
this.visibilityType = page.locator('.label-name',{hasText:'Visibility'}).locator('..').locator('.label-text')

}

  //Navigation method
  async navigateToDocuments () {
    await this.clicknavbarItem(this.page,MODULES.DOCUMENTS)
    await this.documentsHeader.waitFor()
  }

  async navigationFromSelectFolder () {

  }

  //Search Method
  async searchFile(searchTerm: string) {
    await this.searchInput.fill(searchTerm)
    await this.waitForContentLoad(this.page)
  }
  async clearSearch(){
    await this.searchInput.clear()
    await this.waitForContentLoad(this.page)
  }

  // Operation Add New Folder
async clickNewFolder() {
  await this.clickByLocator(this.newFolder)
}
async Createbut() {
  await this.clickByLocator(this.createButton)
}

async Cancelbut () {
  await this.clickByLocator(this.cancelButton)
}

async clearFolderName(): Promise<void> {
  await this.fileNameInput.press('Control+A')
  await this.fileNameInput.press('Backspace')
}

async selectFolderType(type: 'Only me' | 'All Staff'): Promise<void> {

  const radio = this.page.locator(
    DocumentsData.selectors.radioitem,
    { hasText: type }
  )

  await radio.click()
}

//Error Validation
async verifyFieldValidation(expectedMessage: string): Promise<boolean> {
  try {
    const errorLocator = this.page.locator('.error-text')
    await errorLocator.waitFor({ state: 'visible', timeout: 5000 })
    const actualMessage = await errorLocator.textContent()
    return actualMessage?.trim() === expectedMessage
  } catch (error) {
    console.warn('Validation message not found:', error)
    return false
  }
}

// Delete functionality
  async deleteFolderByName(folderName: string) {

    const folderCard = this.page
      .locator(DocumentsData.selectors.folderCard)
      .filter({ hasText: folderName })
      .first()

    await expect(folderCard).toBeVisible()
 

    // Click 3-dot inside that specific folder
    await folderCard
      .locator(DocumentsData.selectors.folderIcon)
      .click()
     }
     async clickDelete () {
      await this.clickByLocator(this.deleteButton)
     }
 
    async verifyDeleteDialog(): Promise<boolean> {
      const title = await this.deleteDialogTitle.textContent()
      return title === 'Delete Folder'
    }

     async verifyDeleteDialogMessage(): Promise<boolean>{
      const message = await this.deleteDialogMessage.textContent()
      return message === 'You can’t undo this action'
    }
    async confirmDelete() {
      await this.confirmDeleteButton.click()
     }
     async verifyDeleteFolderToast (folderName:string): Promise<boolean> {
      const expedtedMessage = 'Folder Deleted'
      return await this.validateToastMessage(expedtedMessage)
     }

    async validateToastMessage(expectedMessage:string): Promise<boolean>{
      try {
        const toastLocator = await this.getToast(this.page)
        const actualMessage = await toastLocator.textContent()
        return actualMessage?.trim() === expectedMessage
      }catch (error){
        return false
      }
      }
 
      async deleteFolder(){
        await this.clickDelete()
        await this.verifyDeleteDialog()
        await this.verifyDeleteDialogMessage()
        await this.confirmDelete()
        await this.waitForContentLoad(this.page)
 
      }
      async closeToast() : Promise<void> {
        try {
          const closeIcon = this.page.locator('.toast-content').locator(this.closeIcon)
        }catch (error){
          console.warn('No Toast to close or error occurred:',error)
        }
        }
 
  // Download button functionality
  async clickdownload () {
    await this.clickByLocator(this.downloadButton)
   }
  //  async downloadFolder() {
  //   await this.clickdownload()
  //  }

   async closeDetailsDialog() {
    await this.clickByLocator(this.deleteDailogCloseButton)
  }
  async closebutton(){
    await this.closeDetailsDialog()
  }
 
  // Edit button functionality
 
  async waitForEditFolderDialog() {
    await this.editNewHeader.waitFor({ state : 'visible'})
  }
  async clickEdit () {
    await this.clickByLocator(this.editButton)
  }
  async clickUpdate() {
    await this.clickByLocator(this.editSaveButton)
  }
  async verifyEditDialog(): Promise<boolean> {
    const heading = await this.editNewHeader.textContent()
    return heading === 'Edit'
  }

  async setEditFileName(folderEditNameInput: string){
    await this.fileNameInput.fill(folderEditNameInput)
  }

  async editFolderForm (DocumentsData: {
    folderEditNameInput: string
    radioitem: boolean
  })

  {
    await this.setFileName(DocumentsData.folderEditNameInput)
  }
  // Dialog Validationn for a folder creation
  async verifyFolderCreatedDialog (): Promise<boolean> {
try{
    //Wait for the dialog to appear
    const dialogLocator = this. page.locator(DocumentsData.selectors.folderCompleteDialog)
    await dialogLocator.waitFor({ state: 'visible'})

    const messageText = await dialogLocator.textContent()
    console.log(messageText)
    const Msg = 'FolderCreated !'
    return messageText.trim() === Msg}
     catch (error) {
      return false
    }}
  // Details Dialog method
  async viewDetailsFolder(){
    await this.clickDetails()
  }
  async waitForFolderDetailsDialog() {
    await this.detailsDialogHeader.waitFor({ state : 'visible'})
  }
  async getFolderName(): Promise<string> {
    const content = await this.detailsFolderName.textContent()
    if (content === null) {
        'Folder Name field returned null - element may not be visible or present'
 
    }
    return content.trim() || ''
  }

  async getCreatedBy() : Promise<string> {
    const content = await this.createdBy.textContent()
    if (content === null) {
      console.warn(
        'Creadted By field returned null - element may not be visible or present'
      )
    }
    return content || ''
  }

  async getCreatedOn() : Promise<string> {
    await this.createdOn.waitFor({state : 'visible'})
    const content = await this.createdOn.textContent()
    if (content === null) {
      console.warn (
        'Created On filed returned null - element may not be visible or present '
      )
    }
    return content || ''
  }

  async getVisibilityFromDetails() : Promise<string> {
    const content = await this.visibilityType.textContent()
    if (content === 'Only me' ) {
      console.warn (
        'Created On filed returned null - element may not be visible or present '
      )
    }
    return content || ''
  }

  // Details functionality
  async clickDetails (){
    await this.clickByLocator(this.viewDetailsButton)
   }
 
   async verifyDetailsDialog() : Promise <boolean> {
    const header = await this.detailsDialogHeader.textContent()
    return header === 'Folder Details'
  }
  // Verification methods
  async verifyPageTitle() {
    return (await this.documentsHeader.textContent()).trim() === 'Documents'
  }
  async verifyUrlContainsdocuments() {
    return this.page.url().includes('/general/documents')
  }
  async setFileName(folderNameInput: string){
    await this.fileNameInput.fill(folderNameInput)
  }
  private async radioSwitch(radiolocator:Locator){
    await this.clickByLocator(radiolocator)
  }
  async clickSave(){
    await this.clickByLocator(this.createButton)
  }
    //Complete Flow Method
    async newFolderForm(DocumentsData:{
      folderName: string
      radioitem: boolean
})
{
  await this.setFileName(DocumentsData.folderName)
}

}
