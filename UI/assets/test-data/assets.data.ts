export class AssetsData {
  static readonly selectors = {
    downloadIcon: '.ph-download-simple',
    assetTable: '.assets-table',
    assetGroup: '.asset-group',
    asssetWorkStatus: '.asset-work-status',
    location: '.location'
  }

  // Assets data
  static readonly Assets = {
    addAsset: {
      newCustomGroup: 'Custom Group',
      groupSports: 'Sports',
      assetTennis: 'Tennis',
      assetCarrom: 'carrom board',
      locationBasement: 'Basement/Basement/Basement',
      manufacturerName: 'CultFit',
      modelNo: 'T-8790',
      serialNo: '8790',
      purchaseDate: '27 Feb 2020',
      installationDate: '29 Jun 2025',
      warrantyDate: '29 Jun 2027'
    },
    groupEng: 'Engineering',
    groupOper: 'Operations',
    assetLaptop: 'laptop', //added asset to work-schedule to verify can't delete test case
    assetPrinter: 'printer',
    assetAccounts: 'accounts',
    assetFiles: 'files',
    locationApproval: 'Approvals/Approvals',
    locationBasement: 'Basement/Basement',
    workStatusActive: 'Active',
    workStatusInRepair: 'In-Repair',
    geoTagged: 'tagged',
    notGeoTagged: 'untagged'
  }
}
