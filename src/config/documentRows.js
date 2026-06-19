// Shared document content — consumed by both PDF and DOCX renderers.
// b() = bold run, t() = normal run. paragraphs is an array of Run[].
// page (1|2|3) tells the PDF renderer which <Page> a row belongs to.

const b = text => ({ text: String(text), bold: true })
const t = text => ({ text: String(text) })

export function buildRows(v) {
  const name = `${v.applicantTitle} ${v.applicantName}`

  return [
    { type: 'header' },

    // ── PAGE 1 ────────────────────────────────────────────────────────────
    {
      type: 'row', page: 1, sr: '2',
      comment: 'Comments on Banking\nRelationship with our\nbank/ Other Bank:',
      paragraphs: [
        [b('With Our Bank: '), t('Applicant '), b(name),
          t(` maintaining Salary/Saving account with our ${v.branchName} vide account number `),
          b(v.accountNumber),
          t(` since ${v.accountOpeningDate}. The present balance in the account is Rs `),
          b(`${v.presentBalance} /-`),
          t(` The statement of the account from ${v.statementFrom} to ${v.statementTo} is kept on record.`)],
        [t('The conduct of the account/s is/are satisfactory with no adverse remarks.')],
      ],
    },
    {
      type: 'row', page: 1, sr: '4',
      comment: 'Comments on Brief\nBackground of Applicant/\nCo-Applicant(s)/\nGuarantors:',
      paragraphs: [
        [t('Applicant: '), b(name), t(' aged about '), b(`${v.age} years`),
          t(` old. He is currently working at ${v.employerAddress}.`)],
        [t(`The Applicant is/are presently residing at ${v.residentialAddress}, ${v.pincode} with family members. For address applicant has provided Aadhar Card details bearing number `),
          b(v.aadharNumber),
          t(". and Electricity bill in applicant's name having consumer NO. "),
          b(v.electricityConsumerNo),
          t('. During residential visit, Electricity bill is also verified.')],
      ],
    },
    {
      type: 'row', page: 1, sr: '5',
      comment: 'Comments on Brief\nBackground (Request/\nPurpose of Facility)',
      paragraphs: [
        [t('Applicant: '), b(name),
          t(' has requested us for PM Suryaghar Yojana Loan of '), b(`Rs.${v.loanAmount}/-`),
          t(' For his installation of '),
          b(`Grid connected Roof Top Solar for residential purpose only up to capacity ${v.solarCapacity} kw purpose`),
          t(' Under '), b('Baroda PM Suryaghar Yojana Loan Scheme.')],
      ],
    },
    {
      type: 'row', page: 1, sr: '6',
      comment: 'Comments on Bureau\nScore/ Validations\n(CIBIL/Equifax):',
      paragraphs: [
        [t('The CIBIL score of the applicant '), b(`${name} is ${v.cibilScore}.`),
          t(' There are a total of '), b(`${v.totalCibilAccounts} accounts`),
          t(' shown in CIBIL which was generated on '), b(v.cibilGeneratedDate),
          t(' having control number '), b(`${v.cibilControlNumber}.`),
          t(' There are a total of '), b(`${v.zeroBalanceAccounts} zero balance accounts`),
          t(' and there is no overdue shown in the CIBIL. The seven active obligations running in the CIBIL consist of five loan against bank deposit having account numbers '),
          b(`${v.labdAccount1}, ${v.labdAccount2}, ${v.labdAccount3}, ${v.labdAccount4} and ${v.labdAccount5}.`),
          t(' Apart of that there are two consumer loans running and a housing loan with sanction amount Rs '),
          b(`${v.housingLoanSanctionAmount}/-`),
          t(' and current balance is Rs '), b(`${v.housingLoanCurrentBalance}/-`),
          t(' having EMI Rs '), b(`${v.housingLoanEMI}/-`)],
      ],
    },
    {
      type: 'row', page: 1, sr: '13',
      comment: 'Comments on CPV:',
      paragraphs: [
        [b('Residence Verification'), t(` is done by ${v.cpvOfficerName}, ${v.branchName} dated ${v.cpvVerificationDate}.`)],
        [t('All detail found positive. No adverse remarks observed.')],
      ],
    },
    {
      type: 'row', page: 1, sr: '14',
      comment: 'Comments on\nDisbursement Mode:',
      paragraphs: [
        [t('Disbursement of PM Suryaghar Yojana loan '), b(`Rs.${v.loanAmount}/-`),
          t(' is to be made in favour of '), b('DISCOM approved vendor'),
          t(' directly by crediting on the request of borrower/s. The first disbursement of 70% will be made directly to the vendor after taking due consideration of margin or receipts paid to vendor and if margin has been paid directly to the vendor then receipts should be kept on record.')],
      ],
    },

    // ── PAGE 2 ────────────────────────────────────────────────────────────
    {
      type: 'row', page: 2, sr: 'a',
      comment: 'Comments on Eligibility:',
      paragraphs: [
        [t('The eligibility of the applicant is derived based on the Other Retail banking circular – BCC:BR:116:115 dated 19.02.2024')],
        [t('Looking to the LTV and FOIR norms, the applicant/s is/are eligible for '),
          b(`Rs.${v.loanAmount}/-`), t(' as per his/her/their request.')],
      ],
    },
    {
      type: 'row', page: 2, sr: '16',
      comment: 'Comments on Employment\nDetails:',
      paragraphs: [[t('NA')]],
    },
    {
      type: 'row', page: 2, sr: '18.',
      comment: 'Comments on Existing\nCharge/Lien on Security:',
      paragraphs: [[t('NA')]],
    },
    {
      type: 'row', page: 2, sr: '19',
      comment: 'Comments on Existing\nFacilities with Other Bank:',
      paragraphs: [[b('NIL')]],
    },
    {
      type: 'row', page: 2, sr: '20',
      comment: 'Comments on Existing\nFacilities with Our Bank:',
      paragraphs: [
        [t('There are seven active obligations running in the CIBIL consist of five loan against bank deposit having account numbers '),
          b(`${v.labdAccount1}, ${v.labdAccount2}, ${v.labdAccount3}, ${v.labdAccount4} and ${v.labdAccount5}.`),
          t(' Apart of that there are two consumer loans running and a housing loan with sanction amount Rs '),
          b(`${v.housingLoanSanctionAmount}/-`),
          t(' and current balance is Rs '), b(`${v.housingLoanCurrentBalance}/-`),
          t(' having EMI Rs '), b(`${v.housingLoanEMI}/-`)],
      ],
    },
    {
      type: 'row', page: 2, sr: '21',
      comment: 'Comments on FOIR:',
      paragraphs: [[t(' ')]],
    },
    {
      type: 'row', page: 2, sr: '25',
      comment: 'Comments on Justification\nfor Deviation(s)/\nConcessions:',
      paragraphs: [[t('Nil')]],
    },
    {
      type: 'row', page: 2, sr: '26',
      comment: 'Comments on Justification\nfor Sanction:',
      paragraphs: [
        [t('1. Applicant: '), b(`${name} aged about ${v.age} years`),
          t(' old. He is currently working at '), b(`${v.employerAddress}.`)],
        [t('2. '), b(`The Applicant is/are presently residing at ${v.residentialAddress}, ${v.pincode}`),
          t(' For address applicant provide '), b(`Aadhar Card No.${v.aadharNumber}`),
          t(" and Electricity bill of applicant's name having consumer NO. "), b(`${v.electricityConsumerNo}.`)],
        [t('3. CIBIL score of the applicants is '), b(`${v.cibilScore}.`), t(' Not found any adverse Remarks.')],
        [t("4. Applicant/s has/have satisfied all the terms and conditions as per Bank's Guidelines.")],
        [t('5. Quotation given by '), b(v.vendorName), t(' dated '), b(v.quotationDate),
          t(' for '), b(`${v.solarCapacity}KW`), t(' with Quotation Amount Rs.'),
          b(`${v.quotationAmount} Lacks`), t(' which was DISCOM approved vendor.')],
        [t('6. MSEDC given sanction letter for '), b(`${v.solarCapacity} KW`),
          t(' rooftop renewable energy generating system for consumer no '), b(v.electricityConsumerNo),
          t(' under Net metering arrangement system as per sanction No. '), b(v.discomSanctionNumber),
          t(' dated '), b(v.discomSanctionDate)],
      ],
    },
    {
      type: 'row', page: 2, sr: '',
      comment: 'Comments on KYC\nVerification:',
      paragraphs: [
        [b('KYC Verification: '), t('The applicant '),
          b(`${name} is an active customer of Bank Of Baroda ${v.branchName}`),
          t(' having multiple facilities running. '),
          b(`The applicant has submitted Aadhar Card bearing number ${v.aadharNumber} and PAN Card bearing number ${v.panCardNumber}. The KYC documents have been verified by ${v.kycVerifiedBy} Officer ${v.branchName}.`)],
      ],
    },
    {
      type: 'row', page: 2, sr: '29',
      comment: 'Comments on Lead\nGeneration:',
      paragraphs: [
        [t('This lead is generated by Jansamarth Portal ref '), b(v.discomSanctionNumber),
          t(' dated '), b(v.discomSanctionDate)],
      ],
    },
    {
      type: 'row', page: 2, sr: '30',
      comment: 'Comments on Legal:',
      paragraphs: [[t('NA')]],
    },

    // ── PAGE 3 ────────────────────────────────────────────────────────────
    {
      type: 'row', page: 3, sr: '34',
      comment: 'Comments on Agreement:',
      paragraphs: [[t('NA')]],
    },
    {
      type: 'row', page: 3, sr: '36',
      comment: 'Comments on Pre\nSanction Report',
      paragraphs: [
        [t('The pre-sanction has been conducted by '), b(`${v.cpvOfficerName}, ${v.branchName}`),
          t(" by visiting the residential place of the applicant where solar panel will be installed by the vendor. During Pre-sanction visit, the concerned officer hasn't found any negative observation.")],
      ],
    },
    {
      type: 'row', page: 3, sr: '37',
      comment: 'Comments on Primary\nSecurity (movable):',
      paragraphs: [
        [t('The primary security is the hypothecated '), b('under Baroda PM Suryaghar Yojana Loan Scheme'),
          t(' of solar panel installed on the roof top of the residential address of the applicant.')],
      ],
    },
    {
      type: 'row', page: 3, sr: '41',
      comment: 'Comments of\nRecommending Authority :',
      paragraphs: [[t('The proposed Loan is recommended for sanction on the aforesaid terms and conditions.')]],
    },
    {
      type: 'row', page: 3, sr: '42',
      comment: 'Comments On Valuation:',
      paragraphs: [[t('NA')]],
    },
    {
      type: 'wideRow', page: 3,
      label: 'Justification/ Appraisal',
      paragraphs: [
        [t('Taking into consideration the need of the applicant/s, his/her/their repayment capacity and on perusal of various documents submitted by him/her/them, we have recommended sanction PM Suryaghar Yojana Loan of '),
          b(`Rs.${v.loanAmount}/-`), t(' to the applicant '),
          b(`${name} under Baroda PM Suryaghar Yojana Loan Scheme.`)],
      ],
    },
    {
      type: 'wideRow', page: 3,
      label: 'Installments commence\nfrom',
      paragraphs: [
        [t('Repayment to start on '), b(`${v.repaymentStartDate}.`)],
      ],
    },
    {
      type: 'wideRow', page: 3,
      label: 'Comments of Sanctioning\nAuthority',
      paragraphs: [
        [t('As per our Banks guidelines and applicant/s requirement, We have considered sanction of PM Suryaghar Yojana Loan '),
          b(`Rs.${v.loanAmount}/-`), t(' for the Period of '), b(`${v.loanTenure} months`),
          t(' to the applicant '), b(name), t(' for his personal needs/Domestic purpose under '),
          b('Baroda PM Suryaghar Yojana Loan Scheme'),
          t(' as per terms & conditions mentioned in sanction letter & Appraisal note. Sanctioned as proposed.')],
      ],
    },
  ]
}
