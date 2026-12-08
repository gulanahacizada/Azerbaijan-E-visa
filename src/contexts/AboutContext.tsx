import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import useApi from "../hooks/useApi";
import { API_ENDPOINTS, STORAGE_KEYS } from "../utils/constants";
import { useLanguage } from "../contexts/LanguageContext";

interface AboutItem {
  id: number;
  title: string;
  description: string;
  [key: string]: any;
}

interface ContactItem {
  id: number;
  [key: string]: any;
}

interface VisaStatusData {
  lastName: string;
  otherNames: string;
  countryName: string;
  passportNumber: string;
  applyDate: string;
  statusTypeId: number;
  status: string;
  startingDateOfVisa: string;
  reason?: string | null;
  visaUrl?: string | null;
  pdfUrl?: string | null;
  amount: number;
}

interface VisaStatusResponse {
  success: boolean;
  code?: string | null;
  message: string;
  data: VisaStatusData;
}
interface DownloadPdfProps {
  passportNumber: string | number;
}

interface AboutContextType {
  about: AboutItem[];
  contacts: ContactItem[];
  getAllAbout: () => Promise<void>;
  getAllContacts: () => Promise<void>;

  checkVisaStatus: (passportNumber: string) => Promise<VisaStatusData | null>;
  visaStatus: VisaStatusData | null;
  visaLoading: boolean;
  visaError: string | null;

  downloadPdf: (passportNumber: string | number) => Promise<void>;
}

const AboutContext = createContext<AboutContextType | null>(null);

export const useAbout = () => {
  const context = useContext(AboutContext);
  if (!context) {
    throw new Error("useAbout must be used within an AboutProvider");
  }
  return context;
};

interface ProviderProps {
  children: ReactNode;
}

export const AboutProvider: React.FC<ProviderProps> = ({ children }) => {
  const [about, setAbout] = useState<AboutItem[]>([]);
   const [contacts, setContacts] = useState([]);
   const [visaStatus, setVisaStatus] = useState<VisaStatusData | null>(null);
const [visaLoading, setVisaLoading] = useState(false);
const [visaError, setVisaError] = useState<string | null>(null);

  const { get,post  } = useApi();
  const [currentLanguage, setCurrentLanguage] = useState(
    localStorage.getItem("language")
  );


useEffect(() => {
  const handleStorageChange = () => {
    const lang = localStorage.getItem("language");
    setCurrentLanguage(lang);
  };

  window.addEventListener("storage", handleStorageChange);

  return () => window.removeEventListener("storage", handleStorageChange);
}, []);



  const getAllAbout = async () => {
    try {
      const response = await get(API_ENDPOINTS.ABOUT.ALL_ABOUT, {
        headers: {
          "Accept-Language": currentLanguage || "en",
        },
      });
      if (response?.success) {
        setAbout(response.data || []);
      } else {
        console.error("About alınamadı:", response?.message);
      }
    } catch (error) {
      console.error("About alınarken xəta baş verdi:", error);
    }
  };

   const getAllContacts = async () => {
    try {
      const response = await get(API_ENDPOINTS.CONTACT.ALL_CONTACT, {
        headers: {
          'Accept-Language': currentLanguage || 'en', 
          Authorization: `Bearer ${sessionStorage.getItem('authToken')}`, 
        },
      });

      if (response?.success) {
        setContacts(response.data || []);
      } else {
        console.error('Contacts alınamadı:', response?.message);
      }
    } catch (error) {
      console.error('Contacts alınarkən xəta baş verdi:', error);
    }
  };

  const checkVisaStatus = async (passportNumber: string) => {
  setVisaLoading(true);
  setVisaError(null);

  try {
    const res: VisaStatusResponse = await post(
      API_ENDPOINTS.VISAAPPLY.CHECK_STATUS,
      { passportNumber },
      {
        headers: {
          "Accept-Language": currentLanguage || "en",
        },
      }
    );

    if (res.success) {
      setVisaStatus(res.data);
      return res.data;
    } else {
      setVisaError(res.message || "Unknown error");
      return null;
    }
  } catch (error: any) {
    console.error("Visa status alınarkən xəta baş verdi:", error);
    setVisaError(error.message || "Network error");
    return null;
  } finally {
    setVisaLoading(false);
  }
};

const downloadPdf = async (passportNumber: string | number) => {
  try {
    const response = await get(
      API_ENDPOINTS.VISAAPPLY.DOWNLOAD(passportNumber),
      {
        responseType: 'blob', 
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem('authToken')}`,
        },
      }
    );

    const blob = new Blob([response], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Visa-${passportNumber}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('PDF yüklənmədi:', error);
  }
};



useEffect(() => {
  getAllAbout();
  getAllContacts();
}, [currentLanguage]);

  return (
    <AboutContext.Provider value={{ about, contacts, getAllAbout, getAllContacts,checkVisaStatus, visaStatus, visaLoading,visaError, downloadPdf }}>
      {children}
    </AboutContext.Provider>
  );
};

