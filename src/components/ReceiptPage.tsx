import React, { useEffect, useState } from "react";
import { CheckCircle, Copy, FileText, X, XCircle } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { useLanguage } from '../contexts/LanguageContext';
import { useVisa } from "../contexts/VisaContext";
import { useLocation } from "react-router-dom";
import Header from "./Header";

const ReceiptPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { getPaymentResult } = useVisa()
  const [applicationCode, setApplicationCode] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false); // yeni
  const [errorMessage, setErrorMessage] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);
  const [loading, setLoading] = useState(true);

  const [paymentData, setPaymentData] = useState({
    receiptNumber: '',
    rrn: '',
    transactionDate: '',
    cardNumber: '',
    amount: '',
    description: 'E-VISA.GOV.AZ',
    status: '',
  });

  const location = useLocation();

useEffect(() => {
  const search = window.location.search; 
  const params = new URLSearchParams(search);
  const paymentKey = params.get("payment_key");

  if (paymentKey) {
    fetchPaymentResult(paymentKey); 
  } else {
    setLoading(false);
    console.warn("Payment key tapılmadı!");
  }
}, []);




  const fetchPaymentResult = async (paymentKey: string) => {
    try {
      setLoading(true);
      const result = await getPaymentResult(paymentKey);

      if (result?.result.statusCode === 1) {
        setShowSuccess(true);

        setPaymentData({
          receiptNumber: result.result.applyId.toString(),
          rrn: result.result.rrn.toString(),
          transactionDate: new Date(result.result.paymentDate).toLocaleString(),
          cardNumber: result.result.cardNumber,
          amount: `${result.result.amount} USD`,
          description: result.result.description,
          status: result.result.statusMessage
        });

        setApplicationCode(result.passportNumber || '');
      } else {
        setShowSuccess(false);
        setShowError(true);
        setErrorMessage(result?.result.statusMessage || "Əməliyyat alınmadı");
      }
    } catch (error) {
      console.error("Payment result request xətası:", error);
    } finally {
      setLoading(false);
    }
  };



  const copyToClipboard = () => {
    navigator.clipboard.writeText(applicationCode);
    alert('Kod kopyalandı!');
  };

  const onBack = () => {
    navigate("/application");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header onHomeClick={() => navigate('/')} />

        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-14 h-14 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-600 text-sm">
              {t('payment.loading') || 'Ödəniş yoxlanılır...'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const storedTotalCost = localStorage.getItem("totalCost");
  return (
    <div className="min-h-screen bg-gray-50">
      <Header onHomeClick={() => navigate('/')} />

      <div className="pt-20 flex items-center justify-center ">
        {showSuccess && (
          <div className="max-w-md w-full">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-br from-teal-400 to-teal-500 p-8 text-center">
                <div className="bg-white rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <CheckCircle className="h-16 w-16 text-teal-500" strokeWidth={2.5} />
                </div>
                <div className="text-5xl font-bold text-gray-800 mb-2">${storedTotalCost}
                  {/* {paymentData.amount.split(' ')[0]}  */}
                </div>
                <div className="text-md font-medium text-gray-600 mb-2">({`${Number(storedTotalCost * 1.7).toFixed(2)} AZN`})</div>
                <div className="text-sm text-teal-700 mb-4">{t('success.commissionFree')}</div>
                <h1 className="text-2xl font-bold text-gray-800">{t('success.successfulTransfer')}</h1>
              </div>

              <div className="p-8 text-center">
                <button
                  onClick={() => setShowReceipt(true)}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-4 rounded-2xl transition-colors flex items-center justify-center space-x-3"
                >
                  <FileText className="h-6 w-6" />
                  <span className="font-semibold">{t('success.receipt')}</span>
                </button>
              </div>
            </div>
          </div>
        )}
        {!showSuccess && (
          <div className="max-w-md w-full">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-br from-red-300 to-red-500 p-8 text-center">
                <div className="bg-white rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <XCircle className="h-16 w-16 text-red-600" strokeWidth={2.5} />
                </div>
                <h1 className="text-2xl font-bold text-gray-800">{t('failedTransfer')}</h1>
              </div>

              <div className="p-8 text-center">
                <button
                  onClick={() => navigate("/")}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-4 rounded-2xl transition-colors flex items-center justify-center space-x-3"
                >
                  <span className="font-semibold">{t('app.backToHome')}</span>
                </button>
              </div>

            </div>
          </div>
        )}


        {showReceipt && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-1">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden">

              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-green-600 p-3 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileText className="h-6 w-6 text-white" />
                  <div>
                    <h2 className="text-xl font-bold text-white">{t('receipt.title')}</h2>
                    <p className="text-blue-100 text-xs">{t('receipt.details')}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowReceipt(false)}
                  className="text-white hover:text-gray-200 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-3 space-y-3 overflow-y-auto max-h-[calc(90vh-64px)]">
                <div className="flex flex-col items-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mt-2">
                    ${storedTotalCost}
                  </div>
                </div>


                {/* Payment info */}
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between py-1 border-b border-gray-200">
                    <span className="text-gray-600">{t("receipt.transaction")}</span>
                    <span className="font-semibold text-gray-900">{paymentData.rrn}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-gray-200">
                    <span className="text-gray-600">{t('receipt.date')}</span>
                    <span className="font-semibold text-gray-900">{paymentData.transactionDate}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-gray-200">
                    <span className="text-gray-600">{t('receipt.paidByCard')}</span>
                    <span className="font-semibold text-gray-900">{paymentData.cardNumber}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-gray-200">
                    <span className="text-gray-600">{t('receipt.description')}</span>
                    <span className="font-semibold text-gray-900">{paymentData.description}</span>
                  </div>
                  <div className="flex justify-between py-2 bg-green-50 rounded-lg px-3 mt-2 text-sm">
                    <span className="text-gray-700 font-medium">{t('receipt.status')}</span>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-bold text-green-600">{paymentData.status}</span>
                    </div>
                  </div>
                </div>

                {/* Application code */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-2 text-sm">
                  <h4 className="font-bold text-blue-900 mb-1">{t('receipt.applicationCode')}</h4>
                  <div className="flex items-center space-x-2">
                    <div className="bg-white border-2 border-blue-300 rounded-lg px-10 py-3">
                      <span className="font-mono font-bold text-blue-600 text-sm">{applicationCode}</span>
                    </div>
                    <button
                      onClick={copyToClipboard}
                      className="p-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="text-xs text-blue-700 mt-1">{t('receipt.saveCode')}</p>
                </div>

                {/* Next steps */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-2 text-sm">
                  <h4 className="font-bold text-yellow-900 mb-1">{t('receipt.nextSteps')}</h4>
                  <ul className="space-y-1 text-yellow-800 text-xs">
                    <li>• {t('receipt.emailNotification')}</li>
                    <li>• {t('receipt.checkStatus')}</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        )}


      </div>

    </div>
  );
};

export default ReceiptPage;
