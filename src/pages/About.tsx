import React, { useState, useEffect } from 'react';
import { Shield, Clock, Globe, Users, Award, CheckCircle, MessageCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAbout } from "../contexts/AboutContext";
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import DOMPurify from "dompurify";


const About = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { about, getAllAbout, contacts } = useAbout();
  const { currentlanguage } = useLanguage();

  useEffect(() => {
    getAllAbout();
  }, []);

  const features = [
    {
      icon: Shield,
      title: t("title1"),
      description: t("desc1")
    },
    {
      icon: Clock,
      title: t("title2"),
      description: t("desc2")
    },
    {
      icon: Globe,
      title: t("title3"),
      description: t("desc3")
    },
    {
      icon: Users,
      title: t("title4"),
      description: t("desc4")
    }
  ];


  return (
    <>
      <Header onHomeClick={() => navigate('/')} />
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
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


          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {t("aboutTitle")}
            </h1>

            {/* <p className="text-xl text-gray-600 max-w-4xl mx-auto break-words whitespace-normal px-4">
              {about.length > 0 ? about[0].content : ""}
            </p> */}

            <div
              className="text-xl text-gray-600 max-w-4xl mx-auto break-words whitespace-normal px-4"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(
                  about.length > 0 ? about[0].content : ""
                )
              }}
            />

          </div>



          {/* Mission Statement */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  {t("missionTitle")}
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  {t("missionDesc")}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                    <span className="text-gray-700">{t("missionItem1")}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                    <span className="text-gray-700">{t("missionItem2")}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                    <span className="text-gray-700">{t("missionItem3")}</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl p-8 text-white">
                  <Award className="h-16 w-16 mb-6" />
                  <h3 className="text-2xl font-bold mb-4">{t("officialConfirmationTitle")}</h3>
                  <p className="text-blue-100">
                    {t("officialConfirmationDesc")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              {t("whyChooseUs")}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {/* Feature 1 */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-r from-blue-500 to-green-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {t("title1")}
                </h3>
                <p className="text-gray-600">
                  {t("desc1")}
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-r from-blue-500 to-green-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {t("title2")}
                </h3>
                <p className="text-gray-600">
                  {t("desc2")}
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-r from-blue-500 to-green-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {t("title3")}
                </h3>
                <p className="text-gray-600">
                  {t("desc3")}
                </p>
              </div>

              {/* Feature 4 */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-r from-blue-500 to-green-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {t("title4")}
                </h3>
                <p className="text-gray-600">
                  {t("desc4")}
                </p>
              </div>

            </div>

          </div>


          {/* Contact Info */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {t("contactTitle")}
            </h2>
            <div className="bg-white rounded-xl p-8 shadow-lg max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">{t("addressTitle")}</h3>
                  <p className="text-gray-600 whitespace-pre-line">
                    {t("address")}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">{t("contactInfoTitle")}</h3>
                  <p className="text-gray-600 ">
                    {contacts.map((item) => (
                      <span key={item.id} className="block">
                        {item.translations?.[0]?.name}: {item.name}
                      </span>
                    ))}
                  </p>

                </div>
              </div>
            </div>
          </div>

       
        </div>
           <section className="mt-10 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{t("professionalAdviceTitle")}</h3>
              <p className="text-gray-600 mb-6">{t("professionalAdviceText")}</p>
              <a 
                href="https://wa.me/994504613101" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-medium hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <MessageCircle className="h-6 w-6" />
                <span className="text-lg">{t("contactWhatsApp")}</span>
              </a>
            </div>
          </div>
        </section>
      </section>
      <Footer />
    </>
  );
};

export default About;