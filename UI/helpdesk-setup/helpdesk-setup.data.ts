

export class HelpdesksetupData {
static readonly helpdeskSetup = {

    moduleName : 'Helpdesk Setup',
    testCategory : {
      name: 'Test Category',
      newCatName: 'Application Test',
      subCategory: 'Test',
      newSubCategoryName: 'Gaming',
      supervisorNameInTable: 'tester(Helpdesk Automation)'
    },
    testDepartment : {
      deptName: 'Automation'
    },
    testRole : {
      roleName: 'tester'
    },

    escalationTime : {
      input: '09'
    },
    escalateStaffTo : {
      staffName: 'Uday (Product)'
    },

    viewDetalisDataWithSubCat : {
      category: ' Test Category ',
      subcategory: ' 1 ',
      department: ' Automation ',
      role: ' tester ',
      assigntickets: ' Auto assign all tickets ',
      subcatadded: ' Test ',
      turnaroundtime: ' 9 hours ',
      escalateto: ' Uday (Administrator) '
    },

    viewDetalisDataWithoutSubCat : {
      category: ' Application Test ',
      subcategory: ' 0 ',
      assigntickets: ' Manually assign at all times '
    },
    searchfilter : {
        category: 'service',
        supervisor: 'shifts',
        catDummyName: 'demo'
      },
        quickFilter : {
          Categorydropdown: {
            searchcategory: 'Test Category'
          },

          quickFilterCatPlacefolder: {
            category1: 'Test Category',
            category2: 'Application Test'
          },
          Supervisordropdown: {
            searchsupervisor: 'tester(Automation)'
          },
          Servicestaffdropdown: {
            searchservicestaff: 'tester(Automation)'
          }
        },
        editDetails : {
          subCategory: 'Added New',
          escalateTo: '8'
        }

}
}