import { Page, Locator, BrowserContext, selectors, Selectors, expect } from '@playwright/test'
import { MainPage } from '@utils/common-utils'
import { BUTTON_TEXT, DIALOG_MESSAGES,MODULES } from '@constants'
import { DocumentsData } from './documents.data'

export class DocumentsFileUploadPage extends MainPage {
// Header and Navigation Locator
  readonly editFileNameInput: Locator
  readonly folderInsideEmptyScreen: Locator
  readonly insideHeader: Locator
  readonly insideSearchInputBox: Locator
  readonly insideTopAddNewButton: Locator
  readonly insideMiddleAddNewButton: Locator
  //Addnew button dialog Locator
  readonly fileUploadDialog: Locator
  readonly fileUpload: Locator
  readonly linkUpload: Locator
  //UploadDailog Locator
  readonly uploadDialog: Locator
  readonly uploadFileDialogHeader: Locator
  readonly foldername: Locator
  readonly uploadfileNameInput: Locator
  readonly uploadDocument: Locator
  readonly confirmUploadButton: Locator
  readonly fileUploadDeleteIcon: Locator

//Mainpage Card Locator
readonly fileCard: Locator
readonly fileIcon: Locator
readonly fileName: Locator
readonly fileSize: Locator
readonly fileMenuDot: Locator
readonly fileMenuOption: Locator
readonly fileOptions: Locator

//Mainpage filmenu Options Locator
readonly fileViewDetailsButton: Locator
readonly fileDownloadButton: Locator
readonly fileRenameButton: Locator
readonly fileDeleteButton: Locator

//Delete Dialog Locators
readonly fileDeleteDailogHeader : Locator
readonly fileDeleteDialogCloseButton: Locator
readonly fileDeleteDialogFileName: Locator
readonly fileDeleteDialogMessage: Locator
readonly fileDeleteDialogDeleteButton: Locator
readonly fileDeleteDialogCancelButton: Locator


