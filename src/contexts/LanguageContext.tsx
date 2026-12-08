import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { STORAGE_KEYS } from "../utils/constants";


export type Language = 'az' | 'en' | 'ru' | 'zh';



const translations = {
  az: {
    // Header
    'header.title': 'Elektron Visa',
    'header.subtitle': 'Rəsmi Portal',
    'header.home': 'Ana Səhifə',
    'header.services': 'Xidmətlər',
    'header.about': 'Haqqımızda',
    'header.contact': 'Əlaqə',

    // Hero Section
    'hero.standardVisa': 'Standart e-viza',
    'hero.urgentVisa': 'Təcili e-viza',
    'hero.title': 'Elektron Visa Portalına Xoş Gəlmisiniz',
    'hero.subtitle': 'Azərbaycan Respublikasına səfər üçün visa müraciətinizi onlayn olaraq sadə və təhlükəsiz şəkildə edin',
    'hero.apply': 'Müraciət Et',
    'hero.checkStatus': 'Status Yoxla',

    // Process Steps
    'process.title': 'Azərbaycana e-viza',
    'process.subtitle': 'Tez, rahat və 3 addımda',
    'process.step1.title': 'Müraciət',
    'process.step1.desc': 'Onlayn formu doldurun və lazımi sənədləri yükləyin',
    'process.step2.title': 'Ödəniş',
    'process.step2.desc': 'Təhlükəsiz ödəniş sistemi ilə visa haqqını ödəyin',
    'process.step3.title': 'Əldə et',
    'process.step3.desc': 'E-vizanızı email vasitəsilə alın və endirin',

    // Footer
    'footer.title': 'Elektron Visa Portalı',
    'footer.description': 'Elektron visa portalı',
    'footer.services': 'Xidmətlər',
    'footer.touristVisa': 'Turist Visası',
    'footer.businessVisa': 'İş Visası',
    'footer.transitVisa': 'Tranzit Visası',
    'footer.support': 'Dəstək',
    'footer.faq': 'Tez-tez verilən suallar',
    'footer.contact': 'Əlaqə',
    'footer.techSupport': 'Texniki dəstək',
    'footer.legal': 'Hüquqi',
    'footer.privacy': 'Məxfilik siyasəti',
    'footer.terms': 'İstifadə şərtləri',
    'footer.legislation': 'Qanunvericilik',
    'footer.copyright': '2025.Bütün hüquqlar qorunur.',

    // Application Form
    'app.backToHome': 'Ana səhifəyə qayıt',
    'app.title': 'E-viza Müraciəti',
    'app.step1': 'Birdəfəlik viza müraciəti',
    'app.step1.description': 'Azərbaycan Respublikasına birdəfəlik giriş üçün e-viza müraciəti',
    'app.step1.note': 'Qeyd: Bu müraciət yalnız birdəfəlik giriş üçündür',
    'app.step1.termsRequired': 'Müraciətə davam etməzdən əvvəl şərtləri oxuyub qəbul etməlisiniz',
    'app.step2': 'Vətəndaşlıq',
    'app.step2.citizenship': 'Səyahət sənədinizi verən ölkəni seçin',
    'app.step2.selectCountry': 'Ölkə seçin',
    'app.step2.document': 'Səyahət sənədi/pasport',
    'app.step2.documentType': 'Səyahət sənədinizin növünü seçin',
    'app.step2.selectDocType': 'Sənəd növü seçin',
    'app.step2.entryCount': 'Girişlərin sayı',
    'app.step2.singleEntry': 'Tək giriş',
    'app.step2.multipleEntry': 'Çoxlu giriş',
    'app.step3': 'Ölkəyə gəliş tarixi',
    'app.step4': 'Şəxsi məlumat',
    'app.step5': 'E-poçt Doğrulaması',
    'app.step6': 'Məlumata Nəzarət',
    'app.step7': 'Ödəniş',
    'app.back': 'Geri',
    'app.next': 'Növbəti',
    'app.pay': 'Ödəniş et',
    'app.viewTerms': 'Şərtləri oxu və qəbul et',
    'app.stepCounter': 'Addım {current} / {total}',
    'app.verificationCode': 'Doğrulama kodu',
    'app.enterVerificationCode': 'Doğrulama kodunu daxil edin',
    'app.sendCodeAgain': 'Kodu yenidən göndər',

    // Notice
    'notice.title': 'DİQQƏT!',
    'notice.text1': 'Səyahət sənədinizi verən ölkəni seçdiyinizə əmin olun.',
    'notice.text2': 'Səyahət üçün istifadə olunacaq pasporta uyğun ölkəni seçin.',
    'notice.text3': 'Səyahət sənədinin ölkəsi ilə elektron vizadakı ölkə arasında fərq olarsa, elektron viza etibarsız sayılacaq.',
    'notice.text4': 'Qaçqın statusu olan şəxslərə viza verilməsi üçün Azərbaycan Respublikasının diplomatik nümayəndəliklərinə və konsulluqlarına müraciət etmələri tövsiyə olunur.',

    // Contact Page
    'contact.title': 'Bizimlə Əlaqə',
    'contact.subtitle': 'Sualınız və ya təklifiniz var? Bizimlə əlaqə saxlayın',
    'contact.messageType': 'Məktubun növü',
    'contact.selectMessageType': 'Növ seçin',
    'contact.type.complaint': 'Şikayət',
    'contact.type.inquiry': 'Araşdırma',
    'contact.type.help': 'Kömək',
    'contact.type.suggestion': 'Təklif',
    'contact.type.refund': 'Pulun geri qaytarılması',
    'contact.firstName': 'Ad',
    'contact.lastName': 'Soyad',
    'contact.email': 'E-poçt',
    'contact.country': 'Pasportun aid olduğu ölkə',
    'contact.selectCountry': 'Ölkə seçin',
    'contact.message': 'Məktubun mətni',
    'contact.messagePlaceholder': 'Mesajınızı buraya yazın...',
    'contact.messageLength': 'Simvolların sayı',
    'contact.send': 'Göndər',
    'contact.sending': 'Göndərilir...',
    'contact.error.messageType': 'Məktubun növünü seçin',
    'contact.error.firstName': 'Adınızı daxil edin',
    'contact.error.lastName': 'Soyadınızı daxil edin',
    'contact.error.email': 'E-poçt ünvanını daxil edin',
    'contact.error.emailInvalid': 'Düzgün e-poçt ünvanı daxil edin',
    'contact.error.country': 'Ölkə seçin',
    'contact.error.messageText': 'Məktub mətni daxil edin',
    'contact.error.messageTextShort': 'Məktub mətni ən azı 10 simvol olmalıdır',
    'contact.error.title': 'Xəta baş verdi',
    'contact.error.message': 'Mesajınız göndərilmədi. Zəhmət olmasa yenidən cəhd edin.',
    'contact.success.title': 'Mesaj göndərildi',
    'contact.success.message': 'Mesajınız uğurla göndərildi. Tezliklə sizinlə əlaqə saxlayacağıq.',

    //app
    backButton: "Ana səhifəyə qayıt",
    attention: "DİQQƏT!",
    attentionText1: `Zəhmət olmasa, səyahət sənədinizi verən ölkəni seçin.

Səyahət üçün istifadə olunacaq pasporta uyğun olaraq ölkəni seçin.

Əgər səyahət sənədinin ölkəsi ilə elektron vizada göstərilən ölkə arasında fərq olarsa, elektron viza etibarsız sayılacaq.

Qaçqın statusu olan şəxslərə viza alınması üçün Azərbaycan Respublikasının diplomatik nümayəndəliklərinə və konsulluqlarına müraciət etmələri tövsiyə olunur.`,

    attentionText2: `Zəhmət olmasa, Azərbaycan Respublikasına daxil olmağı planlaşdırdığınız tarixi və səfərinizin məqsədini müvafiq sahələrdə qeyd edin.

Nəzərə alın ki, elektron vizanın etibarlılıq müddəti 90 gündür. Ölkədə qalma müddəti 30 gündən artıq ola bilməz.`,
    attentionText3: `Təqdim etdiyiniz məlumatlar pasportunuzda göstərilən məlumatlarla tam uyğun olmalıdır. Əks halda, elektron viza etibarsız hesab ediləcək.

Qrup şəklində edilən müraciət zamanı qrup üzvlərindən birinə elektron viza verilmədiyi halda, həmin şəxsin səyahət sənədi ilə əlaqəli olan digər bütün şəxslərin müraciətləri də rədd ediləcək.`,
    attentionText4: `Bəzi hallarda təsdiqləmə mesajları avtomatik olaraq “lazımsız” və ya “spam” qovluqlarına yönləndirilə bilər.

Əgər təsdiq e-poçtunuzu almamısınızsa, yeni sorğu göndərməzdən əvvəl spam qovluğunu yoxlayın.`,
    countryWarning: `Azərbaycan Respublikasında qalacağınız yerin tam və düzgün ünvanını daxil edin. Əks halda, elektron viza müraciətiniz rədd ediləcək.`,
    eVisaTitle: "E-viza Müraciəti",
    eVisaSubtitle: "Azərbaycan Respublikasına elektron viza müraciəti",
    basicInfo: "Əsas Məlumatlar",
    country: "Ölkə",
    travelDocument: "Səyahət sənədi",
    purpose: "Səfərin məqsədi",
    processingType: "Baxılma müddəti",
    standard: "Standart",
    standardTime: "1-3 iş günü ərzində",
    urgent: "Təcili",
    urgentTime: "3-5 saat ərzində",
    startingDate: "E-vizanın başlanma tarixi",
    personalInfo: "Şəxsi Məlumatlar",
    lastName: "Soyad",
    otherNames: "Digər adlar/Adlar",
    dob: "Doğum tarixi",
    countryOfBirth: "Doğum ölkəsi",
    placeOfBirth: "Doğum yeri",
    sex: "Cins",
    male: "Kişi",
    female: "Qadın",
    occupation: "Peşə",
    phoneNumber: "Telefon nömrəsi",
    permanentAddress: "Daimi yaşayış ünvanı",
    email: "E-poçt ünvanı",
    passportInfo: "Pasport Məlumatları",
    passportNumber: "Pasport nömrəsi",
    passportIssueDate: "Pasportun verilmə tarixi",
    passportExpirationDate: "Pasportun bitmə tarixi",
    residenceInAzerbaijan: "Azərbaycanda yaşayış ünvanı",
    passportCopy: "Pasportun surəti (yalnız JPG)",
    fileSelect: "Fayl Seçin",
    fileUploading: "Yüklənir...",
    terms: `Şərtlərini oxudum və qəbul edirəm`,
    submitButton: "Müraciəti Göndər və Ödəniş Et",
    captchaTitle: "Təhlükəsizlik yoxlaması",
    captchaPlaceholder: "Şəkildəki mətni daxil edin",
    captchaRefresh: "Yenilə",
    captchaVerify: "Təsdiqlə",
    close: "Bağla",
    acceptTerms: "Şərtləri Qəbul Edirəm",
    note: "Qeyd: Elektron vizaların verilməsi ilə bağlı şərtlərdə qarşı tərəfə xəbər verilmədən istənilən vaxt dəyişiklik edilə bilər.",
    selectCountry: "Ölkə seçin",
    selectDocumentType: "Sənəd növü seçin",
    selectPurpose: "Məqsəd seçin",
    processingTimeAndDate: "Baxılma müddəti və tarix",
    visaFee: "Viza rüsumu",
    serviceFee: "Xidmət haqqı",
    totalAmount: "Ümumi məbləğ",
    selectSex: "Cins seçin",
    selectOccupation: "Peşə seçin",
    jpgOnlyMax5MB: "Yalnız JPG formatında, maksimum 5MB",
    acceptTermslaw: "Müraciətə davam etmək üçün şərtləri qəbul etməlisiniz",
    title: "ASAN Viza Şərtləri",
    subtitle: "Elektron vizaların verilməsi şərtləri",
    description: 'Sistem vasitəsilə elektron vizaların verilməsi və onlardan istifadə edilməsi aşağıdakı şərtlər çərçivəsində həyata keçirilir:',

    term1: "Elektron vizalar yalnız Azərbaycan Respublikasının Xarici İşlər Nazirliyi tərəfindən təsdiq edilən ölkələrin vətəndaşlarına və həmin ölkələrdə daimi yaşayan vətəndaşlığı olmayan şəxslərə verilir;",
    term2: "İkili və ya çox vətəndaşlığı olan əcnəbilər e-vizaya müraciət edərkən səyahət üçün istifadə olunacaq səyahət sənədinə uyğun milliyyət seçməlidir. Əks halda e-viza etibarsız sayılır;",
    term3: "Əcnəbilər və vətəndaşlığı olmayan şəxslər Azərbaycan Respublikası ərazisinə gəlməzdən əvvəl ən azı 3 iş gün (standart) və ya 3 saat (təcili) əvvəl müraciət etməlidirlər;",
    term4: "Səyahət sənədinin etibarlılıq müddəti veriləcək e-vizanın bitmə tarixindən ən azı 3 ay çox olmalıdır;",
    term5: "Standart e-viza 3 iş günü, təcili e-viza isə 3 saat ərzində verilir; e-vizanın statusu portalda yoxlanılır və nəticə e-poçt ünvanına göndərilir;",
    term6: "Standart e-vizanın başlanma tarixi müraciət tarixindən ən azı 3 iş günü sonra müəyyən edilir; təcili e-vizada isə dərhal keçir;",
    term7: "Müraciət edən şəxs ərizədəki məlumatların və pasportun fotoşəklinin düzgünlüyünə, eləcə də ödənişin düzgün həyata keçirilməsinə görə məsuliyyət daşıyır;",
    term8: "Elektron poçt ünvanı düzgün daxil edilməlidir, çünki bütün bildirişlər o ünvana göndərilir;",
    term9: "Səhv və ya tam olmayan məlumatlar daxil edildikdə və ya ödəniş düzgün olmadıqda müraciət qəbul edilmir;",
    term10: "Pasportun fotoşəklinin oxunması mümkün olmadıqda e-vizanın verilməsindən imtina edilir;",
    term11: "Miqrasiya Məcəlləsinin müvafiq maddələrinə əsasən rədd halları ola bilər və sistem buna görə məsuliyyət daşımır;",
    term12: "İmtina halında səbəbi haqqında məlumat elektron ünvanınıza göndərilir;",
    term13: "İmtina edildikdə diplomatik nümayəndəliklərə yenidən müraciət etmək olar;",
    term14: "İmtina halında ödəniş geri qaytarılmır;",
    term15: "Elektron viza pasporta yapışdırılmır; çap edilərək sərhəd-keçid məntəqəsində təqdim olunmalıdır;",
    term16: "E-vizanın etibarlı olduğu müddətdə ölkədə qalma müddəti 30 günü keçə bilməz;",
    term17: "15 gündən artıq qaldıqda müvəqqəti yaşayış yeri üzrə qeydiyyat lazım ola bilər;",
    term18: "Qeydiyyat qaydalarına əməl olunmadıqda inzibati məsuliyyət tətbiq oluna bilər;",
    term19: "Elektron viza ilkin giriş icazəsidir; bəzi hallarda girişə icazə verilməyə bilər;",
    term20: "E-viza ödənişli əmək fəaliyyəti üçün icazə vermir; əmək vizası tələb olunur;",
    term21: "Müvəqqəti yaşayış və əmək fəaliyyəti üçün ayrıca icazə tələb olunur;",
    term22: "Jurnalistlər müvafiq akkreditasiya olmadan fəaliyyət göstərə bilməz və vizaları ləğv edilə bilər;",
    term23: "E-viza etibarlılığını itirərsə, qüvvədən düşür;",
    term24: "Ölkəni tərk etdikdən sonra yeni e-vizaya müraciət etmək olar;",
    term25: "Sərhədkeçmə sənədi olmadan ölkəyə daxil olmaq olmaz;",
    term26: "Saxta sənədlərlə cəhd edənlər məsuliyyətə cəlb edilir;",
    term27: "Texniki problemlər və ödənişlə bağlı suallar üçün sistemin elektron ünvanına müraciət edə bilərsiniz.",
    occupation1: "Mühəndis",
    occupation2: "Həkim",
    occupation3: "Müəllim",
    occupation4: "Tələbə",
    occupation5: "İş adamı",
    occupation6: "Pensiyaçı",
    occupation7: "Digər",
    time: "Vaxt",
    process: "Yoxlanılır...",
    delete: "Sil",
    titleDate: "Sizin e-viza keçərlilik müddəti:",
    start: "BAŞLANĞIC",
    end: "SON",
    noteDate: "90 gün ərzində keçərlidir. Səfəriniz 30 gündən artıq ola bilməz.",

    //about
    aboutTitle: "Haqqımızda",
    whyChooseUs: "Niyə Bizi Seçməlisiniz?",
    missionTitle: "Bizim Missiyamız",
    contactTitle: "Əlaqə Məlumatları",
    missionDesc:
      "Azərbaycanın qapılarını dünyaya açmaq və beynəlxalq səyahətçilərə ölkəmizin zəngin mədəniyyəti, tarixi və təbiəti ilə tanış olmaq imkanı yaratmaqdır.",
    missionItem1: "Şəffaf və sadə proses",
    missionItem2: "Yüksək keyfiyyətli xidmət",
    missionItem3: "Müasir texnologiyalar",
professionalAdviceTitle: "Peşəkar Tövsiyə Al",
professionalAdviceText: "Suallarınız üçün bizimlə WhatsApp vasitəsilə əlaqə saxlayın",
contactWhatsApp: "WhatsApp ilə əlaqə saxlayın",

    title1: "Təhlükəsizlik",
    desc1: "Bütün məlumatlarınız yüksək təhlükəsizlik standartları ilə qorunur",

    title2: "Sürətli Proses",
    desc2: "24–72 saat ərzində viza müraciətinizin nəticəsini alın",

    title3: "Onlayn Xidmət",
    desc3: "Hər yerdən, istənilən vaxt müraciət edə bilərsiniz",

    title4: "Peşəkar Dəstək",
    desc4: "24/7 müştəri xidməti və texniki dəstək",

    officialConfirmationTitle: "Rəsmi Təsdiq",
    officialConfirmationDesc: "Azərbaycan Respublikası Xarici İşlər Nazirliyi tərəfindən təsdiq edilmiş rəsmi visanın verilməsi",
    addressTitle: "Ünvan",
    "address": "Azərbaycan Bakı\nTime Biznes Mərkəzi\n6-cı mərtəbə",
    contactInfoTitle: "Əlaqə",

    // Success & Receipt
    'success.commissionFree': 'Komissiyasız',
    'success.successfulTransfer': 'Uğurlu köçürmə',
    "failedTransfer": "Uğursuz köçürmə",
    'success.toNumber': 'nömrəsinə',
    'success.receipt': 'Qəbz',
    'success.backToHome': 'Əsas səhifəyə qayıt',
    'receipt.title': 'Ödəniş Çeki',
    'receipt.details': 'Əməliyyat detalları',
    'receipt.number': 'Qəbz nömrəsi',
    'receipt.date': 'Əməliyyat tarixi',
    'receipt.paidByCard': 'Kartdan ödənildi',
    'receipt.category': 'Kateqoriya',
    'receipt.online': 'Onlayn',
    'receipt.description': 'Təsvir',
    'receipt.status': 'Status',
    'receipt.successful': 'Uğurlu',
    'receipt.close': 'Bağla',
    'receipt.applicationCode': 'Müraciət Kodunuz',
    'receipt.saveCode': 'Bu kodu saxlayın! Müraciətinizin statusunu yoxlamaq üçün istifadə edəcəksiniz.',
    'receipt.nextSteps': 'Növbəti Addımlar:',
    'receipt.visaReady': 'E-visa {time} ərzində hazırlanacaq',
    'receipt.emailNotification': 'Hazır olduqda email ünvanınıza bildiriş göndəriləcək',
    'receipt.checkStatus': 'Müraciət kodunuz ilə istənilən vaxt status yoxlaya bilərsiniz',
    'receipt.transaction': 'Əməliyyat kodu',
    'payment.loading': "Ödəniş yoxlanılır…",

    // Status Check
    'status.backToHome': 'Ana səhifəyə qayıt',
    'status.title': 'Status Yoxlama',
    'status.subtitle': 'Müraciətinizin statusunu yoxlayın',
    'status.enterCodeTitle': 'Müraciət kodunuzu daxil edin',
    'status.enterCodeDesc': 'Müraciətinizi göndərdikdən sonra aldığınız kodu daxil edin. Bu kod email ünvanınıza göndərilmişdir.',
    'status.codeLabel': 'Müraciət Kodunuz',
    'status.codePlaceholder': 'XXXXXXX',
    'status.codeExample': 'Nümunə: ABC1234',
    'status.checkButton': 'Status Yoxla',
    'status.infoTitle': 'Məlumat:',
    'status.info1': '• Müraciət kodu email-də göndərilmişdir',
    'status.info2': '• Standart e-viza 3 iş günü ərzində hazırlanır',
    'status.info3': '• Təcili e-viza 3 saat ərzində hazırlanır',
    'status.info4': '• Status yeniləmələri email-ə göndərilir',
    'status.applicationDetails': 'Müraciət Məlumatları',
    'status.processing': 'İşlənir',
    'status.applicationCode': 'Müraciət Kodu:',
    'status.submittedDate': 'Göndərilmə tarixi:',
    'status.estimatedCompletion': 'Təxmini hazır olma:',
    'status.country': 'Ölkə:',
    'status.noteTitle': 'Qeyd:',
    'status.noteText': 'Müraciətiniz hal-hazırda işlənilir. E-viza hazır olduqda email ünvanınıza bildiriş göndəriləcək və e-viza PDF fayl olaraq göndəriləcək.',
    'status.nextStepsTitle': 'Növbəti addımlar:',
    'status.nextStep1': '✓ Email-inizi yoxlayın (spam qovluğunu da)',
    'status.nextStep2': '✓ E-viza hazır olduqda PDF faylı yükləyin',
    'status.nextStep3': '✓ E-vizanı çap edin',
    'status.nextStep4': '✓ Sərhədə pasportla birlikdə təqdim edin',
    'status.newQuery': 'Yeni Sorğu',
    'status.backToHomePage': 'Ana Səhifəyə Qayıt',
    'status.pleaseEnterCode': 'Zəhmət olmasa müraciət kodunu daxil edin',
    'status.mockCountry': 'Türkiyə',
    'status.mockApplicant': 'Müraciətçi',
    'status.otherNames': 'Digər adlar',
    'status.reason': 'Səbəb',
    'status.pdfUrl': 'PDF',
    'status.applicantName': 'Müraciətçi',
    'status.amount': 'Məbləğ',
    'status.startingDate': 'Viza başlama tarixi',
    'status.loading': 'Yüklənir...',
    'status.notFound': 'Məlumat tapılmadı',
    'status.note.pending': 'Sizin müraciətinizə baxılır',
    'status.note.approved': 'Müraciətiniz icraya alındı',
    'status.pdf': 'Viza sənədi',
    'status.download': 'Yüklə',
    'faq.title': 'Tez-tez verilən suallar',

    'faq.processingTime_q': 'Elektron viza nə qədər vaxtda hazır olur?',
    'faq.processingTime_a': 'Standart elektron viza 3 iş günü, təcili elektron viza isə 3-5 saat ərzində hazır olur.',

    'faq.fee_q': 'Viza haqqı nə qədərdir?',
    'faq.fee_a': 'Standart elektron viza 45$, təcili elektron viza 85$ təşkil edir.',

    'faq.eligibleCountries_q': 'Hansı ölkələrin vətəndaşları elektron viza ala bilər?',
    'faq.eligibleCountries_a': '95-dən çox ölkənin vətəndaşları elektron viza üçün müraciət edə bilər.',

    'faq.validity_q': 'Elektron viza neçə müddətə etibarlıdır?',
    'faq.validity_a': 'Elektron viza 90 gün müddətinə etibarlıdır və 30 günlük qalma icazəsi verir.',

    'faq.documents_q': 'Hansı sənədlər lazımdır?',
    'faq.documents_a': 'Pasportun skan edilmiş surəti və rəngli fotoşəkil lazımdır.',

    'faq.payment_q': 'Ödəniş üsulları hansılardır?',
    'faq.payment_a': 'Visa, MasterCard və digər beynəlxalq ödəniş kartları qəbul edilir.',



  },
  en: {
    // Header
    'header.title': 'Electronic Visa',
    'header.subtitle': 'Official Portal',
    'header.home': 'Home',
    'header.services': 'Services',
    'header.about': 'About',
    'header.contact': 'Contact',

    // Hero Section
    'hero.standardVisa': 'Standard e-visa',
    'hero.urgentVisa': 'Urgent e-visa',
    'hero.title': 'Welcome to Electronic Visa Portal',
    'hero.subtitle': 'Apply for your visa to the Republic of Azerbaijan online in a simple and secure way',
    'hero.apply': 'Apply Now',
    'hero.checkStatus': 'Check Status',

    // Process Steps
    'process.title': 'E-visa to Azerbaijan',
    'process.subtitle': 'Fast, convenient and in 3 steps',
    'process.step1.title': 'Processing Time',
    'process.step1.desc': 'Choose Standard processing (1-3 business days) or Urgent processing (3-5 hours)',
    'process.step2.title': 'Payment',
    'process.step2.desc': 'Pay the visa fee through secure payment system',
    'process.step3.title': 'Get',
    'process.step3.desc': 'Receive and download your e-visa via email',

    // Footer
    'footer.title': 'Electronic Visa Portal',
    'footer.description': 'Electronic visa portal',
    'footer.services': 'Services',
    'footer.touristVisa': 'Tourist Visa',
    'footer.businessVisa': 'Business Visa',
    'footer.transitVisa': 'Transit Visa',
    'footer.support': 'Support',
    'footer.faq': 'Frequently Asked Questions',
    'footer.contact': 'Contact',
    'footer.techSupport': 'Technical Support',
    'footer.legal': 'Legal',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',
    'footer.legislation': 'Legislation',
    'footer.copyright': '2025. All rights reserved.',

    // Application Form
    'app.backToHome': 'Back to Home',
    'app.title': 'E-visa Application',
    'app.step1': 'Single entry visa application',
    'app.step1.termsRequired': 'You must read and accept the terms before continuing with the application',
    'app.step2': 'Citizenship',
    'app.step3': 'Country arrival date',
    'app.step4': 'Personal information',
    'app.step5': 'Email Verification',
    'app.step6': 'Review Information',
    'app.step7': 'Payment',
    'app.back': 'Back',
    'app.next': 'Next',
    'app.pay': 'Pay Now',
    'app.viewTerms': 'Read and accept terms',

    // Notice
    'notice.title': 'ATTENTION!',
    'notice.text1': 'Make sure you select the country that issued your travel document.',
    'notice.text2': 'Select the country corresponding to the passport you will use for travel.',
    'notice.text3': 'If there is a difference between the country of the travel document and the country in the electronic visa, the electronic visa will be considered invalid.',
    'notice.text4': 'Persons with refugee status are recommended to contact the diplomatic missions and consulates of the Republic of Azerbaijan for visa issuance.',

    // Contact Page
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Have a question or suggestion? Get in touch with us',
    'contact.messageType': 'Message Type',
    'contact.selectMessageType': 'Select type',
    'contact.type.complaint': 'Complaint',
    'contact.type.inquiry': 'Inquiry',
    'contact.type.help': 'Help',
    'contact.type.suggestion': 'Suggestion',
    'contact.type.refund': 'Refund',
    'contact.firstName': 'First Name',
    'contact.lastName': 'Last Name',
    'contact.email': 'Email',
    'contact.country': 'Passport Issuing Country',
    'contact.selectCountry': 'Select country',
    'contact.message': 'Message',
    'contact.messagePlaceholder': 'Write your message here...',
    'contact.messageLength': 'Character count',
    'contact.send': 'Send',
    'contact.sending': 'Sending...',
    'contact.error.messageType': 'Please select message type',
    'contact.error.firstName': 'Please enter your first name',
    'contact.error.lastName': 'Please enter your last name',
    'contact.error.email': 'Please enter email address',
    'contact.error.emailInvalid': 'Please enter a valid email address',
    'contact.error.country': 'Please select a country',
    'contact.error.messageText': 'Please enter message text',
    'contact.error.messageTextShort': 'Message must be at least 10 characters',
    'contact.error.title': 'Error occurred',
    'contact.error.message': 'Your message could not be sent. Please try again.',
    'contact.success.title': 'Message sent',
    'contact.success.message': 'Your message has been sent successfully. We will contact you soon.',

    //app
    backButton: "Back to Home",
    attention: "ATTENTION!",
    attentionText1: `Please be sure to select the country which issued your travel document.

Please select the country in accordance with the passport to be used for travel.

If there will be difference between the country of the travel document and the country on the e-visa, the e-visa will be considered invalid.

Persons with refugee status are recommended to apply to the diplomatic missions and consulates of the Republic of Azerbaijan for visa issuance.`,
    attentionText2: `Please type in the date you plan to enter Azerbaijan and the purpose of your visit in the related fields.

Please note that the e-Visa validity period is 90 days. The period of stay cannot exceed 30 days.`,
    attentionText3: `The information that you provide must match the information on your passport. Otherwise, your e-visa will be seemed invalid.

If a person in group application is rejected to get an e-visa, all the other persons connected to the travel document of the rejected person will also be rejected.`,
    attentionText4: `In some cases, verification messages might be treated as “junk” or “spam” messages and sent to these folders automatically.

If you do not receive your confirmation email, check the spam folder before sending a new request.`,
    countryWarning: `Enter full and correct address of your place of stay in the Republic of Azerbaijan. Otherwise your e-visa application will be rejected.`,
    eVisaTitle: "E-Visa Application",
    eVisaSubtitle: "Electronic visa application to the Republic of Azerbaijan",
    basicInfo: "Basic Information",
    country: "Country",
    travelDocument: "Travel Document",
    purpose: "Purpose of Visit",
    processingType: "Processing Type",
    standard: "Standard",
    standardTime: "1-3 business days",
    urgent: "Urgent",
    urgentTime: "3-5 hours",
    startingDate: "E-Visa Start Date",
    personalInfo: "Personal Information",
    lastName: "Last Name",
    otherNames: "Other Names",
    dob: "Date of Birth",
    countryOfBirth: "Country of Birth",
    placeOfBirth: "Place of Birth",
    sex: "Sex",
    male: "Male",
    female: "Female",
    occupation: "Occupation",
    phoneNumber: "Phone Number",
    permanentAddress: "Permanent Address",
    email: "Email",
    passportInfo: "Passport Information",
    passportNumber: "Passport Number",
    passportIssueDate: "Passport Issue Date",
    passportExpirationDate: "Passport Expiration Date",
    residenceInAzerbaijan: "Residence in Azerbaijan",
    passportCopy: "Passport Copy (JPG only)",
    fileSelect: "Select File",
    fileUploading: "Uploading...",
    terms: `I have read and accept the terms`,
    submitButton: "Submit Application and Pay",
    captchaTitle: "Security Check",
    captchaPlaceholder: "Enter text from image",
    captchaRefresh: "Refresh",
    captchaVerify: "Verify",
    close: "Close",
    acceptTerms: "I Accept Terms",
    note: "Note: The conditions for issuing e-visas may be changed at any time without prior notice.",
    selectCountry: "Select country",
    selectDocumentType: "Select document type",
    selectPurpose: "Select purpose",
    processingTimeAndDate: "Processing time and date",
    visaFee: "Visa fee",
    serviceFee: "Service fee",
    totalAmount: "Total amount",
    selectSex: "Select sex",
    selectOccupation: "Select occupation",
    jpgOnlyMax5MB: "JPG only, maximum 5MB",
    acceptTermslaw: "You must accept the terms to continue the application",
    title: "ASAN Visa Terms",
    subtitle: "Conditions for issuance of e-visas",
    description: "Issuance and use of e-visas through the system are carried out within the following conditions:",

    term1: "E-visas are issued only to citizens of countries approved by the Ministry of Foreign Affairs of the Republic of Azerbaijan and stateless persons permanently residing there;",
    term2: "Foreigners with dual or multiple citizenship must choose the nationality corresponding to the travel document used; otherwise the e-visa is invalid;",
    term3: "Foreigners and stateless persons must apply at least 3 working days (standard) or 3 hours (urgent) prior to arrival;",
    term4: "The travel document must be valid at least 3 months beyond the e-visa expiration date;",
    term5: "Standard e-visa is issued in 3 business days, urgent in 3 hours; status is checked online and sent to email;",
    term6: "The start date for a standard e-visa is at least 3 working days after application; urgent is immediate;",
    term7: "Applicants are responsible for data accuracy and payment correctness;",
    term8: "Email must be correct for notifications;",
    term9: "Incomplete or incorrect information/payment leads to rejection;",
    term10: "Unclear passport photo copy leads to rejection;",
    term11: "Visa may be rejected or cancelled under migration law and system isn’t liable;",
    term12: "Reasons for rejection are emailed;",
    term13: "After rejection, reapply via diplomatic missions;",
    term14: "No refund for rejected applications;",
    term15: "E-visa must be printed and presented with passport at border;",
    term16: "Stay during validity cannot exceed 30 days;",
    term17: "Over 15 days stay requires registration;",
    term18: "Failure to register may lead to administrative liability;",
    term19: "E-visa is an initial entry permit; entry may still be denied;",
    term20: "E-visa doesn’t permit paid work; work visa required;",
    term21: "Separate permits for temporary stay and work are needed;",
    term22: "Journalists must be accredited or visa may be cancelled;",
    term23: "Unused or expired e-visa is void;",
    term24: "You must leave before applying for a new e-visa;",
    term25: "You cannot enter without valid travel document;",
    term26: "Use of fake documents brings legal consequences;",
    term27: "For technical or payment issues, contact the support email.",
    occupation1: "Engineer",
    occupation2: "Doctor",
    occupation3: "Teacher",
    occupation4: "Student",
    occupation5: "Businessperson",
    occupation6: "Retired",
    occupation7: "Other",
    time: "Time",
    process: "Processing...",
    delete: "Delete",
    titleDate: "Your e-visa validity period:",
    start: "START",
    end: "END",
    noteDate: "Valid for 90 days. Your stay cannot exceed 30 days.",

    //about
    aboutTitle: "About Us",
    whyChooseUs: "Why Choose Us?",
    missionTitle: "Our Mission",
    contactTitle: "Contact Information",

    missionDesc:
      "To open Azerbaijan’s doors to the world and provide international travelers with the opportunity to explore our country’s rich culture, history, and nature.",

    missionItem1: "Transparent and simple process",
    missionItem2: "High-quality service",
professionalAdviceTitle: "Get Professional Advice",
professionalAdviceText: "Contact us via WhatsApp for your questions",
contactWhatsApp: "Contact us on WhatsApp",

    title1: "Security",
    desc1: "All your data is protected with high security standards",

    title2: "Fast Process",
    desc2: "Receive your visa application result within 24–72 hours",

    title3: "Online Service",
    desc3: "Apply anytime and anywhere online",

    title4: "Professional Support",
    desc4: "24/7 customer service and technical support",

    officialConfirmationTitle: "Official Confirmation",
    officialConfirmationDesc: "Official visa issuance confirmed by the Ministry of Foreign Affairs of the Republic of Azerbaijan",

    addressTitle: "Address",
    "address": "Azerbaijan Baku\nTime Business Center\n6th floor",

    contactInfoTitle: "Contact",

    // Success & Receipt
    'success.commissionFree': 'Commission-free',
    'success.successfulTransfer': 'Successful transfer',
    'failedTransfer': "Failed transfer",
    'success.toNumber': 'to',
    'success.receipt': 'Receipt',
    'success.backToHome': 'Back to home',
    'receipt.title': 'Payment Receipt',
    'receipt.details': 'Transaction details',
    'receipt.number': 'Receipt number',
    'receipt.date': 'Transaction date',
    'receipt.paidByCard': 'Paid by card',
    'receipt.category': 'Category',
    'receipt.online': 'Online',
    'receipt.description': 'Description',
    'receipt.status': 'Status',
    'receipt.successful': 'Successful',
    'receipt.close': 'Close',
    'receipt.applicationCode': 'Your Application Code',
    'receipt.saveCode': 'Save this code! You will use it to check the status of your application.',
    'receipt.nextSteps': 'Next Steps:',
    'receipt.visaReady': 'E-visa will be ready in {time}',
    'receipt.emailNotification': 'You will receive a notification to your email when ready',
    'receipt.checkStatus': 'You can check the status at any time with your application code',
    'receipt.transaction': 'Transaction code',
    'payment.loading': "Payment is being verified…",

    // Status Check
    'status.backToHome': 'Back to Home',
    'status.title': 'Status Check',
    'status.subtitle': 'Check your application status',
    'status.enterCodeTitle': 'Enter your application code',
    'status.enterCodeDesc': 'Enter the code you received after submitting your application. This code was sent to your email address.',
    'status.codeLabel': 'Your Application Code',
    'status.codePlaceholder': 'XXXXXXX',
    'status.codeExample': 'Example: ABC1234',
    'status.checkButton': 'Check Status',
    'status.infoTitle': 'Information:',
    'status.info1': '• Application code has been sent via email',
    'status.info2': '• Standard e-visa is processed within 3 business days',
    'status.info3': '• Urgent e-visa is processed within 3 hours',
    'status.info4': '• Status updates are sent via email',
    'status.applicationDetails': 'Application Details',
    'status.processing': 'Processing',
    'status.applicationCode': 'Application Code:',
    'status.submittedDate': 'Submitted Date:',
    'status.estimatedCompletion': 'Estimated Completion:',
    'status.country': 'Country:',
    'status.noteTitle': 'Note:',
    'status.noteText': 'Your application is currently being processed. When the e-visa is ready, you will receive a notification via email and the e-visa will be sent as a PDF file.',
    'status.nextStepsTitle': 'Next steps:',
    'status.nextStep1': '✓ Check your email (including spam folder)',
    'status.nextStep2': '✓ Download the PDF file when the e-visa is ready',
    'status.nextStep3': '✓ Print the e-visa',
    'status.nextStep4': '✓ Present it at the border along with your passport',
    'status.newQuery': 'New Query',
    'status.backToHomePage': 'Back to Home',
    'status.pleaseEnterCode': 'Please enter your application code',
    'status.mockCountry': 'Turkey',
    'status.mockApplicant': 'Applicant',
    'status.otherNames.en': 'Other names',
    'status.reason': 'Reason',
    'status.pdfUrl': 'PDF',
    'status.applicantName': 'Applicant',
    'status.amount': 'Amount',
    'status.startingDate': 'Visa start date',
    'status.loading': 'Loading...',
    'status.notFound': 'Data not found',
    'status.note.pending': 'Your application is under review',
    'status.note.approved': 'Your application has been approved for processing',
    'status.pdf': 'Visa document',
    'status.download': 'Download',
    'faq.title': 'Frequently Asked Questions',

    'faq.processingTime_q': 'How long does it take to get an e-visa?',
    'faq.processingTime_a': 'Standard e-visa is issued within 3 business days, while urgent e-visa is issued within 3-5 hours.',

    'faq.fee_q': 'How much does the visa cost?',
    'faq.fee_a': 'The standard e-visa fee is 45$, and the urgent e-visa fee is 85$.',

    'faq.eligibleCountries_q': 'Which countries are eligible for an e-visa?',
    'faq.eligibleCountries_a': 'Citizens of more than 95 countries can apply for an e-visa.',

    'faq.validity_q': 'How long is the e-visa valid?',
    'faq.validity_a': 'The e-visa is valid for 90 days and allows a stay of up to 30 days.',

    'faq.documents_q': 'What documents are required?',
    'faq.documents_a': 'A scanned copy of your passport and a passport-sized photo are required.',

    'faq.payment_q': 'What payment methods are accepted?',
    'faq.payment_a': 'Visa, MasterCard, and other international payment cards are accepted.',





  },
  ru: {
    // Header
    'header.title': 'Электронная Виза',
    'header.subtitle': 'Официальный Портал',
    'header.home': 'Главная',
    'header.services': 'Услуги',
    'header.about': 'О нас',
    'header.contact': 'Контакты',

    // Hero Section
    'hero.standardVisa': 'Стандартная э-виза',
    'hero.urgentVisa': 'Срочная э-виза',
    'hero.title': 'Добро пожаловать на Портал Электронных Виз',
    'hero.subtitle': 'Подайте заявление на визу в Азербайджанскую Республику онлайн простым и безопасным способом',
    'hero.apply': 'Подать Заявление',
    'hero.checkStatus': 'Проверить Статус',

    // Process Steps
    'process.title': 'Э-виза в Азербайджан',
    'process.subtitle': 'Быстро, удобно и в 3 шага',
    'process.step1.title': 'Время обработки',
    'process.step1.desc': 'Выберите стандартную обработку (1–3 рабочих дня) или срочную обработку (3–5 часов).',
    'process.step2.title': 'Оплата',
    'process.step2.desc': 'Оплатите визовый сбор через безопасную платежную систему',
    'process.step3.title': 'Получи',
    'process.step3.desc': 'Получите и скачайте вашу э-визу по электронной почте',

    // Footer
    'footer.title': 'Портал Электронных Виз',
    'footer.description': 'Портал электронных виз',
    'footer.services': 'Услуги',
    'footer.touristVisa': 'Туристическая Виза',
    'footer.businessVisa': 'Деловая Виза',
    'footer.transitVisa': 'Транзитная Виза',
    'footer.support': 'Поддержка',
    'footer.faq': 'Часто Задаваемые Вопросы',
    'footer.contact': 'Контакты',
    'footer.techSupport': 'Техническая Поддержка',
    'footer.legal': 'Правовая Информация',
    'footer.privacy': 'Политика Конфиденциальности',
    'footer.terms': 'Условия Использования',
    'footer.legislation': 'Законодательство',
    'footer.copyright': '2025. Все права защищены.',

    // Application Form
    'app.backToHome': 'Вернуться на Главную',
    'app.title': 'Заявление на Э-визу',
    'app.step1': 'Заявление на визу однократного въезда',
    'app.step2': 'Гражданство',
    'app.step3': 'Дата прибытия в страну',
    'app.step4': 'Личная информация',
    'app.step5': 'Подтверждение Email',
    'app.step6': 'Проверка Информации',
    'app.step7': 'Оплата',
    'app.back': 'Назад',
    'app.next': 'Далее',
    'app.pay': 'Оплатить Сейчас',

    // Notice
    'notice.title': 'ВНИМАНИЕ!',
    'notice.text1': 'Убедитесь, что вы выбрали страну, выдавшую ваш проездной документ.',
    'notice.text2': 'Выберите страну, соответствующую паспорту, который вы будете использовать для поездки.',
    'notice.text3': 'Если есть разница между страной проездного документа и страной в электронной визе, электронная виза будет считаться недействительной.',
    'notice.text4': 'Лицам со статусом беженца рекомендуется обращаться в дипломатические представительства и консульства Азербайджанской Республики для получения визы.',

    // Contact Page
    'contact.title': 'Связаться с нами',
    'contact.subtitle': 'Есть вопрос или предложение? Свяжитесь с нами',
    'contact.messageType': 'Тип сообщения',
    'contact.selectMessageType': 'Выберите тип',
    'contact.type.complaint': 'Жалоба',
    'contact.type.inquiry': 'Запрос',
    'contact.type.help': 'Помощь',
    'contact.type.suggestion': 'Предложение',
    'contact.type.refund': 'Возврат средств',
    'contact.firstName': 'Имя',
    'contact.lastName': 'Фамилия',
    'contact.email': 'Электронная почта',
    'contact.country': 'Страна выдачи паспорта',
    'contact.selectCountry': 'Выберите страну',
    'contact.message': 'Сообщение',
    'contact.messagePlaceholder': 'Напишите ваше сообщение здесь...',
    'contact.messageLength': 'Количество символов',
    'contact.send': 'Отправить',
    'contact.sending': 'Отправка...',
    'contact.error.messageType': 'Пожалуйста, выберите тип сообщения',
    'contact.error.firstName': 'Пожалуйста, введите ваше имя',
    'contact.error.lastName': 'Пожалуйста, введите вашу фамилию',
    'contact.error.email': 'Пожалуйста, введите адрес электронной почты',
    'contact.error.emailInvalid': 'Пожалуйста, введите действительный адрес электронной почты',
    'contact.error.country': 'Пожалуйста, выберите страну',
    'contact.error.messageText': 'Пожалуйста, введите текст сообщения',
    'contact.error.messageTextShort': 'Сообщение должно содержать не менее 10 символов',
    'contact.error.title': 'Произошла ошибка',
    'contact.error.message': 'Ваше сообщение не было отправлено. Пожалуйста, попробуйте снова.',
    'contact.success.title': 'Сообщение отправлено',
    'contact.success.message': 'Ваше сообщение успешно отправлено. Мы свяжемся с вами в ближайшее время.',

    //app
    backButton: "Вернуться на главную",
    attention: "ВНИМАНИЕ!",
    attentionText1: `Пожалуйста, выберите страну, выдавшую ваш проездной документ.

Выберите страну в соответствии с паспортом, который будет использоваться для поездки.

Если страна проездного документа будет отличаться от страны, указанной в электронной визе, электронная виза будет считаться недействительной.

Лицам со статусом беженца рекомендуется обращаться за визой в дипломатические представительства и консульства Азербайджанской Республики.`,
    attentionText2: `Пожалуйста, укажите дату, когда вы планируете въехать в Азербайджан, а также цель вашего визита в соответствующих полях.

Обратите внимание, что срок действия электронной визы составляет 90 дней. Срок пребывания не может превышать 30 дней.`,
    attentionText3: `Предоставляемая вами информация должна полностью соответствовать данным, указанным в вашем паспорте. В противном случае электронная виза будет считаться недействительной.

В случае отказа в выдаче электронной визы одному из лиц при групповой подаче заявления, все остальные лица, связанные с проездным документом отклонённого заявителя, также получат отказ.`,
    attentionText4: `В некоторых случаях сообщения с подтверждением могут автоматически попадать в папки «нежелательная почта» или «спам».

Если вы не получили письмо с подтверждением, прежде чем отправлять новый запрос, проверьте папку «Спам».`,
    countryWarning: `Введите полный и корректный адрес места вашего пребывания в Азербайджанской Республике. В противном случае ваше заявление на электронную визу будет отклонено.`,
    eVisaTitle: "Заявка на электронную визу",
    eVisaSubtitle: "Заявка на электронную визу в Азербайджанскую Республику",
    basicInfo: "Основная информация",
    country: "Страна",
    travelDocument: "Документ путешествия",
    purpose: "Цель поездки",
    processingType: "Срок обработки",
    standard: "Стандартная",
    standardTime: "1-3 рабочих дня",
    urgent: "Срочная",
    urgentTime: "3-5 часов",
    startingDate: "Дата начала действия e-визы",
    personalInfo: "Личная информация",
    lastName: "Фамилия",
    otherNames: "Другие имена",
    dob: "Дата рождения",
    countryOfBirth: "Страна рождения",
    placeOfBirth: "Место рождения",
    sex: "Пол",
    male: "Мужской",
    female: "Женский",
    occupation: "Профессия",
    phoneNumber: "Телефон",
    permanentAddress: "Постоянный адрес",
    email: "Электронная почта",
    passportInfo: "Информация о паспорте",
    passportNumber: "Номер паспорта",
    passportIssueDate: "Дата выдачи паспорта",
    passportExpirationDate: "Дата окончания действия паспорта",
    residenceInAzerbaijan: "Адрес проживания в Азербайджане",
    passportCopy: "Копия паспорта (только JPG)",
    fileSelect: "Выбрать файл",
    fileUploading: "Загрузка...",
    terms: `Я прочитал(а) и принимаю условия`,
    submitButton: "Отправить заявку и оплатить",
    captchaTitle: "Проверка безопасности",
    captchaPlaceholder: "Введите текст с изображения",
    captchaRefresh: "Обновить",
    captchaVerify: "Подтвердить",
    close: "Закрыть",
    acceptTerms: "Принимаю условия",
    note: "Примечание: Условия выдачи электронных виз могут быть изменены в любое время без уведомления.",
    selectCountry: "Выберите страну",
    selectDocumentType: "Выберите тип документа",
    selectPurpose: "Выберите цель",
    processingTimeAndDate: "Срок рассмотрения и дата",
    visaFee: "Визовый сбор",
    serviceFee: "Плата за услугу",
    totalAmount: "Общая сумма",
    selectSex: "Выберите пол",
    selectOccupation: "Выберите профессию",
    jpgOnlyMax5MB: "Только JPG, максимум 5 МБ",
    acceptTermslaw: "Вы должны принять условия, чтобы продолжить подачу заявки",
    title: "Условия ASAN Визы",
    subtitle: "Условия выдачи электронных виз",
    finalNote: "Примечание: Условия выдачи электронных виз могут изменяться без предварительного уведомления.",
    description: "Выдача и использование электронных виз через систему осуществляется на следующих условиях:",

    term1: "Электронные визы выдаются только гражданам стран, утверждённых МИД Азербайджана, и лицам без гражданства, постоянно проживающим там;",
    term2: "Иностранцы с двойным или множественным гражданством должны выбирать гражданство, соответствующее используемому документу;",
    term3: "Иностранцы должны подавать заявление минимум за 3 рабочих дня или 3 часа до приезда;",
    term4: "Документ должен быть действителен минимум на 3 месяца дольше срока визы;",
    term5: "Стандартная виза выдаётся за 3 рабочих дня, срочная — 3 часа;",
    term6: "Дата начала стандартной визы через 3 рабочих дня; срочная — сразу;",
    term7: "Заявитель отвечает за точность данных и оплаты;",
    term8: "Email должен быть правильным для уведомлений;",
    term9: "Неполная информация приводит к отказу;",
    term10: "Если фото паспорта плохо читается, виза отклоняется;",
    term11: "Виза может быть отменена или отклонена согласно миграционному законодательству;",
    term12: "Причина отказа отправляется на электронную почту;",
    term13: "После отказа можно обратиться в диппредставительство;",
    term14: "Деньги за отказ не возвращаются;",
    term15: "Э-виза должна быть распечатана и предъявлена на границе;",
    term16: "Период пребывания не должен превышать 30 дней;",
    term17: "Регистрация требуется при пребывании свыше 15 дней;",
    term18: "Нарушение регистрации ведёт к ответственности;",
    term19: "Э-виза — предварительное разрешение, въезд может быть запрещён;",
    term20: "Э-виза не даёт права на работу;",
    term21: "Требуются отдельные разрешения для временного пребывания и работы;",
    term22: "Для журналистов нужна аккредитация;",
    term23: "Просроченная виза недействительна;",
    term24: "Новая виза после выезда;",
    term25: "Без документа въезд невозможен;",
    term26: "Фальшивые документы повлекут ответственность;",
    term27: "По проблемам с техникой или оплатой обращайтесь в службу поддержки.",
    occupation1: "Инженер",
    occupation2: "Врач",
    occupation3: "Учитель",
    occupation4: "Студент",
    occupation5: "Предприниматель",
    occupation6: "Пенсионер",
    occupation7: "Другое",
    time: "Время",
    process: "Проверяется...",
    delete: "Удалить",
    titleDate: "Срок действия вашей e-визы:",
    start: "НАЧАЛО",
    end: "КОНЕЦ",
    noteDate: "Действительна в течение 90 дней. Ваше пребывание не может превышать 30 дней.",

    //about
    aboutTitle: "О нас",
    whyChooseUs: "Почему выбирают нас?",
    missionTitle: "Наша миссия",
    contactTitle: "Контактная информация",

    missionDesc:
      "Открыть двери Азербайджана миру и предоставить международным путешественникам возможность познакомиться с богатой культурой, историей и природой нашей страны.",

    missionItem1: "Прозрачный и простой процесс",
    missionItem2: "Высококачественный сервис",
    missionItem3: "Современные технологии",
professionalAdviceTitle: "Получите профессиональную консультацию",
professionalAdviceText: "Свяжитесь с нами через WhatsApp по интересующим вас вопросам",
contactWhatsApp: "Связаться через WhatsApp",

    title1: "Безопасность",
    desc1: "Все ваши данные защищены высокими стандартами безопасности",

    title2: "Быстрый процесс",
    desc2: "Получите результат визовой заявки в течение 24–72 часов",

    title3: "Онлайн-сервис",
    desc3: "Подавайте заявку в любое время и из любого места",

    title4: "Профессиональная поддержка",
    desc4: "Круглосуточная поддержка клиентов и техническая помощь",

    officialConfirmationTitle: "Официальное подтверждение",
    officialConfirmationDesc: "Выдача официальной визы, подтвержденная Министерством иностранных дел Азербайджанской Республики",

    addressTitle: "Адрес",
    "address": "Азербайджан Баку\nБизнес-центр Time\n6-й этаж",

    contactInfoTitle: "Контакты",

    // Success & Receipt
    'success.commissionFree': 'Без комиссии',
    'success.successfulTransfer': 'Успешный перевод',
    "failedTransfer": "Неудачный перевод",
    'success.toNumber': 'на номер',
    'success.receipt': 'Чек',
    'success.backToHome': 'Вернуться на главную',
    'receipt.title': 'Платёжный Чек',
    'receipt.details': 'Детали операции',
    'receipt.number': 'Номер чека',
    'receipt.date': 'Дата операции',
    'receipt.paidByCard': 'Оплачено картой',
    'receipt.category': 'Категория',
    'receipt.online': 'Онлайн',
    'receipt.description': 'Описание',
    'receipt.status': 'Статус',
    'receipt.successful': 'Успешно',
    'receipt.close': 'Закрыть',
    'receipt.applicationCode': 'Ваш Код Заявления',
    'receipt.saveCode': 'Сохраните этот код! Вы будете использовать его для проверки статуса вашего заявления.',
    'receipt.nextSteps': 'Следующие Шаги:',
    'receipt.visaReady': 'Э-виза будет готова в течение {time}',
    'receipt.emailNotification': 'Вы получите уведомление на вашу электронную почту, когда она будет готова',
    'receipt.checkStatus': 'Вы можете проверить статус в любое время с помощью вашего кода заявления',
    'receipt.transaction': 'Код операции',
    'payment.loading': "Платёж проверяется…",

    // Status Check
    'status.backToHome': 'Вернуться на главную',
    'status.title': 'Проверка Статуса',
    'status.subtitle': 'Проверьте статус вашего заявления',
    'status.enterCodeTitle': 'Введите код заявления',
    'status.enterCodeDesc': 'Введите код, который вы получили после подачи заявления. Этот код был отправлен на ваш адрес электронной почты.',
    'status.codeLabel': 'Ваш Код Заявления',
    'status.codePlaceholder': 'XXXXXXX',
    'status.codeExample': 'Пример: ABC1234',
    'status.checkButton': 'Проверить Статус',
    'status.infoTitle': 'Информация:',
    'status.info1': '• Код заявления отправлен по электронной почте',
    'status.info2': '• Стандартная э-виза обрабатывается в течение 3 рабочих дней',
    'status.info3': '• Срочная э-виза обрабатывается в течение 3 часов',
    'status.info4': '• Обновления статуса отправляются по электронной почте',
    'status.applicationDetails': 'Детали Заявления',
    'status.processing': 'Обработка',
    'status.applicationCode': 'Код Заявления:',
    'status.submittedDate': 'Дата Подачи:',
    'status.estimatedCompletion': 'Ожидаемое Завершение:',
    'status.country': 'Страна:',
    'status.noteTitle': 'Примечание:',
    'status.noteText': 'Ваше заявление в настоящее время обрабатывается. Когда э-виза будет готова, вы получите уведомление по электронной почте, и э-виза будет отправлена в виде PDF-файла.',
    'status.nextStepsTitle': 'Следующие шаги:',
    'status.nextStep1': '✓ Проверьте свою электронную почту (включая папку спама)',
    'status.nextStep2': '✓ Загрузите PDF-файл, когда э-виза будет готова',
    'status.nextStep3': '✓ Распечатайте э-визу',
    'status.nextStep4': '✓ Предъявите её на границе вместе с паспортом',
    'status.newQuery': 'Новый Запрос',
    'status.backToHomePage': 'Вернуться на Главную',
    'status.pleaseEnterCode': 'Пожалуйста, введите код заявления',
    'status.mockCountry': 'Турция',
    'status.mockApplicant': 'Заявитель',
    'status.otherNames': 'Другие имена',
    'status.reason': 'Причина',
    'status.pdfUrl': 'PDF',
    'status.applicantName': 'Заявитель',
    'status.amount': 'Сумма',
    'status.startingDate': 'Дата начала визы',
    'status.loading': 'Загрузка...',
    'status.notFound': 'Данные не найдены',
    'status.note.pending': 'Ваша заявка находится на рассмотрении',
    'status.note.approved': 'Ваша заявка принята к исполнению',
    'status.pdf': 'Визовый документ',
    'status.download': 'Скачать',
    'faq.title': 'Часто задаваемые вопросы',

    'faq.processingTime_q': 'Сколько времени занимает оформление электронной визы?',
    'faq.processingTime_a': 'Стандартная электронная виза оформляется в течение 3 рабочих дней, срочная — в течение 3-5 часов.',

    'faq.fee_q': 'Сколько стоит виза?',
    'faq.fee_a': 'Стоимость стандартной электронной визы составляет 45 долларов США, срочной — 85 долларов США.',

    'faq.eligibleCountries_q': 'Граждане каких стран могут получить электронную визу?',
    'faq.eligibleCountries_a': 'Граждане более чем 95 стран могут подать заявку на электронную визу.',

    'faq.validity_q': 'На какой срок действует электронная виза?',
    'faq.validity_a': 'Электронная виза действительна в течение 90 дней и позволяет находиться в стране до 30 дней.',

    'faq.documents_q': 'Какие документы необходимы?',
    'faq.documents_a': 'Требуется сканированная копия паспорта и фотография паспортного формата.',

    'faq.payment_q': 'Какие способы оплаты принимаются?',
    'faq.payment_a': 'Принимаются Visa, MasterCard и другие международные платежные карты.',


  },
  zh: {
    // Header
    'header.title': '电子签证',
    'header.subtitle': '官方门户',
    'header.home': '首页',
    'header.services': '服务',
    'header.about': '关于我们',
    'header.contact': '联系我们',

    // Hero Section
    'hero.standardVisa': '标准电子签证',
    'hero.urgentVisa': '紧急电子签证',
    'hero.title': '欢迎来到电子签证门户',
    'hero.subtitle': '以简单安全的方式在线申请阿塞拜疆共和国签证',
    'hero.apply': '立即申请',
    'hero.checkStatus': '查看状态',

    // Process Steps
    'process.title': '阿塞拜疆电子签证',
    'process.subtitle': '快速、便捷，3步完成',
    'process.step1.title': '处理时间',
    'process.step1.desc': '请选择标准处理（1–3 个工作日）或加急处理（3–5 小时）',
    'process.step2.title': '付款',
    'process.step2.desc': '通过安全支付系统支付签证费用',
    'process.step3.title': '获取',
    'process.step3.desc': '通过电子邮件接收并下载您的电子签证',

    // Footer
    'footer.title': '电子签证门户',
    'footer.description': '电子签证门户',
    'footer.services': '服务',
    'footer.touristVisa': '旅游签证',
    'footer.businessVisa': '商务签证',
    'footer.transitVisa': '过境签证',
    'footer.support': '支持',
    'footer.faq': '常见问题',
    'footer.contact': '联系我们',
    'footer.techSupport': '技术支持',
    'footer.legal': '法律',
    'footer.privacy': '隐私政策',
    'footer.terms': '使用条款',
    'footer.legislation': '立法',
    'footer.copyright': '2025。保留所有权利。',

    // Application Form
    'app.backToHome': '返回首页',
    'app.title': '电子签证申请',
    'app.step1': '单次入境签证申请',
    'app.step2': '国籍',
    'app.step3': '入境日期',
    'app.step4': '个人信息',
    'app.step5': '邮箱验证',
    'app.step6': '审核信息',
    'app.step7': '付款',
    'app.back': '返回',
    'app.next': '下一步',
    'app.pay': '立即付款',

    // Notice
    'notice.title': '注意！',
    'notice.text1': '请确保选择签发您旅行证件的国家。',
    'notice.text2': '选择与您将用于旅行的护照相对应的国家。',
    'notice.text3': '如果旅行证件的国家与电子签证中的国家不同，电子签证将被视为无效。',
    'notice.text4': '建议具有难民身份的人员联系阿塞拜疆共和国的外交使团和领事馆申请签证。',

    // Contact Page
    'contact.title': '联系我们',
    'contact.subtitle': '有问题或建议？请与我们联系',
    'contact.messageType': '消息类型',
    'contact.selectMessageType': '选择类型',
    'contact.type.complaint': '投诉',
    'contact.type.inquiry': '咨询',
    'contact.type.help': '帮助',
    'contact.type.suggestion': '建议',
    'contact.type.refund': '退款申请',
    'contact.firstName': '名字',
    'contact.lastName': '姓氏',
    'contact.email': '电子邮箱',
    'contact.country': '护照所属国家',
    'contact.selectCountry': '选择国家',
    'contact.message': '消息内容',
    'contact.messagePlaceholder': '在此输入您的消息...',
    'contact.messageLength': '字符数量',
    'contact.send': '发送',
    'contact.sending': '发送中…',
    'contact.error.messageType': '请选择消息类型',
    'contact.error.firstName': '请输入名字',
    'contact.error.lastName': '请输入姓氏',
    'contact.error.email': '请输入电子邮箱',
    'contact.error.emailInvalid': '请输入有效的电子邮箱地址',
    'contact.error.country': '请选择国家',
    'contact.error.messageText': '请输入消息内容',
    'contact.error.messageTextShort': '消息内容至少需要 10 个字符',
    'contact.error.title': '发生错误',
    'contact.error.message': '消息未能发送。请稍后重试。',
    'contact.success.title': '消息已发送',
    'contact.success.message': '您的消息已成功发送，我们将尽快与您联系。',

    //app
    backButton: "返回主页",
    attention: "注意！",
    attentionText1: `请选择签发您旅行证件的国家。

请根据用于旅行的护照选择国家。

如果旅行证件的签发国家与电子签证上所示的国家不一致，电子签证将被视为无效。

建议具有难民身份的人员向阿塞拜疆共和国的外交使团和领事馆申请签证。`,
    attentionText2: `请在相关栏位填写您计划进入阿塞拜疆的日期以及访问目的。

请注意，电子签证的有效期为90天，停留期限不得超过30天。`,
    attentionText3: `您所提供的信息必须与护照上的信息完全一致，否则电子签证将被视为无效。

如果在团体申请中，其中一人被拒绝获得电子签证，则与该被拒绝人员的旅行证件相关联的所有其他人员的申请也将被一并拒绝。`,
    attentionText4: `在某些情况下，验证邮件可能会被系统自动识别为“垃圾邮件”并发送到相应的文件夹。

如果您未收到确认邮件，请在发送新的请求之前先检查垃圾邮件文件夹。`,
    countryWarning: `请输入您在阿塞拜疆共和国停留期间的完整且正确的地址。否则，您的电子签证申请将被拒绝。`,
    eVisaTitle: "电子签证申请",
    eVisaSubtitle: "申请前往阿塞拜疆共和国的电子签证",
    basicInfo: "基本信息",
    country: "国家",
    travelDocument: "旅行证件",
    purpose: "旅行目的",
    processingType: "处理类型",
    standard: "标准",
    standardTime: "1-3 个工作日",
    urgent: "加急",
    urgentTime: "3-5 小时",
    startingDate: "电子签证开始日期",
    personalInfo: "个人信息",
    lastName: "姓氏",
    otherNames: "其他姓名",
    dob: "出生日期",
    countryOfBirth: "出生国家",
    placeOfBirth: "出生地",
    sex: "性别",
    male: "男",
    female: "女",
    occupation: "职业",
    phoneNumber: "电话号码",
    permanentAddress: "永久地址",
    email: "电子邮件",
    passportInfo: "护照信息",
    passportNumber: "护照号码",
    passportIssueDate: "护照签发日期",
    passportExpirationDate: "护照到期日期",
    residenceInAzerbaijan: "在阿塞拜疆的居住地址",
    passportCopy: "护照副本（仅 JPG）",
    fileSelect: "选择文件",
    fileUploading: "上传中...",
    terms: `我已阅读并接受条款`,
    submitButton: "提交申请并支付",
    captchaTitle: "安全检查",
    captchaPlaceholder: "输入图片中的文字",
    captchaRefresh: "刷新",
    captchaVerify: "确认",
    close: "关闭",
    acceptTerms: "我接受条款",
    note: "注意：电子签证的发放条件可在任何时间变更，无需事先通知。",
    selectCountry: "选择国家",
    selectDocumentType: "选择证件类型",
    selectPurpose: "选择目的",
    processingTimeAndDate: "处理时间和日期",
    visaFee: "签证费",
    serviceFee: "服务费",
    totalAmount: "总金额",
    selectSex: "选择性别",
    selectOccupation: "选择职业",
    jpgOnlyMax5MB: "仅限 JPG，最大 5MB",
    acceptTermslaw: "您必须接受条款才能继续申请",
    title: "ASAN签证条款",
    subtitle: "电子签证签发条件",
    description: "通过系统颁发和使用电子签证须遵守以下条件：",

    term1: "电子签证仅发放给阿塞拜疆外交部批准的国家公民和常住无国籍人士；",
    term2: "拥有双重或多重国籍的外国人必须选择用于申请的旅行证件对应的国籍；",
    term3: "外国人必须至少在抵达前3个工作日或3小时申请；",
    term4: "旅行证件有效期必须比电子签证到期日长至少3个月；",
    term5: "标准签证3个工作日内发放，紧急签证3小时内；",
    term6: "标准签证开始日期为申请后至少3个工作日；",
    term7: "申请人对数据和付款准确性负责；",
    term8: "电子邮件必须正确用于通知；",
    term9: "信息或付款不完整将被拒绝；",
    term10: "护照照片不清晰将被拒绝；",
    term11: "根据移民法，签证可能被拒绝或取消；",
    term12: "拒签原因将发送至电子邮件；",
    term13: "拒签后可通过使馆重新申请；",
    term14: "拒签付款不退；",
    term15: "电子签证须打印并与护照一起出示；",
    term16: "停留时间不能超过30天；",
    term17: "逗留超过15天需登记；",
    term18: "未登记可能承担责任；",
    term19: "电子签证是初步许可，可能仍被拒绝入境；",
    term20: "电子签证不允许有偿工作；",
    term21: "暂住和工作需另行许可；",
    term22: "记者需取得认证；",
    term23: "过期签证无效；",
    term24: "离境后可申请新签证；",
    term25: "无有效证件不能入境；",
    term26: "伪造文件承担法律责任；",
    term27: "如遇技术或付款问题，请联系签证支持邮箱。",
    occupation1: "工程师",
    occupation2: "医生",
    occupation3: "教师",
    occupation4: "学生",
    occupation5: "商人",
    occupation6: "退休人员",
    occupation7: "其他",
    time: "时间",
    process: "处理中...",
    delete: "删除",
    titleDate: "您的电子签证有效期：",
    start: "开始",
    end: "结束",
    noteDate: "有效期为90天。您的停留时间不能超过30天。",

    //about
    aboutTitle: "关于我们",
    whyChooseUs: "为什么选择我们？",
    missionTitle: "我们的使命",
    contactTitle: "联系方式",

    missionDesc:
      "向世界打开阿塞拜疆的大门，让国际游客了解我们国家丰富的文化、历史和自然风光。",

    missionItem1: "透明且简单的流程",
    missionItem2: "高质量服务",
    missionItem3: "现代技术",
professionalAdviceTitle: "获取专业建议",
professionalAdviceText: "如有任何问题，请通过 WhatsApp 联系我们",
contactWhatsApp: "通过 WhatsApp 联系我们",

    title1: "安全性",
    desc1: "您的所有数据均按照高安全标准进行保护",

    title2: "快速处理",
    desc2: "在 24–72 小时内获得签证申请结果",

    title3: "在线服务",
    desc3: "随时随地在线提交申请",

    title4: "专业支持",
    desc4: "全天候客户服务和技术支持",

    officialConfirmationTitle: "官方确认",
    officialConfirmationDesc: "由阿塞拜疆共和国外交部确认的官方签证发放",

    addressTitle: "地址",
    "address": "阿塞拜疆 巴库\nTime 商务中心\n第6层",

    contactInfoTitle: "联系方式",

    //Success
    'success.commissionFree': '免手续费',
    'success.successfulTransfer': '转账成功',
    "failedTransfer": "转账失败",
    'success.toNumber': '至',
    'success.receipt': '收据',
    'success.backToHome': '返回首页',

    'receipt.title': '付款收据',
    'receipt.details': '交易详情',
    'receipt.number': '收据编号',
    'receipt.date': '交易日期',
    'receipt.paidByCard': '银行卡支付',
    'receipt.category': '类别',
    'receipt.online': '在线',
    'receipt.description': '说明',
    'receipt.status': '状态',
    'receipt.successful': '成功',
    'receipt.close': '关闭',

    'receipt.applicationCode': '您的申请编号',
    'receipt.saveCode': '请保存此编号！您将使用它来查询申请状态。',
    'receipt.nextSteps': '下一步：',
    'receipt.visaReady': '电子签证将在 {time} 内准备完成',
    'receipt.emailNotification': '准备完成后，您将收到电子邮件通知',
    'receipt.checkStatus': '您可以随时使用申请编号查询状态',
    'receipt.transaction': '操作代码',
    'payment.loading': "正在检查支付…",

    // Status Check
    'status.backToHome': '返回首页',
    'status.title': '状态查询',
    'status.subtitle': '查询您的申请状态',
    'status.enterCodeTitle': '输入您的申请代码',
    'status.enterCodeDesc': '输入您提交申请后收到的代码。此代码已发送至您的电子邮件地址。',
    'status.codeLabel': '您的申请代码',
    'status.codePlaceholder': 'XXXXXXX',
    'status.codeExample': '示例：ABC1234',
    'status.checkButton': '查询状态',
    'status.infoTitle': '信息：',
    'status.info1': '• 申请代码已通过电子邮件发送',
    'status.info2': '• 标准电子签证在3个工作日内处理',
    'status.info3': '• 紧急电子签证在3小时内处理',
    'status.info4': '• 状态更新通过电子邮件发送',
    'status.applicationDetails': '申请详情',
    'status.processing': '处理中',
    'status.applicationCode': '申请代码：',
    'status.submittedDate': '提交日期：',
    'status.estimatedCompletion': '预计完成：',
    'status.country': '国家：',
    'status.noteTitle': '注意：',
    'status.noteText': '您的申请目前正在处理中。当电子签证准备好时，您将通过电子邮件收到通知，电子签证将以PDF文件形式发送。',
    'status.nextStepsTitle': '下一步：',
    'status.nextStep1': '✓ 检查您的电子邮件（包括垃圾邮件文件夹）',
    'status.nextStep2': '✓ 电子签证准备好后下载PDF文件',
    'status.nextStep3': '✓ 打印电子签证',
    'status.nextStep4': '✓ 在边境与护照一起出示',
    'status.newQuery': '新查询',
    'status.backToHomePage': '返回首页',
    'status.pleaseEnterCode': '请输入您的申请代码',
    'status.mockCountry': '土耳其',
    'status.mockApplicant': '申请人',
    'status.otherNames': '其他姓名',
    'status.reason': '原因',
    'status.pdfUrl': 'PDF',
    'status.applicantName': '申请人',
    'status.amount': '金额',
    'status.startingDate': '签证开始日期',
    'status.loading': '加载中...',
    'status.notFound': '未找到数据',
    'status.note.pending': '您的申请正在审核中',
    'status.note.approved': '您的申请已获批准并进入处理阶段',
    'status.pdf': '签证文件',
    'status.download': '下载',
    'faq.title': '常见问题',

    'faq.processingTime_q': '电子签证需要多长时间办理？',
    'faq.processingTime_a': '普通电子签证需 3 个工作日办理，加急电子签证可在 3-5 小时内完成。',

    'faq.fee_q': '签证费用是多少？',
    'faq.fee_a': '普通电子签证费用为 45 美元，加急电子签证费用为 85 美元。',

    'faq.eligibleCountries_q': '哪些国家的公民可以申请电子签证？',
    'faq.eligibleCountries_a': '超过 95 个国家的公民可以申请电子签证。',

    'faq.validity_q': '电子签证的有效期是多久？',
    'faq.validity_a': '电子签证有效期为 90 天，允许最多停留 30 天。',

    'faq.documents_q': '需要哪些文件？',
    'faq.documents_a': '需要护照扫描件和一张证件照片。',

    'faq.payment_q': '接受哪些付款方式？',
    'faq.payment_a': '接受 Visa、MasterCard 及其他国际信用卡。',




  }
};





