import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import useApi from "../hooks/useApi";
import { API_ENDPOINTS } from "../utils/constants";


interface Country {
  id?: number | string;
  name?: string;
  [key: string]: any;
}

interface LetterType {
  id?: number | string;
  name?: string;
  [key: string]: any;
}

interface SupportRequestData {
  message: string;
  letterTypeId: number;
  countryId: number;
  email: string;
  firstName: string;
  lastName: string;
  [key: string]: any;
}

interface ContactContextType {
  getAllCountries: () => Promise<Country[]>;
  countries: Country[];
  getAllLetterTypes: () => Promise<LetterType[]>;
  letterTypes: LetterType[];
  createSupportRequest: (data: SupportRequestData) => Promise<any>;
}

const ContactContext = createContext<ContactContextType | undefined>(undefined);

export const useContact = (): ContactContextType => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error("useContact must be used within a ContactProvider");
  }
  return context;
};

interface ContactProviderProps {
  children: ReactNode;
}

export const ContactProvider: React.FC<ContactProviderProps> = ({ children }) => {
  const { get, post } = useApi();

  const [countries, setCountries] = useState<Country[]>([]);
  const [letterTypes, setLetterTypes] = useState<LetterType[]>([]);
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
  

  const getAllCountries = async (): Promise<Country[]> => {
    try {
      const response = await get(API_ENDPOINTS.COUNTRY.ALL_COUNTRY, {
        headers: { "Accept-Language": currentLanguage || "en" },
      });
      if (response?.success) {
        setCountries(response.data?.items || []);
        return response.data?.items || [];
      } else {
        console.error("Xəta baş verdi:", response?.message);
        return [];
      }
    } catch (error) {
      console.error("Xəta baş verdi:", error);
      return [];
    }
  };

  const getAllLetterTypes = async (): Promise<LetterType[]> => {
    try {
      const response = await get(API_ENDPOINTS.LETTERTYPE.ALL_LETTER, {
        headers: { "Accept-Language": currentLanguage || "en" },
      });
      if (response?.success) {
        setLetterTypes(response.data || []);
        return response.data || [];
      } else {
        console.error("Xəta baş verdi (LetterType):", response?.message);
        return [];
      }
    } catch (error) {
      console.error("Xəta baş verdi (LetterType):", error);
      return [];
    }
  };

  // -------- POST: Support Request --------
  const createSupportRequest = async (data: SupportRequestData): Promise<any> => {
    try {
      const response = await post(API_ENDPOINTS.SUPPORT_REQUEST.CREATE_REQUEST, data, {
        headers: { "Accept-Language": currentLanguage || "en" },
      });

      if (response?.success) {
        return response.data;
      } else {
        console.error("Xəta baş verdi (SupportRequest):", response?.message);
        throw new Error(response?.message || "Unknown error");
      }
    } catch (error) {
      console.error("SupportRequest POST error:", error);
      throw error;
    }
  };

  useEffect(() => {
    getAllCountries();
    getAllLetterTypes();
  }, [currentLanguage]);

  return (
    <ContactContext.Provider
      value={{
        getAllCountries,
        countries,
        getAllLetterTypes,
        letterTypes,
        createSupportRequest, 
      }}
    >
      {children}
    </ContactContext.Provider>
  );
};