  constructor(page:Page){
    super(page)
    this.page = page

// Inside folde Locator
    this.folderInsideEmptyScreen = page.locator(this.emptyScreen)
    this.insideTopAddNewButton = page.locator(this.button,{hasText: ' Add New '}).nth(0)
    this.insideMiddleAddNewButton = page.locator(this.button,{hasText: ' Add New '}).nth(1)
    this.fileUpload = page.locator(DocumentsData.selectors.fileUploadButton, {hasText: 'File Upload'})
    this.linkUpload = page.locator(DocumentsData.selectors.fileUploadButton,{hasText: 'Link Upload '})
    this.uploadFileDialogHeader = page.locator(this.dialogTitle,{hasText:' File Upload '})
    this.foldername = page.locator(DocumentsData.selectors.folderName)
    this.uploadfileNameInput = this.getLocatorByLabel(page,'File Name *',this.inputField)
    this.uploadDocument = page.locator(this.fileDrop)
    this.confirmUploadButton = page.locator(this.button,{hasText: ' Upload file '})
    this.fileUploadDeleteIcon = page.locator(this.deleteIcon)
  
// Mainpage Card Locator
this.fileCard = page.locator(DocumentsData.selectors.fileCard)
this.fileMenuDot = page.locator(DocumentsData.selectors.fileMenuDot)
this.fileMenuOption = page.locator(DocumentsData.selectors.fileMenuOption)
this.fileOptions = page.locator(DocumentsData.selectors.fileOptions)

// Mainpage File Dailog locator
this.fileMenuDot = page.locator(DocumentsData.selectors.fileMenuDot)
this.fileMenuOption = page.locator(DocumentsData.selectors.fileMenuOption)
this.fileViewDetailsButton = page.locator(DocumentsData.selectors.fileOptions,{hasText: ' View Details '})
this.fileDownloadButton = page.locator(DocumentsData.selectors.fileOptions,{hasText: ' Download '})
this.fileRenameButton = page.locator(DocumentsData.selectors.fileOptions,{hasText: ' Rename '})
this.fileDeleteButton = page.locator(DocumentsData.selectors.fileOptions,{hasText: ' Delete '})

// Delete Dialog Locator
this.fileDeleteDialogCloseButton = page.locator(this.dialogHeader).locator(this.closeIcon)
this.fileDeleteDialogFileName  = page.locator(this.dialogAlert +' '+this.dialogTitle,{hasText:'Delete'})
this.fileDeleteDialogMessage = page.locator(this.dialogAlert +' '+this.dialogAlert)
this.fileDeleteDialogDeleteButton = page.locator(this.dialogAlert + ' '+this.button,{hasText:BUTTON_TEXT.DELETE})
this.fileDeleteDialogCancelButton = page.locator(this.dialogAlert + ' '+this.button,{hasText:BUTTON_TEXT.CANCEL})

//Download button Locator
this.fileDownloadButton = page.locator(DocumentsData.selectors.fileOptions,{hasText: ' Download '})
}

//File Delete Functionality
async deleteFileByName(fileName: string){
  const fileCard = this.page.locator(DocumentsData.selectors.fileCard).filter({hasText: fileName})
  await expect(fileCard).toBeVisible()

  //Click 3-dot for File
  await fileCard.locator(DocumentsData.selectors.fileMenuDot).click()
}
async clickDeleteFile() {
  await this.clickByLocator(this.fileDeleteButton)
}
async verifyFileDeleteDialog(): Promise<boolean> {
  const title = await this.fileDeleteDialogFileName.textContent()
  return title === 'Delete File'
}
async verifyFileDeleteDialogMessage(): Promise<boolean> {
  const message = await this.fileDeleteDialogMessage.textContent()
  return message === "You can't undo this action"
}
async confirmFileDelete () {
  await this.fileDeleteDialogDeleteButton.click()
}
async deleteFile() {
  await this.clickDeleteFile()
  await this.verifyFileDeleteDialog()
  await this.verifyFileDeleteDialogMessage()
  await this.confirmFileDelete()
  await this.waitForContentLoad(this.page)
}

//FileDownload Functionality
async clickDownloadFile() {
  await this.clickByLocator(this.fileDownloadButton)
}


// CLick Folder
async clickFolder (folderEditNameInput:string){
 
  const folderCard = this.page
    .locator(DocumentsData.selectors.folderCard)
    .filter({ hasText: folderEditNameInput })
    .first()
    await this.waitForContentLoad(this.page)

  await expect(folderCard).toBeVisible()
 
  await folderCard.click()
  await this.page.waitForTimeout(5000)
 }
async clickAddNewbutton () {
  await this.clickByLocator(this.insideMiddleAddNewButton)
  await this.waitForContentLoad(this.page)
}
async clickFileUploadButton () {
  await this.clickByLocator(this.fileUpload)
  await this.waitForContentLoad(this.page)
}


// Dialog Verification

async verifyFileUploadDailog (): Promise <boolean> {
  const dialogHeader = await this.uploadFileDialogHeader.textContent()
  return dialogHeader === ' File Upload '
}

async verifyPageTitle() {
  return (await this.insideHeader.textContent()).trim() === `Staff Files / ${this.editFileNameInput}`
}
async verifyUrlContainsdocuments() {
  return this.page.url().includes('/general/documents/view-folder-files/')
}
async waitForUploadDailog () {
  await this.uploadFileDialogHeader.waitFor({state : 'visible'})
}
async setuploadFileInput(fileName: string){
  await this.uploadfileNameInput.fill(fileName)
}
addAttachment = async (fileName: string) => {
  await this.uploadFile(this.page,fileName,this.fileDrop)
}
async clickUpload() {
  await this.page.locator(this.button, {hasText: ' Upload file '}).click()
}
async newFileForm(DocumentsData: {
  folderName: string
}
)

{
  await this.setuploadFileInput(DocumentsData.folderName)
}
}