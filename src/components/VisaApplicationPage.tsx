import React, { useState, useEffect } from 'react';
import { ArrowLeft, AlertTriangle, Upload, CreditCard, CheckCircle, Copy, FileText, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useVisa } from "../contexts/VisaContext";
import { useNavigate } from 'react-router-dom';
import { useLocation } from "react-router-dom";
import { useRef } from "react";
import Footer from './Footer';
import { Helmet } from "react-helmet";
import { META_TAGS } from "../utils/constants";
import InputMask from "react-input-mask";
import ReceiptPage from './ReceiptPage';

interface VisaApplicationPageProps {
  onBack: () => void;
}

const VisaApplicationPage = ({ onBack }: VisaApplicationPageProps) => {
  const { t } = useLanguage();
  const location = useLocation();
  const { countries, birthCountries, passports, purposes, specialties, uploadImage, deleteImage, getCaptcha, verifyCaptcha, applyVisa, makePayment } = useVisa();
  const [currentLanguage, setCurrentLanguage] = useState(
    localStorage.getItem("language") || "en"
  );
  const [showSuccess, setShowSuccess] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [applicationCode, setApplicationCode] = useState('');
  const [uploadedImage, setUploadedImage] = useState<any>(null);
  const [uploading, setUploading] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);

  const [captchaData, setCaptchaData] = useState<any>(null);
  const [captchaValue, setCaptchaValue] = useState("");

  const [timeLeft, setTimeLeft] = useState(120);
  const [loadingCaptcha, setLoadingCaptcha] = useState(false);
  const [verifyingCaptcha, setVerifyingCaptcha] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);


  const [formData, setFormData] = useState({
    country: '',
    travelDocument: '',
    purposeOfVisit: '',
    processingType: 'standard',
    startingDate: '',
    lastName: '',
    otherNames: '',
    dateOfBirth: '',
    countryOfBirth: '',
    placeOfBirth: '',
    sex: '',
    occupation: '',
    phoneNumber: '',
    permanentAddress: '',
    email: '',
    passportNumber: '',
    passportIssueDate: '',
    passportExpirationDate: '',
    residentialAddressAz: '',
    passportCopy: ''
  });

  const selectedCountry = countries.find(c => c.name === formData.country);
  const serviceFee = 0;

  const selectedVisaCost =
    formData.processingType === "standard"
      ? selectedCountry?.standartCost
      : selectedCountry?.urgentCost;

  const totalCost = (selectedVisaCost || 0) + serviceFee;
  useEffect(() => {
    localStorage.setItem("totalCost", totalCost.toString());
  }, [totalCost]);



  useEffect(() => {
    const handleStorageChange = () => {
      const lang = localStorage.getItem("language");
      setCurrentLanguage(lang);
    };

    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  useEffect(() => {
    if (location.state?.processingType) {
      setFormData((prev) => ({
        ...prev,
        processingType: location.state.processingType,
      }));
    }
  }, [location.state]);

  useEffect(() => {
    const today = new Date();

    if (formData.processingType === 'standard') {
      const standardDate = new Date(today);
      standardDate.setDate(today.getDate() + 4);
      setFormData(prev => ({
        ...prev,
        startingDate: standardDate.toISOString().split('T')[0]
      }));
    } else if (formData.processingType === 'urgent') {
      setFormData(prev => ({
        ...prev,
        startingDate: today.toISOString().split('T')[0]
      }));
    }
  }, [formData.processingType]);


  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.includes("jpeg")) {
      alert("Yalnız JPG formatında fayllar qəbul edilir");
      return;
    }

    setUploading(true);

    try {
      const result = await uploadImage(file);

      if (result) {
        setFormData({ ...formData, passportCopy: file });

        setUploadedImage(result);
      } else {
        alert(result.message);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const fetchCaptcha = async () => {
    setLoadingCaptcha(true);
    try {
      const data = await getCaptcha();
      if (data) {
        setCaptchaData(data);
        setCaptchaValue("");
        setTimeLeft(120);
      }
    } catch (error) {
      console.error("Captcha alınmadı:", error);
    } finally {
      setLoadingCaptcha(false);
    }
  };
  const handleVerifyCaptcha = async () => {
    if (!captchaValue) {
      alert("Captcha daxil edin");
      return;
    }

    setVerifyingCaptcha(true);

    try {
      const result = await verifyCaptcha({
        token: captchaData.token,
        code: captchaValue,
      });

      if (result?.success) {
        setShowCaptcha(false);
        submitVisaApplication(new Event("submit") as any);
      } else {
        alert(result?.message)
      }
    } catch (error) {
      console.error("Captcha yoxlanmadı:", error);

    } finally {
      setVerifyingCaptcha(false);
    }
  };

  useEffect(() => {
    if (!showCaptcha) return;
    if (timeLeft === 0) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    if (timeLeft === 0 && showCaptcha) {
      fetchCaptcha();
    }

    return () => clearInterval(interval);
  }, [showCaptcha, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) {
      alert("Şərtləri qəbul etməlisiniz");
      return;
    }
    setShowCaptcha(true);
    fetchCaptcha();
  };


  const submitVisaApplication = async (e: React.FormEvent) => {
    e.preventDefault();

    // Form validation
    const requiredFields = [
      'country', 'travelDocument', 'purposeOfVisit', 'startingDate',
      'lastName', 'dateOfBirth', 'countryOfBirth', 'placeOfBirth',
      'sex', 'occupation', 'phoneNumber', 'permanentAddress', 'email',
      'passportNumber', 'passportIssueDate', 'passportExpirationDate', 'residentialAddressAz'
    ];

    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);

    if (missingFields.length > 0 || !formData.passportCopy) {
      alert('Zəhmət olmasa bütün vacib sahələri doldurun və pasport surətini yükləyin');
      return;
    }
    const selectedDate = formData.startingDate; // 2026-01-29
    const now = new Date();

    const dateTime = new Date(selectedDate);
    dateTime.setHours(
      now.getHours(),
      now.getMinutes(),
      now.getSeconds()
    );

    try {
      const response = await applyVisa({
        countryId: countries.find(c => c.name === formData.country)?.id,
        passportId: passports.find(p => p.name === formData.travelDocument)?.id,
        goalId: purposes.find(p => p.name === formData.purposeOfVisit)?.id,
        processingType: formData.processingType === 'standard' ? 1 : 2,
        startingDateOfVisa: formData.startingDate,
        lastName: formData.lastName,
        otherNames: formData.otherNames,
        dateOfBirth: formData.dateOfBirth,
        countryOfBirthId: formData.countryOfBirth,
        placeOfBirth: formData.placeOfBirth,
        gender: formData.sex === 'male',
        occupationId: specialties.find(s => s.name === formData.occupation)?.id,
        phoneNumber: formData.phoneNumber,
        permanentResidentialAddress: formData.permanentAddress,
        email: formData.email,
        passportNumber: formData.passportNumber,
        passportIssueDate: formData.passportIssueDate,
        passportExpiryDate: formData.passportExpirationDate,
        residentialAddress: formData.residentialAddressAz,
        copyOfPassport: uploadedImage // backend-in gözlədiyi data
      });
      if (response?.success && response.data) {


        const result = await makePayment({
          amount: Number(totalCost),
          // amount: 1,
          applyId: response.data,
          cardType: "v",
        });

        if (result?.redirectUrl) {
          const url = result.redirectUrl;
          window.location.href = url;
          return;
        }

        // setShowPayment(true);
      } else {
        alert(response?.message);
      }
    } catch (error) {
      console.error(error);
      alert('Xəta baş verdi. Yenidən cəhd edin.');
    }
  };



  const copyToClipboard = () => {
    navigator.clipboard.writeText(applicationCode);
    alert('Kod kopyalandı!');
  };

  const handleTermsAccept = () => {
    setTermsAccepted(true);
    setShowTermsModal(false);
  };
  const [error, setError] = useState("");

  const gmailRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]*[a-zA-Z0-9])?@gmail\.com$/;

  const handleChange = (e) => {
    const value = e.target.value;
    setFormData({ ...formData, email: value });

    if (value === "" || gmailRegex.test(value)) {
      setError("");
    } else {
      setError("Invalid Gmail address");
    }
  };




  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Helmet>
        <link rel="canonical" href={META_TAGS.VISA_APPLY.CANONICAL} />
        <title>{META_TAGS.VISA_APPLY.TITLE}</title>
        <meta name="description" content={META_TAGS.VISA_APPLY.DESCRIPTION} />
        <meta name="keywords" content={META_TAGS.VISA_APPLY.KEYWORDS} />
        <meta name="google" content="ai-train=no, search=yes" />
        <meta property="og:url" content={META_TAGS.VISA_APPLY.CANONICAL} />
        <meta property="og:site_name" content="E-Visa Azerbaijan" />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 sticky top-8">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-red-900 mb-3">{t("attention")}</h3>
                  <div className="space-y-3 text-sm text-red-800">
                    <p className="whitespace-pre-line">{t("attentionText1")}</p>
                    <p className="whitespace-pre-line">{t("attentionText2")}</p>
                    <p className="whitespace-pre-line">{t("attentionText3")}</p>
                    <p className="whitespace-pre-line">{t("attentionText4")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-6">
                <h1 className="text-3xl font-bold">{t("eVisaTitle")}</h1>
                <p className="text-blue-100 mt-2">{t("eVisaSubtitle")}</p>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-8">
                {/* Basic Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900 border-b pb-2">{t("basicInfo")}</h3>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("country")} <span className="text-red-500">*</span>
                      </label>
                      <select
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value, travelDocument: "" })}
                        required
                      >
                        <option disabled value="">{t("selectCountry")}</option>
                        {countries.map((country) => (
                          <option key={country.id} value={country.name}>
                            {country.name}
                          </option>
                        ))}

                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("travelDocument")} <span className="text-red-500">*</span>
                      </label>
                      <select
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.travelDocument}
                        onChange={(e) => setFormData({ ...formData, travelDocument: e.target.value })}
                        required
                        disabled={!formData.country}
                      >
                        <option disabled value="">{t("selectDocumentType")}</option>

                        {selectedCountry?.passports?.map((passport: any) => (
                          <option key={passport.passportId} value={passport.passportName}>
                            {passport.passportName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("purpose")} <span className="text-red-500">*</span>
                      </label>
                      <select
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.purposeOfVisit}
                        onChange={(e) => setFormData({ ...formData, purposeOfVisit: e.target.value })}
                        required
                      >
                        <option disabled value="">{t("selectPurpose")}</option>
                        {purposes.map((purpose) => (
                          <option key={purpose.id} value={purpose.name}>
                            {purpose.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    {selectedCountry && formData.travelDocument && (
                      <p className="mt-2 text-sm text-gray-600">
                        {
                          selectedCountry.passports.find(
                            (p: any) => p.passportName === formData.travelDocument
                          )?.message
                        }
                      </p>
                    )}
                  </div>

                  {/* Processing Type and Date Section */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-blue-900 mb-4">{t("processingTimeAndDate")}</h4>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t("processingType")} <span className="text-red-500">*</span>
                        </label>
                        <div className="space-y-2">
                          <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input
                              type="radio"
                              name="processingType"
                              value="standard"
                              checked={formData.processingType === 'standard'}
                              onChange={(e) => setFormData({ ...formData, processingType: e.target.value })}
                              className="text-blue-600"
                            />
                            <div>
                              <div className="font-medium text-gray-900">{t("standard")}</div>
                              <div className="text-sm text-gray-600">{t("standardTime")}</div>
                            </div>
                          </label>
                          <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input
                              type="radio"
                              name="processingType"
                              value="urgent"
                              checked={formData.processingType === 'urgent'}
                              onChange={(e) => setFormData({ ...formData, processingType: e.target.value })}
                              className="text-blue-600"
                            />
                            <div>
                              <div className="font-medium text-gray-900">{t("urgent")}</div>
                              <div className="text-sm text-gray-600">{t("urgentTime")}</div>
                            </div>
                          </label>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t("startingDate")} <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          value={formData.startingDate}
                          onChange={(e) => setFormData({ ...formData, startingDate: e.target.value })}
                          required
                          disabled={formData.processingType === 'urgent'}
                          min={
                            formData.processingType === 'standard'
                              ? new Date(new Date().setDate(new Date().getDate() + 4)).toISOString().split('T')[0]
                              : undefined
                          }
                        />

                        {formData.startingDate && (
                          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                            <div className="text-sm text-green-800">
                              <div className="font-medium mb-2">{t("titleDate")}</div>
                              <div className="grid grid-cols-2 gap-4 text-xs">
                                <div className="text-center">
                                  <div className="font-bold text-lg text-green-700">{t("start")}</div>
                                  <div className="text-2xl font-bold">{new Date(formData.startingDate).getDate()}</div>
                                  <div className="text-sm">
                                    {new Date(formData.startingDate).toLocaleString(currentLanguage, { month: 'long' })}
                                  </div>

                                  <div className="text-sm">{new Date(formData.startingDate).getFullYear()}</div>
                                </div>
                                <div className="text-center">
                                  <div className="font-bold text-lg text-green-700">{t("end")}</div>
                                  <div className="text-2xl font-bold">{new Date(new Date(formData.startingDate).getTime() + 90 * 24 * 60 * 60 * 1000).getDate()}</div>
                                  <div className="text-sm">
                                    {new Date(new Date(formData.startingDate).getTime() + 90 * 24 * 60 * 60 * 1000).toLocaleString(currentLanguage, { month: 'long' })}
                                  </div>

                                  <div className="text-sm">{new Date(new Date(formData.startingDate).getTime() + 90 * 24 * 60 * 60 * 1000).getFullYear()}</div>
                                </div>
                              </div>
                              <div className="text-center mt-2 text-xs text-green-600">
                                {t("noteDate")}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Price Section */}
                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600"> ${selectedVisaCost || 0}</div>
                            <div className="text-sm text-gray-600">({selectedVisaCost * Number(1.7) || 0} AZN)</div>
                            <div className="text-xs text-gray-500">{t("visaFee")}</div>
                          </div>
                          <div className="text-xl text-gray-400">+</div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">$0</div>
                            <div className="text-sm text-gray-600">({Number(0 * 1.7).toFixed(2)} AZN)</div>
                            <div className="text-xs text-gray-500">{t("serviceFee")}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-gray-900">
                            ${!formData.country ? 0 : totalCost}
                          </div>
                          <div className="text-sm text-gray-600">
                            ({!formData.country ? 0 : Number(totalCost * 1.7).toFixed(2)} AZN)
                          </div>
                          <div className="text-xs text-gray-500">{t("totalAmount")}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900 border-b pb-2">{t("personalInfo")}</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("contact.firstName")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("contact.lastName")}
                      </label>
                      <input
                        type="text"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.otherNames}
                        onChange={(e) => setFormData({ ...formData, otherNames: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("dob")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.dateOfBirth}
                        onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("countryOfBirth")} <span className="text-red-500">*</span>
                      </label>
                      <select
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.countryOfBirth}
                        onChange={(e) => setFormData({ ...formData, countryOfBirth: e.target.value })}
                        required
                      >
                        <option disabled value="">{t("selectCountry")}</option>
                        {birthCountries.map(country => (
                          <option key={country.id} value={country.id}>{country.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("placeOfBirth")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.placeOfBirth}
                        onChange={(e) => setFormData({ ...formData, placeOfBirth: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("sex")} <span className="text-red-500">*</span>
                      </label>
                      <select
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.sex}
                        onChange={(e) => setFormData({ ...formData, sex: e.target.value })}
                        required
                      >
                        <option disabled value="">{t("selectSex")}</option>
                        <option value="male">{t("male")}</option>
                        <option value="female">{t("female")}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("occupation")} <span className="text-red-500">*</span>
                      </label>
                      <select
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.occupation}
                        onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                        required
                      >
                        <option disabled value="">{t("selectOccupation")}</option>
                        {specialties.map((occupation) => (
                          <option key={occupation.id} value={occupation.name}>{occupation.name}</option>
                        ))}
                      </select>
                    </div>

                    {/* <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("phoneNumber")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.phoneNumber}
                        onChange={(e) => {
                          const onlyNumbers = e.target.value.replace(/\D/g, '');
                          setFormData({ ...formData, phoneNumber: onlyNumbers });
                        }}
                        required
                      />
                    </div> */}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("phoneNumber")} <span className="text-red-500">*</span>
                      </label>

                      <input
                        type="tel"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.phoneNumber || '+'}
                        onChange={(e) => {
                          let value = e.target.value.replace(/[^\d+]/g, '');

                          if (!value.startsWith('+')) {
                            value = '+' + value.replace(/\+/g, '');
                          }

                          setFormData({ ...formData, phoneNumber: value });
                        }}
                        required
                      />
                    </div>

                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("permanentAddress")} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      rows={3}
                      value={formData.permanentAddress}
                      onChange={(e) => setFormData({ ...formData, permanentAddress: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("email")} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      className={`w-full p-2 border rounded-lg text-sm focus:ring-2 focus:border-transparent ${error ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                        }`}
                      value={formData.email}
                      onChange={(e) => handleChange(e)}
                      required
                      placeholder="example@gmail.com"
                    />
                    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                  </div>
                </div>

                {/* Passport Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900 border-b pb-2">{t("passportInfo")}</h3>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("passportNumber")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.passportNumber}
                        onChange={(e) => {
                          setFormData({ ...formData, passportNumber: e.target.value });
                        }}
                        required
                      />
                    </div>


                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("passportIssueDate")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.passportIssueDate}
                        onChange={(e) => setFormData({ ...formData, passportIssueDate: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("passportExpirationDate")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        value={formData.passportExpirationDate}
                        onChange={(e) => setFormData({ ...formData, passportExpirationDate: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {/* <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("residenceInAzerbaijan")} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      rows={3}
                      value={formData.residentialAddressAz}
                      onChange={(e) => setFormData({ ...formData, residentialAddressAz: e.target.value })}
                      required
                    />
                  </div> */}
                  <div className="relative group">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("residenceInAzerbaijan")}
                      <span className="text-red-500">*</span>
                    </label>

                    <textarea
                      className="w-full p-2 border border-gray-300 rounded-lg
               focus:ring-2 focus:ring-blue-500 focus:border-transparent
               text-sm"
                      rows={3}
                      value={formData.residentialAddressAz}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          residentialAddressAz: e.target.value,
                        })
                      }
                      required
                    />

                    {/* Hover & Focus box */}
                    <div
                      className="absolute left-0 top-full mt-1
               w-full bg-blue-50 border border-blue-300
               text-blue-800 text-xs rounded-lg p-3 shadow
               opacity-0 pointer-events-none
               transition-opacity duration-200
               group-hover:opacity-100 group-focus-within:opacity-100 z-10"
                    >
                      {t("countryWarning")}
                    </div>
                  </div>



                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("passportCopy")}<span className="text-red-500">*</span>
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <input
                        type="file"
                        accept="image/jpeg"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="passport-upload"
                        ref={fileInputRef}

                      />

                      <label
                        htmlFor="passport-upload"
                        className={`cursor-pointer px-4 py-2 rounded-lg text-sm transition-colors ${uploading
                          ? "bg-gray-400 text-white cursor-not-allowed"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                          }`}
                      >
                        {uploading ? t("fileUploading") : t("fileSelect")}
                      </label>

                      {formData.passportCopy && (
                        <div className="mt-2 flex items-center justify-center gap-3">
                          <p className="text-sm text-green-600 truncate max-w-[220px]">
                            ✓ {formData.passportCopy.name}
                          </p>

                          <button
                            type="button"
                            onClick={async () => {
                              const ok = await deleteImage(uploadedImage);
                              if (ok) {
                                setFormData({ ...formData, passportCopy: '' });
                                setUploadedImage(null);

                                if (fileInputRef.current) {
                                  fileInputRef.current.value = "";
                                }
                              }
                            }}
                            className="text-red-600 hover:text-red-800 text-xs"
                          >
                            {t("delete")}
                          </button>
                        </div>
                      )}

                      <p className="text-xs text-gray-500 mt-2">
                        {t("jpgOnlyMax5MB")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6 border-t">
                  {/* Terms and Conditions */}
                  <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="acceptTerms"
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                        className="mt-1 w-4 h-4 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <div className="flex-1">
                        <label htmlFor="acceptTerms" className="text-sm text-gray-700 cursor-pointer">
                          <button
                            type="button"
                            onClick={() => setShowTermsModal(true)}
                            className="text-blue-600 hover:text-blue-800 underline font-medium"
                          >
                            {t("terms")}
                          </button>
                        </label>
                        <p className="text-xs text-gray-500 mt-1">
                          {t("acceptTermslaw")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!termsAccepted}
                    className={`w-full py-3 px-6 rounded-lg text-base font-semibold transition-colors ${termsAccepted
                      ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white hover:from-blue-700 hover:to-green-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                  >
                    {t("submitButton")}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Terms and Conditions Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-6 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="h-8 w-8" />
                <div>
                  {/* <h2 className="text-2xl font-bold">{t("title")}</h2> */}
                  <p className="text-2xl font-bold">{t("subtitle")}</p>
                </div>
              </div>
              <button
                onClick={() => setShowTermsModal(false)}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              <div className="prose max-w-none text-sm">
                <p className="text-gray-700 mb-6 font-medium">
                  {t("description")}
                </p>

                <div className="space-y-4">

                  {[
                    {
                      number: 1,
                      text: t("term1"),
                    },
                    {
                      number: 2,
                      text: t("term2")
                    },
                    {
                      number: 3,
                      text: t("term3")
                    },
                    {
                      number: 4,
                      text: t("term4")
                    },
                    {
                      number: 5,
                      text: t("term5")
                    },
                    {
                      number: 6,
                      text: t("term6")
                    },
                    {
                      number: 7,
                      text: t("term7")
                    },
                    {
                      number: 8,
                      text: t("term8")
                    },
                    {
                      number: 9,
                      text: t("term9")
                    },
                    {
                      number: 10,
                      text: t("term10")
                    },
                    {
                      number: 11,
                      text: t("term11")
                    },
                    {
                      number: 12,
                      text: t("term12")
                    },
                    {
                      number: 13,
                      text: t("term13")
                    },
                    {
                      number: 14,
                      text: t("term14")
                    },
                    {
                      number: 15,
                      text: t("term15")
                    },
                    {
                      number: 16,
                      text: t("term16")
                    },
                    {
                      number: 17,
                      text: t("term17")
                    },
                    {
                      number: 18,
                      text: t("term18")
                    },
                    {
                      number: 19,
                      text: t("term19")
                    },
                    {
                      number: 20,
                      text: t("term20")
                    },
                    {
                      number: 21,
                      text: t("term21")
                    },
                    {
                      number: 22,
                      text: t("term22")
                    },
                    {
                      number: 23,
                      text: t("term23")
                    },
                    {
                      number: 24,
                      text: t("term24")
                    },
                    {
                      number: 25,
                      text: t("term25")
                    },
                    {
                      number: 26,
                      text: t("term26"),
                    },
                    {
                      number: 27,
                      text: t("term27"),
                    }
                  ].map((term) => (
                    <div key={term.number} className="flex space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0">
                        <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {term.number}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700 text-xs leading-relaxed">{term.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Final Note */}
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-blue-800 font-medium text-xs">
                    {t("note")}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 flex justify-between items-center border-t">
              <button
                onClick={() => setShowTermsModal(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors text-sm"
              >
                {t("close")}
              </button>
              <button
                onClick={handleTermsAccept}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium flex items-center space-x-2"
              >
                <CheckCircle className="h-4 w-4" />
                <span>{t("acceptTerms")}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {showCaptcha && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[380px] relative">

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowCaptcha(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            <h3 className="text-lg font-semibold text-center mb-4">
              {t("captchaTitle")}
            </h3>

            {/* CAPTCHA IMAGE */}
            <div className="flex justify-center mb-3">
              {captchaData && (
                <img
                  src={`${captchaData.imageBase64}`}
                  alt="captcha"
                  className="h-16"
                />
              )}
            </div>

            {/* TIMER */}
            <p className="text-center text-sm text-gray-600 mb-2">
              {t("time")}: {formatTime(timeLeft)}
            </p>

            {/* INPUT */}
            <input
              type="text"
              value={captchaValue}
              onChange={(e) => setCaptchaValue(e.target.value)}
              placeholder={t("captchaPlaceholder")}
              className="w-full border rounded-lg px-3 py-2 mb-4"
            />

            {/* ACTION BUTTONS */}
            <div className="flex justify-between items-center">
              <button
                onClick={fetchCaptcha}
                disabled={loadingCaptcha || timeLeft === 0}
                className="text-sm text-blue-600"
              >
                {t("captchaRefresh")}
              </button>

              <button
                onClick={handleVerifyCaptcha}
                disabled={verifyingCaptcha || timeLeft === 0}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                {verifyingCaptcha ? t("process") : t("captchaVerify")}
              </button>
            </div>

          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default VisaApplicationPage;