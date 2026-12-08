import React, { useState, useEffect } from 'react';
import { FileText, ArrowLeft, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useAbout } from '../contexts/AboutContext';
import { Helmet } from "react-helmet";
import { META_TAGS } from "../utils/constants";

const StatusCheckPage = () => {
  const { t, currentLanguage } = useLanguage();
  const navigate = useNavigate();
  const { checkVisaStatus, visaLoading, visaError, downloadPdf } = useAbout();

  const [statusCheckCode, setStatusCheckCode] = useState('');
  const [statusResult, setStatusResult] = useState<any>(null);
  const isValidCode = statusCheckCode.trim().length >= 7;

  const handleStatusCheck = async (showAlert = true) => {
    try {
      if (!statusCheckCode.trim()) return;

      const result = await checkVisaStatus(statusCheckCode.trim().toUpperCase());

      if (!result) {
        setStatusResult(null);
        if (showAlert) {
          alert(t('status.notFound'));
        }
        return;
      }

      const formatDate = (date) => {
        if (!date) return "-";
        const d = new Date(date);

        const day = String(d.getDate()).padStart(2, "0");
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const year = d.getFullYear();

        return `${day}.${month}.${year}`; // HAMISI EYNİ
      };


      setStatusResult({
        lastName: result.lastName,
        otherNames: result.otherNames,
        countryName: result.countryName,
        passportNumber: result.passportNumber,
        applyDate: formatDate(result.applyDate),
        statusTypeId: result.statusTypeId,
        status: result.status,
        startingDateOfVisa: formatDate(result.startingDateOfVisa),
        reason: result.reason,
        visaUrl: result.visaUrl,
        pdfUrl: result.pdfUrl,
        amount: result.amount,
      });
    } catch (err) {
      console.error(err);
      if (showAlert) {
        alert(t('status.errorOccurred'));
      }
    }
  };

  const handleNewQuery = () => {
    setStatusCheckCode('');
    setStatusResult(null);
  };


  useEffect(() => {
    if (statusResult) {
      handleStatusCheck(false);
    }
  }, [currentLanguage]);


  return (
    <div className="min-h-screen bg-gray-50">
      <Header onHomeClick={() => navigate('/')} />
      <Helmet>
        <link rel="canonical" href={META_TAGS.STATUS.CANONICAL} />
        <title>{META_TAGS.STATUS.TITLE}</title>
        <meta name="description" content={META_TAGS.STATUS.DESCRIPTION} />
        <meta name="keywords" content={META_TAGS.STATUS.KEYWORDS} />
        <meta name="google" content="ai-train=no, search=yes" />
        <meta property="og:url" content={META_TAGS.STATUS.CANONICAL} />
        <meta property="og:site_name" content="E-Visa Azerbaijan" />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <h1 className="text-3xl font-bold">
                {t("status.title")}
              </h1>
              <Search className="h-8 w-8" />
            </div>

            <p className="text-blue-100">{t('status.subtitle')}</p>
          </div>

          <div className="p-8">
            {!statusResult ? (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-blue-900 mb-4">
                    {t('status.enterCodeTitle')}
                  </h2>
                  <h3 className="text-sm text-blue-800 mb-4">
                    {t('status.enterCodeDesc')}
                  </h3>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    {t('status.codeLabel')}
                  </label>
                  <input
                    type="text"
                    value={statusCheckCode}
                    // disabled={!isValidCode}
                    onChange={(e) => setStatusCheckCode(e.target.value.toUpperCase())}
                    placeholder={t('status.codePlaceholder')}
                    className="w-full p-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-2xl text-center tracking-widest"
                    minLength={7}
                  />
                  <p className="text-sm text-gray-500 mt-3 text-center">
                    {t('status.codeExample')}
                  </p>
                </div>


                <button
                  onClick={() => handleStatusCheck(true)}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:from-blue-700 hover:to-green-700 transition-colors font-semibold text-lg shadow-md"
                  disabled={!statusCheckCode.trim()}
                >
                  {visaLoading ? t('status.loading') : t('status.checkButton')}
                </button>


                {visaError && (
                  <p className="text-red-600 text-center mt-2">{visaError}</p>
                )}

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">{t('status.infoTitle')}</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>{t('status.info1')}</li>
                    <li>{t('status.info2')}</li>
                    <li>{t('status.info3')}</li>
                    <li>{t('status.info4')}</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">{t('status.applicationDetails')}</h3>
                    <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                      {statusResult.status}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-blue-200">
                      <span className="text-gray-600 font-medium">{t('passportNumber')}</span>
                      <span className="font-mono font-bold text-blue-600 text-lg">{statusResult.passportNumber}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-blue-200">
                      <span className="text-gray-600 font-medium">{t('status.applicantName')}</span>
                      <span className="font-semibold">{statusResult.lastName} {statusResult.otherNames}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-blue-200">
                      <span className="text-gray-600 font-medium">{t('status.country')}</span>
                      <span className="font-semibold">{statusResult.countryName}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-blue-200">
                      <span className="text-gray-600 font-medium">{t('status.submittedDate')}</span>
                      <span className="font-semibold">{statusResult.applyDate}</span>
                    </div>


                    {statusResult &&
                      statusResult.statusTypeId !== 2 &&
                      statusResult.statusTypeId !== 5 && (
                        <div className="flex justify-between items-center py-3 border-b border-blue-200">
                          <span className="text-gray-600 font-medium">
                            {t('status.startingDate')}
                          </span>
                          <span className="font-semibold">
                            {statusResult.startingDateOfVisa}
                          </span>
                        </div>
                      )}

                    <div className="flex justify-between items-center py-3 border-b border-blue-200">
                      <span className="text-gray-600 font-medium">{t('status.amount')}</span>
                      <span className="font-semibold">${statusResult.amount}</span>
                    </div>
                    {statusResult?.reason &&
                      statusResult.statusTypeId !== 1 &&
                      statusResult.statusTypeId !== 3 && (
                        <div className="flex justify-between items-center py-3 border-b border-blue-200">
                          <span className="text-gray-600 font-medium">
                            {t('status.reason')}
                          </span>
                          <span className="font-semibold">
                            {statusResult.reason}
                          </span>
                        </div>
                      )}

                    {statusResult?.statusTypeId === 4 && statusResult?.visaUrl && (
                      <div className="flex justify-between items-center py-3 border-b border-blue-200">
                      <span className="text-gray-600 font-medium">{t('status.visaUrl')}</span>
                      <a href={statusResult.visaUrl} target="_blank" rel="noopener noreferrer" className="ml-2 text-blue-600 hover:underline">
                        {statusResult.visaUrl}
                      </a>
                    </div>)}

                    {statusResult?.statusTypeId === 4 && statusResult?.pdfUrl && (
                      <div className="flex justify-between items-center py-4">
                        <span className="text-gray-600 font-medium">
                          {t('status.pdf')}
                        </span>

                        <button
                          onClick={() => downloadPdf(statusResult.passportNumber)}
                          className="
        inline-flex items-center gap-2
        px-5 py-2.5
        rounded-lg
        bg-gradient-to-r from-blue-600 to-green-600
        text-white font-semibold
        shadow-md
        hover:from-blue-700 hover:to-green-700
        transition-all
        focus:outline-none focus:ring-2 focus:ring-blue-500
      "
                        >
                          <FileText className="w-5 h-5" />
                          {t('status.download')}
                        </button>
                      </div>
                    )}





                  </div>
                </div>
                <p className="text-gray-700">
                  {statusResult.statusTypeId === 1 && t('status.note.pending')}
                  {statusResult.statusTypeId === 3 && t('status.note.approved')}
                </p>
            
                <div className="flex space-x-4">
                  <button
                    onClick={handleNewQuery}
                    className="flex-1 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
                  >
                    {t('status.newQuery')}
                  </button>
                  <button
                    onClick={() => navigate('/')}
                    className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    {t('status.backToHomePage')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default StatusCheckPage;
