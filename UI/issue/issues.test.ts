import test, { chromium, expect, Page } from '@playwright/test'
import { IssuesPageObject } from './issues-page'
import { ViewissueDetailsPageObject } from './viewdetails-page'
import { LOGIN_DATA, MODULES, PROJECTS, TOASTS } from '@constants'

let previousIssueCount: string
let newIssueCount: string

test.describe('New-Issue Page', () => {
  let page: Page
  let issuesPage: IssuesPageObject

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext()
    page = await context.newPage()
    issuesPage = new IssuesPageObject(page)
    await issuesPage.login(page, PROJECTS.SPRINGS, LOGIN_DATA.STAFF_NUMBER)
  })

  test('[ISSUE-001] Go to URL and verify the issue page', async () => {
    await issuesPage.clicknavbarItem(page, MODULES.ISSUES)
    previousIssueCount = await issuesPage.getHeaderCount()
  })

  test('[ISSUE-002] Click on Raise Issue', async () => {
    await issuesPage.clickRaiseIssueButton()
    await issuesPage.assertDialogTitle('Raise Issue')
    await issuesPage.selectAsset(issuesPage.addAssets.assetType)
    await issuesPage.enterSubjectAndDiscription(
      issuesPage.addAssets.subject,
      issuesPage.addAssets.description
    )
    await issuesPage.addAttachment('Aadhaar-Card.pdf')
    await issuesPage.assertDefaultAssignments(
      issuesPage.addAssets.supervisor,
      issuesPage.addAssets.assignto
    )
  })

  test('[ISSUE-003] validate created issue', async () => {
    await issuesPage.verifyRaisedIssueDialog()
    await page.waitForTimeout(1000) // Required time to load complete page
    await issuesPage.verifyCreatedIssueSubjectAndDiscription(
      issuesPage.placeholders.issueSubject,
      issuesPage.placeholders.issueDescription
    )
  })

  test('[ISSUE-004] Total number of issues in the project', async () => {
    const issueCountNumber = parseInt(previousIssueCount) + 1
    newIssueCount = await issuesPage.getHeaderCount()
    await issuesPage.verfiyIssueCount(newIssueCount, issueCountNumber)
  })

  test.describe('Search Issue Using Searchbar and Validation', () => {
    test('[ISSUE-005] Search by asset and check the count', async () => {
      await issuesPage.searchFilter(issuesPage.searchIssue.asset)
      await page.waitForTimeout(1000) // Required time for loading list
      await issuesPage.verifySearchCount(1, newIssueCount)
    })

    test('[ISSUE-006] Search by dummy name and check the count', async () => {
      await issuesPage.searchFilter(issuesPage.searchIssue.issueDummyName)
      await page.waitForTimeout(1000) // Required time for loading list
      await issuesPage.verifySearchCount(0, newIssueCount)
    })

    test('[ISSUE-007] Search by issue id and check the count', async () => {
      await issuesPage.searchFilter(issuesPage.searchIssue.issueId)
      await page.waitForTimeout(1000) // Required time for loading list
      await issuesPage.verifySearchCount(1, newIssueCount)
      await issuesPage.clickCloseIcon()
    })
  })

  test.describe('Search with Filters and Validation', () => {
    test('[ISSUE-008] Search with asset filter and check the count', async () => {
      await issuesPage.filterforassets(
        [issuesPage.issueFilter.Assetdropdown.asset],
        newIssueCount
      )
      await issuesPage.resetfilter()
    })

    test('[ISSUE-009] Search by assigne and check the count', async () => {
      await issuesPage.filterforassigne(
        [issuesPage.issueFilter.Assigndropdown.assigne],
        newIssueCount
      )
      await issuesPage.resetfilter()
    })

    test('[ISSUE-010] Apply checkbox filter', async () => {
      await issuesPage.filterforcheckbox(newIssueCount)
      await issuesPage.resetfilter()
    })

    test('[ISSUE-011] Applying Multiple filter', async () => {
      await issuesPage.applyingmultiplefilters(
        [issuesPage.issueFilter.Assetdropdown.asset],
        [issuesPage.issueFilter.Assigndropdown.assigne],
        newIssueCount
      )
      await issuesPage.resetfilter()
    })
  })

  test.describe('Quick Filters and Validation', () => {
    test('[ISSUE-012] Apply quick filter', async () => {
      await issuesPage.filterByOpenStatus(newIssueCount)
      await issuesPage.filterByClosedStatus(newIssueCount)
    })
  })

  test.describe('Calendar Filter', () => {
    test('[ISSUE-013] Quick Select Date filter', async () => {
      await issuesPage.openCalendarFilter()
      await issuesPage.selectDateUsingQuickSelect(
        issuesPage.Datepicker.fromDate,
        issuesPage.Datepicker.toDate,
        '148'
      )
      await issuesPage.openCalendarFilter()
      await issuesPage.selectDateUsingSepcificRange(
        issuesPage.Datepicker.fromDate,
        issuesPage.Datepicker.toDate
      )
      await issuesPage.openCalendarFilter()
      await issuesPage.selectDateUsingMonthYear(
        issuesPage.Datepicker.year,
        issuesPage.Datepicker.month
      )
    })
  })

  test.describe('Downloads and Validation', () => {
    test('[ISSUE-014] Verify Default Selection', async () => {
      await issuesPage.Opendownload()
      await issuesPage.verifyListAndDefaultSelection()
    })

    test('[ISSUE-015] Verify File type and download', async () => {
      const filename = await issuesPage.getFileName()
      await issuesPage.downloadIssueFile(filename)
    })
  })

  test.describe('View and Edit Details Of Created Issue', () => {
    let viewissuesPage: ViewissueDetailsPageObject

    test.beforeAll(async () => {
      await page.waitForTimeout(500) // Required for loading page
      await issuesPage.clickOnViewDetails()
      await page.waitForTimeout(500) // Required for loading page
      viewissuesPage = new ViewissueDetailsPageObject(page)
    })

    test('[ISSUE-016] Click on View Details and Edit issue Details ', async () => {
      await viewissuesPage.editIssueDetails(
        viewissuesPage.editIssue.editedAssignToRole
      )
      await viewissuesPage.assertToastMsg(TOASTS.TICKET_UPDATED)
    })

    test('[IISSUE-017] Click On Edit Issue and Click On Cancel', async () => {
      await viewissuesPage.clickOnEditIssue()
      await viewissuesPage.clickOnCancel()
    })

    test('[ISSUE-018] Click On Update Status and Click On Cancel', async () => {
      await viewissuesPage.clickOnUpdateStatus()
      await viewissuesPage.assertDialogTitle('Update Status')
      await viewissuesPage.clickOnCancel()
    })

    test('[ISSUE-019] Click On Update Status and update the status', async () => {
      await viewissuesPage.clickOnUpdateStatus()
      await viewissuesPage.assertDialogTitle('Update Status')
      await viewissuesPage.updateReasonAndCommentsInUpdateStatus(
        viewissuesPage.updateStatus.reason,
        viewissuesPage.updateStatus.comment
      )
      await viewissuesPage.assertToastMsg(TOASTS.STATUS_UPDATED)
    })

    test('[ISSUE-020] Click On Comment and Cancel', async () => {
      await viewissuesPage.clickOnCommentIcon()
      await viewissuesPage.assertDialogTitle('Comment')
      await viewissuesPage.clickOnCancel()
    })

    test('[ISSUE-021] Add a Comment and Save', async () => {
      await viewissuesPage.clickOnCommentIcon()
      await viewissuesPage.assertDialogTitle('Comment')
      await viewissuesPage.addComments(viewissuesPage.comments.comment)
      await viewissuesPage.clickOnCommentsButton()
      await viewissuesPage.assertToastMsg(TOASTS.COMMENT_UPDATED)
    })

    test('[ISSUE-022] Click On Close Issue and Cancel', async () => {
      await viewissuesPage.clickOnCloseIssue()
      await viewissuesPage.assertDialogTitle('Close Issue')
      await viewissuesPage.clickOnCancel()
    })

    test('[ISSUE-023] verfiry Updated and default Details for issue timeline', async () => {
      await viewissuesPage.assertVerifyDetailsInTimeline(
        viewissuesPage.updateStatus.comment,
        viewissuesPage.comments.comment
      )
      await viewissuesPage.assertSubjectAndDiscriptionInViewDetails(
        viewissuesPage.viewIssueDetaisData.issueSubject,
        viewissuesPage.viewIssueDetaisData.issueDescription
      )

      await viewissuesPage.assertVerifyIssueDetails(
        viewissuesPage.viewIssueDetaisData.issueWorkLog,
        viewissuesPage.viewIssueDetaisData.issueRaisedBy,
        viewissuesPage.viewIssueDetaisData.asset,
        viewissuesPage.viewIssueDetaisData.supervisor,

        viewissuesPage.viewIssueDetaisData.issueAssignedTo
      )
    })
  })
})
