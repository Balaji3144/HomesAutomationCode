import {expect, test} from '@playwright/test'
import { DocumentsData } from './documents.data'
import { DocumentsPage } from '@ui/documents/documents.page'
import { DocumentsFileUploadPage } from './documents-fileupload.page'
import {
    ERROR_TOOLTIPS,
    INVALID_INPUTS,
    LIMITS,
    LOGIN_DATA,
    PROJECTS
} from '@constants'

test.describe('Documents',() => {
    let page
    let documentsPage: DocumentsPage
    let documentsFileUploadPage :DocumentsFileUploadPage
 
    test.beforeAll(async ({ browser }) => {
        const context = await browser.newContext()
        page = await context.newPage()

    // Initilize Page Object
    documentsPage = new DocumentsPage(page)
    documentsFileUploadPage = new DocumentsFileUploadPage(page)
    await documentsPage.login(page,PROJECTS.SPRINGS,LOGIN_DATA.STAFF_NUMBER)
    })
 
    test('[DOCUMENTS-001] Clicking on Documents in Side Navbar',async () => {
        await documentsPage.navigateToDocuments()

        const isPageTitleValid = await documentsPage.verifyPageTitle()
        await documentsPage.assertTrue(isPageTitleValid)

        const urlContainsGates = await documentsPage.verifyUrlContainsdocuments()
        await documentsPage.assertTrue(urlContainsGates)
    })

    test('[Documents-002] Adding new folder with Only me', async () => {
        const documentsPage = new DocumentsPage(page )
        await documentsPage.navigateToDocuments()
        await documentsPage.clickNewFolder()

        await documentsPage.newFolderForm({
            folderName: DocumentsData.Documents.folderNameInput,
            radioitem: true,
        })

        await documentsPage.Createbut()
    })

    test('[Document-003] Verify Duplicate Error Message', async () => {
        const documentsPage = new DocumentsPage(page )
        await documentsPage.navigateToDocuments()
        await documentsPage.clickNewFolder()

        await documentsPage.newFolderForm({
            folderName: DocumentsData.Documents.folderNameInput,
            radioitem: true,
        })
        await documentsPage.selectFolderType('Only me')
        const isDuplicateError =
        await documentsPage.verifyFieldValidation('Folder name already exists')
 
      expect(isDuplicateError).toBe(true)
      await documentsPage.Cancelbut()
    })

    test('[Document-004] Verify the Invalid Character Error Message', async () => {
        const documentsPage = new DocumentsPage(page)
        await documentsPage.navigateToDocuments()
        await documentsPage.clickNewFolder()

        await documentsPage.newFolderForm({
            folderName: DocumentsData.Documents.folderNameInput,

            radioitem: true,
        })
        // Clear using page method
        await documentsPage.clearFolderName()
        await documentsPage.selectFolderType('All Staff')
        const isMandatoryError =
    await documentsPage.verifyFieldValidation('This field is mandatory.')

  expect(isMandatoryError).toBe(true)
  await documentsPage.Cancelbut()
    })

    test('[Document-005] Verify the Mandatory Error Message', async () => {
        const documentsPage = new DocumentsPage(page )
        await documentsPage.navigateToDocuments()
        await documentsPage.clickNewFolder()

        await documentsPage.newFolderForm({
            folderName: DocumentsData.Documents.folderNameInvalidError,
            radioitem: true,
        })
 
        await documentsPage.selectFolderType('All Staff')
        const isMandatoryError =
    await documentsPage.verifyFieldValidation('This field is invalid.')

  expect(isMandatoryError).toBe(true)
  await documentsPage.Cancelbut()
    })


        test('[Document-006] View Details', async () => {

            await documentsPage.navigateToDocuments()
            const folderName = DocumentsData.Documents.folderNameInput
             // Click 3-dot
            await documentsPage.deleteFolderByName(folderName)
            //click View Details option
            await documentsPage.clickDetails()
            await documentsPage.waitForFolderDetailsDialog()
            //verify Folder details are displayed correctly
            const detailsName = await documentsPage.getFolderName()
            await documentsPage.assertTextEquals(detailsName, DocumentsData.Documents.folderNameInput)

            const detailsCreatedBy = await documentsPage.getCreatedBy()
            await documentsPage.assertTextContains(detailsCreatedBy,LOGIN_DATA.STAFF_NAME)

            const detailsCreatedOn = await documentsPage.getCreatedOn()
 
            const today = new Date().toLocaleDateString('en-GB')
            const day = today.split('/')[0]
            const year = today.split('/')[2]
            const month = new Date().toLocaleDateString('en-GB',{month:'long'})

            const expectedDateText = `${day} ${month} ${year}`
            await documentsPage.assertTextContains(
                detailsCreatedOn,
                expectedDateText
            )


            const detailsVisibility = await documentsPage.getVisibilityFromDetails()
            await documentsPage.assertTextEquals(detailsVisibility,'Only me')

            await documentsPage.closeDetailsDialog()

        })

        test('[Document-007] Download Folder', async () => {
            await documentsPage.navigateToDocuments()
            const folderName = DocumentsData.Documents.folderNameInput
             // Click 3-dot
            await documentsPage.deleteFolderByName(folderName)
            await documentsPage.clickdownload()
        })

        test('[Document-008] Edit Folder Name', async () => {
            await documentsPage.navigateToDocuments()
            const folderName = DocumentsData.Documents.folderNameInput
            // Click 3-dot
            await documentsPage.deleteFolderByName(folderName)
            await documentsPage.clickEdit()
            await documentsPage.waitForEditFolderDialog()
            await documentsPage.clearFolderName()
 
            await documentsPage.editFolderForm({
            folderEditNameInput: DocumentsData.Documents.folderEditNameInput,

            radioitem: true,
        })
        await documentsPage.clickUpdate()

        //verify Folder Created dialog
        const folderCreated = await documentsPage.verifyFolderCreatedDialog()
        await documentsPage.assertTrue(folderCreated)
 
        })

        // test('[Document-009] Delete Existing Folder', async () => {

        //     await documentsPage.navigateToDocuments()
        //     const folderName = DocumentsData.Documents.folderEditNameInput
             // Click 3-dot
            // await documentsPage.deleteFolderByName(folderName)
            //Click Delete option
 
            //  await documentsPage.deleteFolder()
            // await documentsPage.waitForContentLoad(2000)

            // const deletedToast = await documentsPage.verifyDeleteFolderToast(
            //     DocumentsData.Documents.folderEditNameInput
            // )
            // await documentsPage.validateToastMessage(' Folder Deleted ')
            // await documentsPage.closeToast()
    //   })

    test('[Document-009] Click Folder and upload file', async () => {

        await documentsPage.navigateToDocuments()
        const editFolder = DocumentsData.Documents.folderEditNameInput
        await documentsFileUploadPage.clickFolder(editFolder)
        await documentsFileUploadPage.clickAddNewbutton()
        await documentsFileUploadPage.waitForContentLoad(documentsPage.page)
        await documentsFileUploadPage.clickFileUploadButton()
        await documentsFileUploadPage.waitForUploadDailog()
        await documentsFileUploadPage.newFileForm({
            folderName: DocumentsData.Documents.fileName})
            await documentsFileUploadPage.addAttachment('Aadhaar-Card.pdf')
            await documentsFileUploadPage.clickUpload()
})

    test('[Document-010] Doenload File', async () => {
        await documentsPage.navigateToDocuments()
        const editFolder = DocumentsData.Documents.folderEditNameInput
        await documentsFileUploadPage.clickFolder(editFolder)
        const fileName = DocumentsData.Documents.fileName
        await documentsFileUploadPage.deleteFileByName(fileName)
        await documentsFileUploadPage.clickDownloadFile()
        await documentsFileUploadPage.waitForContentLoad(documentsPage.page)
    })

    // test('[Document-011] Rename File', async() => {
    //     await documentsPage.navigateToDocuments()
    //     const editFolder = 
    })

//    test('[Document-010] Delete File', async () => {
//     await documentsPage.navigateToDocuments()
//     const editFolder = DocumentsData.Documents.folderEditNameInput
//     await documentsFileUploadPage.clickFolder(editFolder)
//     const fileName = DocumentsData.Documents.fileName
//     await documentsFileUploadPage.deleteFileByName(fileName)
//     await documentsFileUploadPage.clickDeleteFile()
//     // await documentsFileUploadPage.verifyFileDeleteDialog()
//     // await documentsFileUploadPage.verifyFileDeleteDialogMessage()
//     await documentsFileUploadPage.confirmFileDelete()
//     await documentsFileUploadPage.waitForContentLoad(documentsPage.page)

//    })
// })
