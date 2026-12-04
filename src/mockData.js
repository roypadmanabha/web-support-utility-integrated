export const CUSTOMER_DATABASE = [
  {
    first: "Padmanabha",
    last: "Roy",
    email: "padmanabharoy@gmail.com",
    steamId: "12345678",
    uid: "thisistheuid",
    researcherId: "87654321",
    internalId: "87654321",
    serialNumber: "1234567890",
    custId: "CUST-0001",
    virtCustId: "VCUST-001",
    citeDb: "CiteDB_0001",
    state: "EN2025",
    endnoteVersion: "EndNote 2025 (EN2025)",
    registrationStatus: "Registered / Active",
    libVer: "5.0.0",
    fileStorage: "5120 MB",
    lastUsn: "1001",
    fullSyncBefore: "2026-07-28 15:58:50.0",
    recovSyncBefore: "2009-04-26 00:00:00.0",
    organization: "Company ABC",
    expirationDate: "2028-12-31",
    phoneNumber: "+1 555-010-0000",
    regTime: "2026-10-04 11:20:15",
    productKey: "5BCDE-FGHIJ-KLMNO-PQRST-6VWXY",
    productSummary: "This is a Multi User Download of EndNote 2025 for Both Mac & Windows.",
    regDeadline: "May 31, 2028",
    latestExpDate: "June 1, 2031",
    webSeats: 5000,
    winDownload: "https://download.endnote.com/downloads/2025/EN2025Inst.exe",
    macDownload: "https://download.endnote.com/downloads/2025/EndNote2025Installer.dmg"
  }
];

export const AUTH_TOKENS_LIST = [
  {
    authToken: "demo-auth-token-001",
    uid: "thisistheuid",
    clientName: "Neon EndNote 1.0",
    dateCreated: "2026-10-02 07:06:27.0",
    userEmail: "padmanabharoy@gmail.com"
  },
  {
    authToken: "demo-auth-token-002",
    uid: "thisistheuid",
    clientName: "EndNote Web",
    dateCreated: "2026-10-02 07:06:04.0",
    userEmail: "padmanabharoy@gmail.com"
  },
  {
    authToken: "demo-auth-token-003",
    uid: "thisistheuid",
    clientName: "EndNote Web",
    dateCreated: "2026-10-02 07:06:04.0",
    userEmail: "padmanabharoy@gmail.com"
  },
  {
    authToken: "demo-auth-token-004",
    uid: "thisistheuid",
    clientName: "EndNote Web",
    dateCreated: "2026-10-02 07:06:04.0",
    userEmail: "padmanabharoy@gmail.com"
  },
  {
    authToken: "demo-auth-token-005",
    uid: "thisistheuid",
    clientName: "EndNote Desktop",
    dateCreated: "2026-10-02 07:06:04.0",
    userEmail: "padmanabharoy@gmail.com"
  }
];

export const SERIAL_NUMBERS_DATABASE = [
  {
    serialNumber: "1234567890",
    assignedTo: "Padmanabha Roy (padmanabharoy@gmail.com)",
    version: "EndNote 2025 (EN2025)",
    productType: "Single User Desktop & Web License",
    seatsTotal: 5000,
    seatsUsed: 1,
    activationDate: "2024-01-15",
    status: "Active / Registered",
    maintenanceExpiry: "2028-12-31"
  }
];

export const CUSTOMER_ASSOCIATIONS = {
  'padmanabharoy@gmail.com': [
    { name: 'Company ABC', externalCid: 'demo_cid_001', groupId: '100', appId: 'WOK', marketTest: '' },
    { name: 'ENW - IPRoaming Access', externalCid: 'demo_cid_002', groupId: '200', appId: 'ENW', marketTest: '' },
    { name: 'ENW - ENDesktop Access', externalCid: 'demo_cid_003', groupId: '300', appId: 'ENW', marketTest: '' }
  ]
};

export const UNIVERSITY_LIST = [
  'Company ABC',
  'Company XYZ',
  'Demo University A',
  'Demo University B',
  'Demo Institute C'
];

export {
  getEndNoteVersionFromSN,
  isValidSerialNumber,
  isValidProductKey,
  generate25DigitProductKey,
  generateSerialForVersion
} from './serialNumberUtil';
