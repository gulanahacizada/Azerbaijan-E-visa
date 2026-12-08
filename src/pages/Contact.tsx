import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle, AlertCircle, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from '../components/Header';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import { useContact } from "../contexts/ContactContext";
import { Helmet } from "react-helmet";
import { META_TAGS } from "../utils/constants";


const Contact = () => {
  const { t } = useLanguage();
  const { getAllCountries, countries, letterTypes, getAllLetterTypes, createSupportRequest } = useContact();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    messageType: '',
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    messageText: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [selectedType, setSelectedType] = useState<string>("");

  useEffect(() => {
    getAllCountries();
    getAllLetterTypes();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await createSupportRequest({
        letterTypeId: formData.messageType,
        countryId: formData.country,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        message: formData.messageText,
      });

      setSubmitStatus('success');
      setFormData({
        messageType: '',
        firstName: '',
        lastName: '',
        email: '',
        country: '',
        messageText: ''
      });

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Error submitting support request:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.messageType) {
      newErrors.messageType = t('contact.error.messageType');
    }
    if (!formData.firstName.trim()) {
      newErrors.firstName = t('contact.error.firstName');
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = t('contact.error.lastName');
    }
    if (!formData.email.trim()) {
      newErrors.email = t('contact.error.email');
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t('contact.error.emailInvalid');
    }
    if (!formData.country) {
      newErrors.country = t('contact.error.country');
    }
    if (!formData.messageText.trim()) {
      newErrors.messageText = t('contact.error.messageText');
    } else if (formData.messageText.trim().length < 10) {
      newErrors.messageText = t('contact.error.messageTextShort');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };



  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <>
      <Helmet>
        <link rel="canonical" href={META_TAGS.CONTACT.CANONICAL} />
        <title>{META_TAGS.CONTACT.TITLE}</title>
        <meta name="description" content={META_TAGS.CONTACT.DESCRIPTION} />
        <meta name="keywords" content={META_TAGS.CONTACT.KEYWORDS} />
        <meta name="google" content="ai-train=no, search=yes" />
        <meta property="og:url" content={META_TAGS.CONTACT.CANONICAL} />
        <meta property="og:site_name" content="E-Visa Azerbaijan" />
      </Helmet>
      <Header onHomeClick={() => navigate('/')} />

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
            Submit your Azerbaijan E-Visa application online through our secure and reliable platform. Travelers from eligible countries can easily apply for an electronic visa without unnecessary delays.
          </p>

          <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
            Подайте заявку на электронную визу в Азербайджан онлайн через нашу безопасную и надежную платформу. Путешественники из соответствующих стран могут легко оформить электронную визу без лишних задержек.
          </p>

          <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
            Our system guides applicants through each stage of the visa process, explaining eligibility requirements, necessary documentation, application steps, and available payment methods.
          </p>

          <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
            Наша система сопровождает заявителей на каждом этапе визового процесса, разъясняя требования к участию, необходимые документы, этапы подачи заявки и доступные способы оплаты.
          </p>

          <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
            Whether your trip is for tourism, business meetings, or other short-term purposes, our online visa service helps you complete your application in accordance with Azerbaijan immigration rules.
          </p>

          <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
            Независимо от цели поездки — туризм, деловые встречи или другие краткосрочные визиты — наш онлайн-сервис помогает оформить заявку в соответствии с иммиграционными правилами Азербайджана.
          </p>

          <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
            The Azerbaijan electronic visa platform offers detailed information about visa categories, validity periods, processing timelines, service fees, and commonly asked questions by travelers.
          </p>

          <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
            Платформа электронной визы Азербайджана предоставляет подробную информацию о категориях виз, сроках действия, сроках обработки заявок, стоимости услуг и часто задаваемых вопросах.
          </p>

          <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
            Apply digitally from anywhere in the world and receive your approved visa by email, eliminating the need to visit consulates or embassies. Our portal ensures a smooth, efficient, and secure visa experience for your journey to Azerbaijan.
          </p>

          <p className="absolute w-[1px] h-[1px] p-0 m-[-1px] overflow-hidden clip-[rect(0,0,0,0)] whitespace-nowrap border-0">
            Подавайте заявку онлайн из любой точки мира и получайте одобренную визу по электронной почте без посещения консульств или посольств. Наш портал обеспечивает удобный, быстрый и безопасный процесс получения визы для поездки в Азербайджан.
          </p>


          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-8">
              <div className="flex items-center space-x-3 mb-4">
                <Mail className="h-8 w-8" />
                <h1 className="text-3xl font-bold">{t('contact.title')}</h1>
              </div>
              <h2 className="text-blue-100">{t('contact.subtitle')}</h2>
            </div>

            <div className="p-8">
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-green-900">{t('contact.success.title')}</h3>
                    <p className="text-sm text-green-700 mt-1">{t('contact.success.message')}</p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
                  <AlertCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900">{t('contact.error.title')}</h3>
                    <p className="text-sm text-red-700 mt-1">{t('contact.error.message')}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.messageType')} <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.messageType}
                    onChange={(e) => handleChange('messageType', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.messageType ? 'border-red-500' : 'border-gray-300'
                      }`}
                  >
                    <option value="">{t('contact.selectMessageType')}</option>
                    {letterTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.name}
                      </option>
                    ))}
                  </select>

                  {errors.messageType && (
                    <p className="mt-1 text-sm text-red-600">{errors.messageType}</p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.firstName')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleChange('firstName', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.firstName ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.lastName')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleChange('lastName', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.lastName ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.email')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.country')} <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.country}
                    onChange={(e) => handleChange('country', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.country ? 'border-red-500' : 'border-gray-300'
                      }`}
                  >
                    <option value="">{t('contact.selectCountry')}</option>
                    {countries.map(country => (
                      <option key={country.id} value={country.id}>{country.name}</option>
                    ))}
                  </select>
                  {errors.country && (
                    <p className="mt-1 text-sm text-red-600">{errors.country}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.message')} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.messageText}
                    onChange={(e) => handleChange('messageText', e.target.value)}
                    rows={6}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${errors.messageText ? 'border-red-500' : 'border-gray-300'
                      }`}
                    placeholder={t('contact.messagePlaceholder')}
                  />
                  {errors.messageText && (
                    <p className="mt-1 text-sm text-red-600">{errors.messageText}</p>
                  )}
                  <p className="mt-1 text-sm text-gray-500">
                    {t('contact.messageLength')}: {formData.messageText.length}
                  </p>
                </div>

                {/* <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-8 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors ${isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white'
                      }`}
                  >
                    <span>{isSubmitting ? t('contact.sending') : t('contact.send')}</span>
                    <Send className="h-5 w-5" />
                  </button>
                </div> */}

                <div className="flex flex-col sm:flex-row justify-between gap-3">
 

  {/* Send düyməsi */}
  <button
    type="submit"
    disabled={isSubmitting}
    className={`px-8 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors ${
      isSubmitting
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white"
    }`}
  >
    <span>
      {isSubmitting ? t("contact.sending") : t("contact.send")}
    </span>
    <Send className="h-5 w-5" />
  </button>

   {/* WhatsApp düyməsi */}
  <a
    href="https://wa.me/994504613101"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium text-white bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-md hover:shadow-lg"
  >
    <MessageCircle className="h-5 w-5" />
    <span>{t("contactWhatsApp")}</span>
  </a>
</div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
