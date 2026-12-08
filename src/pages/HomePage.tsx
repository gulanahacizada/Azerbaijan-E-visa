import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, HelpCircle } from "lucide-react";
import LanguageSelector from "./../components/LanguageSelector";
import Footer from "../components/Footer";
import "./HomePage.css";
import { useLanguage } from "../contexts/LanguageContext";
import Header from "../components/Header";
import { Helmet } from "react-helmet";
import { META_TAGS } from "../utils/constants";
import FaqSchema from "../components/FaqSchema";

export default function HomePage() {
  const navigate = useNavigate();
  const { t, setLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState(
    localStorage.getItem("language") || "en"
  );

  useEffect(() => {
    const handleStorageChange = () => {
      const lang = localStorage.getItem("language");
      setCurrentLanguage(lang);
    };

    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const openApplicationPage = () => {
    navigate("/application");
  };

  const openStatusPage = () => {
    navigate("/status");
  };

  const onHomeClick = () => {
    navigate("/");
    setIsMenuOpen(false);
  };

  return (
    <div className="h-screen flex flex-col">
      <Helmet>
        <link rel="canonical" href={META_TAGS.HOMEPAGE.CANONICAL} />
        <title>{META_TAGS.HOMEPAGE.TITLE}</title>
        <meta name="description" content={META_TAGS.HOMEPAGE.DESCRIPTION} />
        <meta name="keywords" content={META_TAGS.HOMEPAGE.KEYWORDS} />
        <meta name="robots" content="index, follow"/>
        <meta name="google" content="ai-train=no, search=yes" />
        {/* Open Graph meta tags for social media sharing (Facebook, LinkedIn, etc.) */}
        <meta property="og:title" content={META_TAGS.HOMEPAGE.OG_TITLE} /> {/* The title that appears when the page is shared on social media */}
        <meta property="og:description" content={META_TAGS.HOMEPAGE.OG_DESCRIPTION} /> {/* Description for social media previews */}
        <meta property="og:image" content={META_TAGS.HOMEPAGE.OG_IMAGE} /> {/* Image that appears in social media previews */}
        <meta property="og:url" content={META_TAGS.HOMEPAGE.CANONICAL} />
        <meta property="og:site_name" content="E-Visa Azerbaijan" />
        {/* Twitter Card meta tags for Twitter sharing */}
        <meta name="twitter:card" content="summary_large_image" /> {/* Type of Twitter card: summary_large_image shows a large image */}
        <meta name="twitter:title" content={META_TAGS.HOMEPAGE.TWITTER_TITLE} /> {/* Title for Twitter shares */}
        <meta name="twitter:description" content={META_TAGS.HOMEPAGE.TWITTER_DESCRIPTION} /> {/* Description for Twitter shares */}
        <meta name="twitter:image:alt" content="Azerbaijan e-Visa logo" />
      </Helmet>
      <Header onHomeClick={() => navigate('/')} />

      <main className="flex-1 flex flex-col ">
        <section
          id="home"
          className="flex-1 flex flex-col hero-content text-white"
        >
         <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
Apply for Azerbaijan E-Visa Online with our official portal. Our platform allows travelers from around the world to quickly and securely apply for an Azerbaijan electronic visa.
</p>

<p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
We provide step-by-step guidance to ensure your application is completed accurately, including required documents, eligibility criteria, processing time, and payment options.
</p>

<p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
Whether you are visiting for tourism, business, or other purposes, our portal simplifies the process and ensures compliance with Azerbaijan's visa regulations. Enjoy a fast and hassle-free application process, with clear instructions and 24/7 support.
</p>

<p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
Our official portal is trusted by travelers worldwide and offers the safest and most reliable way to obtain an Azerbaijan e-Visa. Learn about different visa types, validity, fees, and frequently asked questions. The Azerbaijan E-Visa system is designed to facilitate international travel while maintaining security and efficiency.
</p>

<p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
Apply online from the comfort of your home and receive your visa electronically without visiting an embassy. Our portal also provides guidance for troubleshooting common issues, understanding entry requirements, and ensuring your travel plans are smooth. Optimize your travel experience by using our official Azerbaijan e-Visa portal, which ensures your visa is processed quickly and correctly. Secure your electronic visa today and enjoy a seamless journey to Azerbaijan.
</p>


          <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-3 py-24">

            <div className="text-center mb-3 sm:mb-4 md:mb-6 lg:mb-8">
              <h2 className="text-2xl md:text-4xl sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-6 max-w-2xl mx-auto px-2">
                {t("hero.subtitle")}
              </h2>

              <div className="flex justify-center gap-2 sm:gap-3 flex-wrap pt-3">
                <button
                  onClick={openApplicationPage}
                  className="bg-white text-blue-600 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded-md font-semibold text-s sm:text-md md:text-base hover:bg-gray-100 transition-colors"
                >
                  {t("hero.apply")}
                </button>

                <button
                  onClick={openStatusPage}
                  className="border-2 border-white px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded-md font-semibold text-s sm:text-md md:text-base hover:bg-white/10 transition-colors"
                >
                  {t("hero.checkStatus")}
                </button>
              </div>
            </div>

            <div className="w-full">
              <div className="text-center pt-12 mb-8">
                <p className="text-xl sm:text-md md:text-base lg:text-lg xl:text-xl font-bold">
                  {t("process.subtitle")}
                </p>
              </div>


              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 md:gap-4 lg:gap-6">

                {/* STEP 1 */}
                <div className="text-center p-1.5 sm:p-2 md:p-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full mx-auto mb-1.5 sm:mb-2 md:mb-3 flex items-center justify-center bg-teal-500 text-white font-bold text-xs sm:text-sm md:text-base">
                    #1
                  </div>

                  <h3 className="text-lg md:text-base lg:text-lg text-white font-semibold mb-0.5 sm:mb-1 md:mb-1.5">
                    {t("process.step1.title")}
                  </h3>

                  <p className="text-[16px] sm:text-xs md:text-md lg:text-base text-white/90 leading-tight px-1 sm:px-2 md:px-3">
                    {t("process.step1.desc")}
                  </p>
                </div>

                {/* STEP 2 */}
                <div className="text-center p-1.5 sm:p-2 md:p-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full mx-auto mb-1.5 sm:mb-2 md:mb-3 flex items-center justify-center bg-teal-500 text-white font-bold text-xs sm:text-sm md:text-base">
                    #2
                  </div>

                  <h3 className="text-lg md:text-base lg:text-lg text-white font-semibold mb-0.5 sm:mb-1 md:mb-1.5">
                    {t("process.step2.title")}
                  </h3>

                  <p className="text-[16px] sm:text-xs md:text-md lg:text-base text-white/90 leading-tight px-1 sm:px-2 md:px-3">
                    {t("process.step2.desc")}
                  </p>
                </div>

                {/* STEP 3 */}
                <div className="text-center p-1.5 sm:p-2 md:p-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full mx-auto mb-1.5 sm:mb-2 md:mb-3 flex items-center justify-center bg-teal-500 text-white font-bold text-xs sm:text-sm md:text-base">
                    #3
                  </div>

                  <h3 className="text-lg md:text-base lg:text-lg text-white font-semibold mb-0.5 sm:mb-1 md:mb-1.5">
                    {t("process.step3.title")}
                  </h3>

                  <p className="text-[16px] sm:text-xs md:text-md lg:text-base text-white/90 leading-tight px-1 sm:px-2 md:px-3">
                    {t("process.step3.desc")}
                  </p>
                </div>

              </div>

            </div>
            <div className="mt-20">
              <div className="text-center mb-16 space-y-4 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl">
                  {currentLanguage === "az" && "Tez-tez verilən suallar"}
                  {currentLanguage === "en" && "Frequently Asked Questions"}
                  {currentLanguage === "ru" && "Часто задаваемые вопросы"}
                  {currentLanguage === "zh" && "常见问题"}
                </h2>
              </div>

              <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

                  {/* FAQ 1 */}
                  <div className="group">
                    <div className={`relative rounded-xl transition-all duration-300 overflow-hidden border-2 ${openFaqIndex === 0
                      ? "border-cyan-400 bg-gradient-to-br from-cyan-50/70 to-blue-50/70 shadow-xl shadow-cyan-500/20"
                      : "border-slate-200 bg-white/70 shadow-md hover:shadow-lg hover:border-cyan-300"
                      }`}>
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === 0 ? null : 0)}
                        className="w-full text-left px-4 py-3 flex justify-between gap-3"
                      >
                        <h3 className="text-lg font-bold text-black">
                          {currentLanguage === "az" && "Elektron viza nə qədər vaxtda hazır olur?"}
                          {currentLanguage === "en" && "How long does it take to process an e-visa?"}
                          {currentLanguage === "ru" && "Сколько времени занимает оформление электронной визы?"}
                          {currentLanguage === "zh" && "电子签证需要多长时间办理？"}
                        </h3>
                        <ChevronDown className={`w-5 h-5 text-black transition ${openFaqIndex === 0 ? "rotate-180" : ""}`} />
                      </button>
                      {openFaqIndex === 0 && (
                        <div className="px-4 pb-4 text-black">
                          <p>
                            {currentLanguage === "az" && "Standart elektron viza adətən 3 iş günü ərzində hazırlanır. Təcili elektron viza isə 3-5 saat ərzində verilir. Bütün müraciət prosesi onlayn şəkildə aparılır və səfirliyə getməyə ehtiyac yoxdur."}
                            {currentLanguage === "en" && "A standard electronic visa is usually processed within 3 working days. An urgent e-visa can be issued within 3-5 hours. The entire application process is completed online without visiting an embassy."}
                            {currentLanguage === "ru" && "Стандартная электронная виза оформляется в течение 3 рабочих дней. Срочная электронная виза может быть выдана в течение 3-5 часов. Весь процесс подачи заявки осуществляется онлайн."}
                            {currentLanguage === "zh" && "标准电子签证通常在3个工作日内完成。加急电子签证可在3-5小时内签发。整个申请流程均在线完成，无需前往使领馆。"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* FAQ 2 */}
                  <div className="group">
                    <div className={`relative rounded-xl transition-all duration-300 overflow-hidden border-2 ${openFaqIndex === 1
                      ? "border-cyan-400 bg-gradient-to-br from-cyan-50/70 to-blue-50/70 shadow-xl shadow-cyan-500/20"
                      : "border-slate-200 bg-white/70 shadow-md hover:shadow-lg hover:border-cyan-300"
                      }`}>
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === 1 ? null : 1)}
                        className="w-full text-left px-4 py-3 flex justify-between gap-3"
                      >
                        <h3 className="text-lg font-bold text-black">
                          {currentLanguage === "az" && "Viza haqqı nə qədərdir?"}
                          {currentLanguage === "en" && "What is the visa fee?"}
                          {currentLanguage === "ru" && "Сколько стоит виза?"}
                          {currentLanguage === "zh" && "签证费用是多少？"}
                        </h3>
                        <ChevronDown className={`w-5 h-5 text-black transition ${openFaqIndex === 1 ? "rotate-180" : ""}`} />
                      </button>
                      {openFaqIndex === 1 && (
                        <div className="px-4 pb-4 text-black">
                          <p>
                            {currentLanguage === "az" && "Standart elektron viza 45 USD, təcili elektron viza isə 85 USD təşkil edir."}
                            {currentLanguage === "en" && "A standard electronic visa costs 45 USD, while an urgent e-visa costs 85 USD."}
                            {currentLanguage === "ru" && "Стандартная электронная виза стоит 45 долларов США, срочная — 85 долларов США."}
                            {currentLanguage === "zh" && "标准电子签证费用为45美元，加急电子签证费用为85美元。"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* FAQ 3 */}
                  <div className="group">
                    <div className={`relative rounded-xl transition-all duration-300 overflow-hidden border-2 ${openFaqIndex === 2
                      ? "border-cyan-400 bg-gradient-to-br from-cyan-50/70 to-blue-50/70 shadow-xl shadow-cyan-500/20"
                      : "border-slate-200 bg-white/70 shadow-md hover:shadow-lg hover:border-cyan-300"
                      }`}>
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === 2 ? null : 2)}
                        className="w-full text-left px-4 py-3 flex justify-between gap-3"
                      >
                        <h3 className="text-lg font-bold text-black">
                          {currentLanguage === "az" && "Hansı ölkələrin vətəndaşları elektron viza ala bilər?"}
                          {currentLanguage === "en" && "Which countries' citizens can apply for an e-visa?"}
                          {currentLanguage === "ru" && "Граждане каких стран могут подать заявку на электронную визу?"}
                          {currentLanguage === "zh" && "哪些国家的公民可以申请电子签证？"}
                        </h3>
                        <ChevronDown className={`w-5 h-5 text-black transition ${openFaqIndex === 2 ? "rotate-180" : ""}`} />
                      </button>
                      {openFaqIndex === 2 && (
                        <div className="px-4 pb-4 text-black">
                          <p>
                            {currentLanguage === "az" && "95-dən çox ölkənin vətəndaşları elektron viza üçün müraciət edə bilər."}
                            {currentLanguage === "en" && "Citizens of more than 95 countries can apply for an electronic visa."}
                            {currentLanguage === "ru" && "Граждане более 95 стран могут подать заявку на электронную визу."}
                            {currentLanguage === "zh" && "超过95个国家的公民可以申请电子签证。"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* FAQ 4 */}
                  <div className="group">
                    <div className={`relative rounded-xl transition-all duration-300 overflow-hidden border-2 ${openFaqIndex === 3
                      ? "border-cyan-400 bg-gradient-to-br from-cyan-50/70 to-blue-50/70 shadow-xl shadow-cyan-500/20"
                      : "border-slate-200 bg-white/70 shadow-md hover:shadow-lg hover:border-cyan-300"
                      }`}>
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === 3 ? null : 3)}
                        className="w-full text-left px-4 py-3 flex justify-between gap-3"
                      >
                        <h3 className="text-lg font-bold text-black">
                          {currentLanguage === "az" && "Elektron viza neçə müddətə etibarlıdır?"}
                          {currentLanguage === "en" && "How long is an e-visa valid?"}
                          {currentLanguage === "ru" && "На какой срок действительна электронная виза?"}
                          {currentLanguage === "zh" && "电子签证有效期多久？"}
                        </h3>
                        <ChevronDown className={`w-5 h-5 text-black transition ${openFaqIndex === 3 ? "rotate-180" : ""}`} />
                      </button>
                      {openFaqIndex === 3 && (
                        <div className="px-4 pb-4 text-black">
                          <p>
                            {currentLanguage === "az" && "Elektron viza 90 gün müddətinə etibarlıdır və 30 günlük qalma icazəsi verir."}
                            {currentLanguage === "en" && "An electronic visa is valid for 90 days and grants a 30-day stay."}
                            {currentLanguage === "ru" && "Электронная виза действительна в течение 90 дней и предоставляет разрешение на пребывание на 30 дней."}
                            {currentLanguage === "zh" && "电子签证有效期为90天，可停留30天。"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* FAQ 5 */}
                  <div className="group">
                    <div className={`relative rounded-xl transition-all duration-300 overflow-hidden border-2 ${openFaqIndex === 4
                      ? "border-cyan-400 bg-gradient-to-br from-cyan-50/70 to-blue-50/70 shadow-xl shadow-cyan-500/20"
                      : "border-slate-200 bg-white/70 shadow-md hover:shadow-lg hover:border-cyan-300"
                      }`}>
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === 4 ? null : 4)}
                        className="w-full text-left px-4 py-3 flex justify-between gap-3"
                      >
                        <h3 className="text-lg font-bold text-black">
                          {currentLanguage === "az" && "Hansı sənədlər lazımdır?"}
                          {currentLanguage === "en" && "What documents are required?"}
                          {currentLanguage === "ru" && "Какие документы необходимы?"}
                          {currentLanguage === "zh" && "需要哪些文件？"}
                        </h3>
                        <ChevronDown className={`w-5 h-5 text-black transition ${openFaqIndex === 4 ? "rotate-180" : ""}`} />
                      </button>
                      {openFaqIndex === 4 && (
                        <div className="px-4 pb-4 text-black">
                          <p>
                            {currentLanguage === "az" && "Pasportun skan edilmiş surəti və rəngli fotoşəkil lazımdır."}
                            {currentLanguage === "en" && "A scanned copy of your passport and a color photograph are required."}
                            {currentLanguage === "ru" && "Требуется скан паспорта и цветная фотография."}
                            {currentLanguage === "zh" && "需要护照扫描件和彩色照片。"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* FAQ 6 */}
                  <div className="group">
                    <div className={`relative rounded-xl transition-all duration-300 overflow-hidden border-2 ${openFaqIndex === 5
                      ? "border-cyan-400 bg-gradient-to-br from-cyan-50/70 to-blue-50/70 shadow-xl shadow-cyan-500/20"
                      : "border-slate-200 bg-white/70 shadow-md hover:shadow-lg hover:border-cyan-300"
                      }`}>
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === 5 ? null : 5)}
                        className="w-full text-left px-4 py-3 flex justify-between gap-3"
                      >
                        <h3 className="text-lg font-bold text-black">
                          {currentLanguage === "az" && "Ödəniş üsulları hansılardır?"}
                          {currentLanguage === "en" && "What payment methods are accepted?"}
                          {currentLanguage === "ru" && "Какие способы оплаты принимаются?"}
                          {currentLanguage === "zh" && "接受哪些付款方式？"}
                        </h3>
                        <ChevronDown className={`w-5 h-5 text-black transition ${openFaqIndex === 5 ? "rotate-180" : ""}`} />
                      </button>
                      {openFaqIndex === 5 && (
                        <div className="px-4 pb-4 text-black">
                          <p>
                            {currentLanguage === "az" && "Visa, MasterCard və digər beynəlxalq ödəniş kartları qəbul edilir."}
                            {currentLanguage === "en" && "Visa, MasterCard, and other international payment cards are accepted."}
                            {currentLanguage === "ru" && "Принимаются карты Visa, MasterCard и другие международные платежные карты."}
                            {currentLanguage === "zh" && "接受Visa、MasterCard及其他国际支付卡。"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </div>
<FaqSchema currentLanguage={currentLanguage} />




          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
