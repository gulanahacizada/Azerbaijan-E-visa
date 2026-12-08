// const URL='https://test-api.azerbaijan-evisa.org/api/' //test
const URL='https://api.azerbaijan-evisa.org/api/'  //prod
export const SITE_URL = 'https://azerbaijan-evisa.org';
export const API_ENDPOINTS = {
  ABOUT: {
   ALL_ABOUT:  `${URL}About`,
  },
  CONTACT: {
   ALL_CONTACT:  `${URL}Contact`,
  },
  COUNTRY: {
   ALL_COUNTRY:  `${URL}Country/ActiveCountries`,
   BIRTH_COUNTRY: `${URL}Country/CountryOfBirth`
  },
  PASSPORT: {
   ALL_PASSPORT:  `${URL}Passport`,
  },
  GOAL: {
   ALL_PURPOSES:  `${URL}Goal`,
  },
  OCCUPATION: {
   ALL_SPECIALTY:  `${URL}Occupation`,
  },
  SUPPORT_REQUEST: {
   CREATE_REQUEST: `${URL}SupportRequest`,
  },
  LETTERTYPE: {
   ALL_LETTER:  `${URL}LetterType`,
  },
  CAPTCHA: {
    GET_CAPTCHA:  `${URL}Captcha/generate`,
    VERIFY: `${URL}Captcha/validate`,
  },
  IMAGE: {
    UPLOAD_IMAGE: `${URL}ImageUpload/upload`,
    DELETE_IMAGE: `${URL}ImageUpload/delete`,
  },
  VISAAPPLY: {
    VISA: `${URL}VisaApplication`,
    CHECK_STATUS: `${URL}VisaApplication/CheckStatus`,
    DOWNLOAD: (id: number) => `${URL}VisaApplication/downloadPdf?passportNumber=${id}`,
  },
  PAYMENT:{
    PAYMENT: `${URL}Payment/GetPayment`,
    PAYMENT_RESULT: `${URL}Payment/PaymentResult`
  },
  LANGUAGE:{
    GET_LANGUAGE: `${URL}Language`
  }
};
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  LANGUAGE: 'language'
};

export const META_TAGS = {
  HOMEPAGE: {
    TITLE: 'Azerbaijan e-Visa Application – Official Online Visa Portal',
    DESCRIPTION: 'Apply for your Azerbaijan e-Visa online. Fast, secure and hassle-free visa processing for travelers worldwide. today easily!',
    KEYWORDS: 'visa application, e-visa, online visa, travel visa, fast visa processing',
    OG_TITLE: 'Azerbaijan e-Visa Application – Official Online Visa Portal',
    OG_DESCRIPTION: 'Apply for your Azerbaijan e-Visa online. Fast, secure and hassle-free visa processing for travelers worldwide. today easily!',
    OG_IMAGE: 'https://azerbaijan-evisa.org/images/eVisa-logo_header.png',
    TWITTER_TITLE: 'Azerbaijan e-Visa Application – Official Online Visa Portal',
    TWITTER_DESCRIPTION: 'Apply for your Azerbaijan e-Visa online. Fast, secure and hassle-free visa processing for travelers worldwide.',
    CANONICAL: `${SITE_URL}/`
  },
  CONTACT: {
    TITLE: 'Contact Us – Azerbaijan e-Visa Official Portal',
    DESCRIPTION: 'Get in touch with our support team for assistance with your Azerbaijan e-Visa application. Fast, secure, and reliable guidance for travelers.',
    KEYWORDS: 'contact, support, e-visa assistance, Azerbaijan visa help, online visa',
    CANONICAL: `${SITE_URL}/contact`
  },
  VISA_APPLY: {
    TITLE: 'Apply for Azerbaijan e-Visa – Official Online Visa Portal',
    DESCRIPTION: 'Submit your Azerbaijan e-Visa application online. Fast, secure, and hassle-free processing for travelers worldwide.',
    KEYWORDS: 'apply e-visa, online visa application, Azerbaijan visa, travel visa, fast visa processing',
    CANONICAL: `${SITE_URL}/application`
  },
  STATUS: {
    TITLE: 'Check Azerbaijan e-Visa Status – Official Portal',
    DESCRIPTION: 'Check the status of your Azerbaijan e-Visa application online. Enter your application code to see if it is accepted, pending, or approved.',
    KEYWORDS: 'e-visa status, application status, Azerbaijan visa tracking, check visa, online visa status',
    CANONICAL: `${SITE_URL}/status`
  }
};