import useApi from "../hooks/useApi";
import { API_ENDPOINTS } from "../utils/constants";


// -------- CONTEXT TYPE --------
interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
  languages: any[];
  getLanguages: () => Promise<any>;
}

// -------- PROVIDER PROPS --------
interface LanguageProviderProps {
  children: ReactNode;
}

// Context
export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// -------- PROVIDER --------
export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    return (localStorage.getItem(STORAGE_KEYS.LANGUAGE) as Language) || "en";
  });


  const [languages, setLanguages] = useState<any[]>([]);

  const { get } = useApi();

  const setLanguage = (language: string) => {
    const lang = language as Language;
    setCurrentLanguage(lang);
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
    window.dispatchEvent(new Event("storage"));
  };


  // const t = (key: string): string => {
  //   return translations[currentLanguage][key] || key;
  // };

  type Lang = keyof typeof translations;
  type TranslationKey = keyof typeof translations[Lang];

  const t = (key: TranslationKey): string => {
    return translations[currentLanguage][key] || key;
  };

  // API → GET LANGUAGES
  const getLanguages = async (): Promise<any> => {
    try {
      const response = await get(API_ENDPOINTS.LANGUAGE.GET_LANGUAGE);

      if (response?.data) {
        setLanguages(response.data);
      }
      return response?.data;
    } catch (err) {
      console.error("Language GET error:", err);
      return null;
    }
  };


  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        setCurrentLanguage,
        setLanguage,
        t,
        languages,
        getLanguages
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// -------- HOOK --------
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};



