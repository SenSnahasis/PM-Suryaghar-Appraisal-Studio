export const INITIAL_VALUES = {
  // Header
  recommenderName: '',

  // Applicant
  applicantTitle: 'Mr',
  applicantName: '',
  age: '',
  residentialAddress: '',
  pincode: '',

  // Identity
  aadharNumber: '',
  panCardNumber: '',
  electricityConsumerNo: '',

  // Employment
  employerAddress: '',

  // Bank Account
  accountNumber: '',
  accountOpeningDate: '',
  presentBalance: '',
  statementFrom: '',
  statementTo: '',

  // Loan
  loanAmount: '',
  solarCapacity: '',
  loanTenure: '120',
  repaymentStartDate: '',

  // CIBIL
  cibilScore: '',
  cibilGeneratedDate: '',
  cibilControlNumber: '',
  totalCibilAccounts: '',
  zeroBalanceAccounts: '',
  labdAccount1: '',
  labdAccount2: '',
  labdAccount3: '',
  labdAccount4: '',
  labdAccount5: '',
  housingLoanSanctionAmount: '',
  housingLoanCurrentBalance: '',
  housingLoanEMI: '',

  // Vendor
  vendorName: '',
  quotationDate: '',
  quotationAmount: '',
  discomSanctionNumber: '',
  discomSanctionDate: '',

  // Officers
  branchName: '',
  cpvOfficerName: '',
  cpvVerificationDate: '',
  kycVerifiedBy: '',
}

export const FORM_SECTIONS = [
  {
    title: 'Recommending Authority',
    fields: [
      { id: 'recommenderName', label: 'Recommending Authority Name', type: 'text', placeholder: 'e.g. Mr. Jitendra Mahadev Deshmane', full: true },
    ],
  },
  {
    title: 'Applicant Details',
    fields: [
      { id: 'applicantTitle', label: 'Title', type: 'select', options: ['Mr', 'Mrs', 'Ms', 'Dr'] },
      { id: 'applicantName', label: 'Full Name', type: 'text', placeholder: 'e.g. Irfan Ibrahim Shaikh' },
      { id: 'age', label: 'Age (years)', type: 'number', placeholder: '51' },
      { id: 'residentialAddress', label: 'Residential Address', type: 'textarea', placeholder: 'Full address', full: true },
      { id: 'pincode', label: 'Pincode', type: 'text', placeholder: '415002' },
    ],
  },
  {
    title: 'Identity Documents',
    fields: [
      { id: 'aadharNumber', label: 'Aadhar Card Number', type: 'text', placeholder: '4470 6955 3097' },
      { id: 'panCardNumber', label: 'PAN Card Number', type: 'text', placeholder: 'CDRPS1309E' },
      { id: 'electricityConsumerNo', label: 'Electricity Consumer No.', type: 'text', placeholder: '190564049399' },
    ],
  },
  {
    title: 'Employment',
    fields: [
      { id: 'employerAddress', label: 'Employer Name & Address', type: 'textarea', placeholder: 'Company name and full address', full: true },
    ],
  },
  {
    title: 'Bank Account Details',
    fields: [
      { id: 'accountNumber', label: 'Account Number', type: 'text', placeholder: '04420100031005' },
      { id: 'accountOpeningDate', label: 'Account Opening Date', type: 'text', placeholder: '21/09/2024' },
      { id: 'presentBalance', label: 'Present Balance (Rs)', type: 'text', placeholder: '21,559.14' },
      { id: 'statementFrom', label: 'Statement Period From', type: 'text', placeholder: '01.12.2025' },
      { id: 'statementTo', label: 'Statement Period To', type: 'text', placeholder: '01.05.2026' },
    ],
  },
  {
    title: 'Loan Details',
    fields: [
      { id: 'loanAmount', label: 'Loan Amount (Rs)', type: 'text', placeholder: '1,90,000' },
      { id: 'solarCapacity', label: 'Solar Capacity (kW)', type: 'text', placeholder: '3.00' },
      { id: 'loanTenure', label: 'Loan Tenure (months)', type: 'number', placeholder: '120' },
      { id: 'repaymentStartDate', label: 'Repayment Start Date', type: 'text', placeholder: '10th of Feb 2022' },
    ],
  },
  {
    title: 'CIBIL Details',
    fields: [
      { id: 'cibilScore', label: 'CIBIL Score', type: 'number', placeholder: '802' },
      { id: 'cibilGeneratedDate', label: 'CIBIL Generated Date', type: 'text', placeholder: '12/05/2026' },
      { id: 'cibilControlNumber', label: 'CIBIL Control Number', type: 'text', placeholder: '10978331835' },
      { id: 'totalCibilAccounts', label: 'Total Accounts in CIBIL', type: 'number', placeholder: '17' },
      { id: 'zeroBalanceAccounts', label: 'Zero Balance Accounts', type: 'number', placeholder: '10' },
      { id: 'labdAccount1', label: 'LABD Account 1', type: 'text', placeholder: '04420400000567' },
      { id: 'labdAccount2', label: 'LABD Account 2', type: 'text', placeholder: '04420400000568' },
      { id: 'labdAccount3', label: 'LABD Account 3', type: 'text', placeholder: '04420400000569' },
      { id: 'labdAccount4', label: 'LABD Account 4', type: 'text', placeholder: '04420400000570' },
      { id: 'labdAccount5', label: 'LABD Account 5', type: 'text', placeholder: '04420400000571' },
      { id: 'housingLoanSanctionAmount', label: 'Housing Loan Sanction Amount (Rs)', type: 'text', placeholder: '1076508' },
      { id: 'housingLoanCurrentBalance', label: 'Housing Loan Current Balance (Rs)', type: 'text', placeholder: '278643' },
      { id: 'housingLoanEMI', label: 'Housing Loan EMI (Rs)', type: 'text', placeholder: '11717' },
    ],
  },
  {
    title: 'Vendor & Solar Sanction',
    fields: [
      { id: 'vendorName', label: 'Vendor Name', type: 'text', placeholder: 'Ecoprime Solat' },
      { id: 'quotationDate', label: 'Quotation Date', type: 'text', placeholder: '14.03.2026' },
      { id: 'quotationAmount', label: 'Quotation Amount (Lakhs)', type: 'text', placeholder: '2.20' },
      { id: 'discomSanctionNumber', label: 'DISCOM / Jansamarth Ref No.', type: 'text', placeholder: 'ANS-SOLAR-12723527-3461482' },
      { id: 'discomSanctionDate', label: 'DISCOM Sanction Date', type: 'text', placeholder: '14.04.2026' },
    ],
  },
  {
    title: 'Officers & Branch',
    fields: [
      { id: 'branchName', label: 'Branch Name', type: 'text', placeholder: 'Satara main Branch' },
      { id: 'cpvOfficerName', label: 'CPV / Pre-Sanction Officer', type: 'text', placeholder: 'Mr. Sangram Komale, Officer' },
      { id: 'cpvVerificationDate', label: 'CPV Verification Date', type: 'text', placeholder: '14/05/2026' },
      { id: 'kycVerifiedBy', label: 'KYC Verified By', type: 'text', placeholder: 'Mr. SUBHASIS SEN' },
    ],
  },
]