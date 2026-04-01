import { expect, Locator, Page } from '@playwright/test'
import { CommonSelectorsInput, CommonSelectorsIcons } from '../selectors'
import { AssertionUtils } from '@utils/assertion-utils'
import { BUTTON_TEXT, MODULES } from '@constants'
import { MainPage } from '@utils/common-utils'

// Test data for view Details of raised Issue
class viewIssuesTestData extends MainPage {
  constructor(page: Page) {
    super(page)
    ;((this.addAssets = {
      assignto: ' Uday (You)  '
    }),
      (this.editIssue = {
        editedAssignTo: 'Administrator (Product)',
        editedAssignToRole: 'UU (Administrator,Product)'
      }),
      (this.updateStatus = {
        reason: 'Inspection Required',
        comment: 'Inspection work in progress'
      }),
      (this.comments = {
        comment: 'adding comment'
      }),
      (this.viewIssueDetaisData = {
        issueSubject: ' cleaning garden ',
        issueDescription: 'cleaning garden for cleanliness',
        issueRaisedBy: 'Uday (Administrator, Product)',
        asset: 'pc',
        supervisor: 'Administrator, Product',
        issueAssignedTo: 'UU (Administrator, Product)',
        issueStatus: ' Open ',
        issueWorkLog: '-'
      }))
  }
  addAssets: {
    readonly assignto: string
  }
  editIssue: {
    readonly editedAssignTo: string
    readonly editedAssignToRole: string
  }
  updateStatus: {
    readonly reason: string
    readonly comment: string
  }
  comments: {
    readonly comment: string
  }

  viewIssueDetaisData: {
    readonly issueSubject: string
    readonly issueDescription: string
    readonly issueRaisedBy: string
    readonly asset: string
    readonly supervisor: string
    readonly issueAssignedTo: string
    readonly issueStatus: string
    readonly issueWorkLog: string
  }
}

export class ViewissueDetailsPageObject extends viewIssuesTestData {
  readonly SaveButton: Locator
  readonly CancelButton: Locator
  //update status
  readonly updateStatusButton: Locator
  readonly chatComment: Locator
  readonly updateStatausBtnInPopup: Locator
  //comment button
  readonly commentIcon: Locator
  readonly commentsBtnInPopup: Locator
  readonly closeButton: Locator
  readonly viewDetailsHeader: Locator
  readonly viewDetailsDescription: Locator
  readonly issueOpenStatus: Locator

  constructor(page: Page) {
    super(page)
    this.page = page
    //view details
    this.issueOpenStatus = page.locator('issue-status open')
    this.viewDetailsHeader = page.locator('.issue-header .header-leading')
    this.viewDetailsDescription = page.locator('.description')
    this.commentIcon = page.locator('.ph-chat')
    this.chatComment = page.getByPlaceholder('Leave a comment here...')
    this.SaveButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.SAVE
    })
    this.CancelButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.CANCEL
    })
    this.updateStatusButton = page.locator(this.button, {
      hasText: BUTTON_TEXT.UPDATE_STATUS
    })
    ;((this.updateStatausBtnInPopup = page.locator(
      '.btns-flex .button-content',
      { hasText: BUTTON_TEXT.UPDATE_STATUS }
    )),
      (this.commentsBtnInPopup = page.locator('.btns-flex .button-content', {
        hasText: BUTTON_TEXT.COMMENT
      })),
      (this.closeButton = page.locator(this.button, {
        hasText: BUTTON_TEXT.CLOSEISSUE
      })))
  }

  assertDialogTitle = async (expectedText: string) => {
    await this.assertElementHasText(
      this.page.locator(this.dialogTitle),
      expectedText
    )
  }

  clickOnEditIssue = async () => {
    await this.page.locator('.button-base').nth(0).click()
  }

  editIssueDetails = async (assignToPerson: string) => {
    await this.clickBySelector(this.page, '.button-base', { index: 0 })
    await this.assertDialogTitle('Edit Issue')
    await this.singleSelect(this.page, 'Assign to', assignToPerson)
    await this.clickByLocator(this.SaveButton)
  }

  assertToastMsg = async (expectedText: string) => {
    await this.assertElementHasText(
      this.page.locator('.toast-content'),
      expectedText
    )
  }

  clickOnCancel = async () => {
    await this.clickByLocator(this.CancelButton)
  }

  clickOnUpdateStatus = async () => {
    await this.clickByLocator(this.updateStatusButton)
  }

  addComments = async (comment: string) => {
    await this.chatComment.fill(comment)
  }

  updateReasonAndCommentsInUpdateStatus = async (
    reason: string,
    comment: string
  ) => {
    await this.singleSelect(this.page, 'Reason', reason)
    await this.addComments(comment)
    await this.clickByLocator(this.updateStatausBtnInPopup)
  }

  clickOnCommentIcon = async () => {
    await this.clickByLocator(this.commentIcon)
  }

  clickOnCommentsButton = async () => {
    await this.clickByLocator(this.commentsBtnInPopup)
  }

  clickOnCloseIssue = async () => {
    await this.clickByLocator(this.closeButton)
  }

  assertVerifyDetailsInTimeline = async (
    commentInUpdateStatus: string,
    issueComment: string
  ) => {
    const listTimeline = await this.page.$$eval('.message', (elements) =>
      elements.map((el) => el.textContent)
    )
    await this.assertArrayContains(listTimeline, commentInUpdateStatus)
    await this.assertArrayContains(listTimeline, issueComment)
  }

  assertSubjectAndDiscriptionInViewDetails = async (
    subject: string,
    description: string
  ) => {
    await this.assertElementHasText(this.viewDetailsHeader, subject)
    await this.assertElementHasText(this.viewDetailsDescription, description)
  }

  assertVerifyIssueDetails = async (
    issueWorkLog: string,
    issueRaisedBy: string,
    asset: string,
    supervisor: string,
    editedAssignToRole: string
  ) => {
    await this.isElementVisible(this.page, this.issueOpenStatus)
    const list = await this.page.$$eval('.label-text', (elements) =>
      elements.map((el) => el.textContent)
    )
    await this.assertArrayContains(list, issueWorkLog)
    await this.assertArrayContains(list, issueRaisedBy)
    await this.assertArrayContains(list, asset)
    await this.assertArrayContains(list, supervisor)
    await this.assertArrayContains(list, editedAssignToRole)
  }
}
