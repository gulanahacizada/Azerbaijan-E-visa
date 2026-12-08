export default function FaqSchema({ currentLanguage }) {
  const faqSchemaData = {
    en: [
      { q: "How long does it take to get an e-visa?", a: "Standard e-visa is issued within 3 business days, while urgent e-visa is issued within 3 hours." },
      { q: "How much does the visa cost?", a: "The standard e-visa fee is 20 USD, and the urgent e-visa fee is 50 USD." },
      { q: "Which countries are eligible for an e-visa?", a: "Citizens of more than 95 countries can apply for an e-visa." },
      { q: "How long is the e-visa valid?", a: "The e-visa is valid for 90 days and allows a stay of up to 30 days." },
      { q: "What documents are required?", a: "A scanned copy of your passport and a passport-sized photo are required." },
      { q: "What payment methods are accepted?", a: "Visa, MasterCard, and other international payment cards are accepted." }
    ],
    ru: [
      { q: "Сколько времени занимает получение электронной визы?", a: "Стандартная электронная виза оформляется в течение 3 рабочих дней, срочная — в течение 3 часов." },
      { q: "Сколько стоит электронная виза?", a: "Стоимость стандартной электронной визы составляет 20 долларов США, срочной — 50 долларов США." },
      { q: "Граждане каких стран могут подать заявку на электронную визу?", a: "Граждане более чем 95 стран могут подать заявку на электронную визу." },
      { q: "Каков срок действия электронной визы?", a: "Электронная виза действительна 90 дней и позволяет находиться в стране до 30 дней." },
      { q: "Какие документы необходимы?", a: "Требуется сканированная копия паспорта и фотография паспортного формата." },
      { q: "Какие способы оплаты принимаются?", a: "Принимаются карты Visa, MasterCard и другие международные платежные карты." }
    ],
    zh: [
      { q: "办理电子签证需要多长时间？", a: "普通电子签证通常在3个工作日内签发，加急电子签证可在3小时内签发。" },
      { q: "电子签证费用是多少？", a: "普通电子签证费用为20美元，加急电子签证费用为50美元。" },
      { q: "哪些国家的公民可以申请电子签证？", a: "来自95多个国家的公民可以申请电子签证。" },
      { q: "电子签证的有效期是多久？", a: "电子签证有效期为90天，允许停留最长30天。" },
      { q: "申请电子签证需要哪些文件？", a: "需要护照扫描件和一张护照尺寸照片。" },
      { q: "支持哪些付款方式？", a: "支持Visa、MasterCard以及其他国际支付卡。" }
    ]
  };

  const faqItems = faqSchemaData[currentLanguage];
  if (!faqItems) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
