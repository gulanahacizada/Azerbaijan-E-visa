import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import useApi from "../hooks/useApi";
import { API_ENDPOINTS } from "../utils/constants";
import axios, { AxiosRequestConfig } from 'axios';


interface Country {
  id?: number | string;
  name?: string;
  [key: string]: any;
}

interface Passport {
  id?: number | string;
  name?: string;
  [key: string]: any;
}

interface Specialty {
  id: number;
  name: string;
}


interface UploadImageResponse {
  id?: number | string;
  url?: string;
  [key: string]: any;
}
interface ApplyVisaResponse {
  success: boolean;
  applyId?: number;
  message?: string;
}

interface CaptchaResponse {
  id: string;
  image: string; 
  expiresAt?: string;
}

interface VerifyCaptchaPayload {
  token: string;
  code: string;
}
interface VerifyCaptchaResponse {
  success: boolean;
  message?: string;
}

interface ImageDto {
  imagePath: string;
}

interface Purpose {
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

interface VisaApplicationData {
  countryId: number | string;
  passportId: number | string;
  goalId: number | string;
  processingType: number;
  startingDateOfVisa: string; // ISO date
  lastName: string;
  otherNames: string;
  dateOfBirth: string; // ISO date
  countryOfBirthId: number | string;
  placeOfBirth: string;
  gender: boolean;
  occupationId: number | string;
  phoneNumber: string;
  permanentResidentialAddress: string;
  email: string;
  passportNumber: string;
  passportIssueDate: string; // ISO date
  passportExpiryDate: string; // ISO date
  residentialAddress: string;
  copyOfPassport: string; // image path
}
interface PaymentRequestData {
  amount: number;
  applyId: number;
  cardType: string; // "v" | "m" və s.
}

interface PaymentResponse {
  success?: boolean;
  message?: string;
  paymentUrl?: string;
  [key: string]: any;
}

interface PaymentResultData {
  id: number;
  applyId: number;
  paymentKey: string;
  merchantName: string;
  amount: number;
  checkCount: number;
  paymentDate: string; // ISO
  cardNumber: string;
  language: string | null;
  description: string;
  rrn: number;
  statusCode: number; // 1 = success
  statusMessage: string; // "success" | "failed"
}

interface PaymentResultResponse {
  result: PaymentResultData;
  passportNumber?: string; // ⚠️ SUCCESS DEYİLSƏ YOXDUR
}



interface VisaContextType {
  getAllCountries: () => Promise<Country[]>;
  countries: Country[];

  getBirthCountries: () => Promise<Country[]>;
  birthCountries: Country[];

  getAllPassports: () => Promise<void>;
  passports: any[];

  getAllPurposes: () => Promise<void>;
  purposes: any[];

  getAllSpecialties: () => Promise<Specialty[]>;
  specialties: Specialty[];

  uploadImage: (file: File) => Promise<any>;
  deleteImage: (imageId: number | string) => Promise<boolean>;

  getCaptcha: () => Promise<CaptchaResponse | null>;
 verifyCaptcha: (payload: VerifyCaptchaPayload) => Promise<VerifyCaptchaResponse | null>;

  applyVisa: (data: VisaApplicationData) => Promise<ApplyVisaResponse | null>;

  makePayment: (data: PaymentRequestData) => Promise<PaymentResponse | null>;
  getPaymentResult: (paymentKey: string ) => Promise<PaymentResultResponse | null>;


}


const VisaContext = createContext<VisaContextType | undefined>(undefined);

export const useVisa = (): VisaContextType => {
  const context = useContext(VisaContext);
  if (!context) {
    throw new Error("useVisa must be used within a VisaProvider");
  }
  return context;
};

interface VisaProviderProps {
  children: ReactNode;
}

export const VisaProvider: React.FC<VisaProviderProps> = ({ children }) => {
  const { get, post, del } = useApi();

  const [countries, setCountries] = useState<Country[]>([]);
  const [passports, setPassports] = useState<Passport[]>([]);
const [purposes, setPurposes] = useState<Purpose[]>([]);
const [specialties, setSpecialties] = useState<Specialty[]>([]);
const [birthCountries, setBirthCountries] = useState<Country[]>([]);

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
 

  const getBirthCountries = async (): Promise<Country[]> => {
  try {
    const response = await get(API_ENDPOINTS.COUNTRY.BIRTH_COUNTRY, {
      headers: { "Accept-Language": currentLanguage || "en" },
    });

    if (response?.success) {
      // items backend json-da ya `data.items` ya `items` içində olur
      const items: Country[] = response.data?.items || response.data?.data?.items || [];
      setBirthCountries(items);
      return items;
    } else {
      console.error("Xəta baş verdi:", response?.message);
      return [];
    }
  } catch (error) {
    console.error("Xəta baş verdi:", error);
    return [];
  }
};


    const getAllPassports = async () => {
    try {
      const response = await get(API_ENDPOINTS.PASSPORT.ALL_PASSPORT, {
        headers: {
          'Accept-Language': currentLanguage || "en" ,
          Authorization: `Bearer ${sessionStorage.getItem('authToken')}`, 
        },
      });

      if (response?.success) {
        setPassports(response.data || []);
      } else {
        console.error('Passports alınamadı:', response?.message);
      }
    } catch (error) {
      console.error('Passports alınarkən xəta baş verdi:', error);
    }
  };


    const getAllPurposes = async () => {
    try {
      const response = await get(API_ENDPOINTS.GOAL.ALL_PURPOSES, {
        headers: {
          'Accept-Language': currentLanguage || "en" , 
          Authorization: `Bearer ${sessionStorage.getItem('authToken')}`, 
        },
      });

      if (response?.success) {
        setPurposes(response.data || []);
      } else {
        console.error('Purposes alınamadı:', response?.message);
      }
    } catch (error) {
      console.error('Purposes alınarkən xəta baş verdi:', error);
    }
  };

  const uploadImage = async (file: File) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await post(
      API_ENDPOINTS.IMAGE.UPLOAD_IMAGE,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
        },
      }
    );

    if (response?.filePath) {
      return response.filePath;
    } else {
      console.error("Şəkil yüklənmədi:", response?.message);
      return null;
    }
  } catch (error) {
    console.error("Şəkil yüklənərkən xəta:", error);
    return null;
  }
};


const deleteImage = async (filePath: string): Promise<boolean> => {
  try {
    const payload: ImageDto = { imagePath: filePath };

    const response = await axios.delete(API_ENDPOINTS.IMAGE.DELETE_IMAGE, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem('authToken')}`,
      },
      data: payload, // DTO olaraq göndəririk
    });

    return response?.data?.success === true || response?.data !== null;
  } catch (error: any) {
    console.error("Şəkil silinərkən xəta:", error.response?.data || error.message);
    return false;
  }
};

  const getCaptcha = async (): Promise<CaptchaResponse | null> => {
    try {
      const response = await get(API_ENDPOINTS.CAPTCHA.GET_CAPTCHA);

      if (response?.success) {
        return response.data;
      } else {
        console.error("Captcha alınmadı:", response?.message);
        return null;
      }
    } catch (error) {
      console.error("Captcha alınarkən xəta:", error);
      return null;
    }
  };


  const verifyCaptcha = async (
  payload: VerifyCaptchaPayload
): Promise<VerifyCaptchaResponse | null> => {
  try {
    const response = await post(API_ENDPOINTS.CAPTCHA.VERIFY, payload);
    return response; // 🔥 artıq boolean yox
  } catch (error) {
    console.error("Captcha verify xətası:", error);
    return null;
  }
};


const applyVisa = async (
  data: VisaApplicationData
): Promise<ApplyVisaResponse | null> => {
  try {
    const response = await post(
      API_ENDPOINTS.VISAAPPLY.VISA,
      data,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
        },
      }
    );

    return response; 
  } catch (error: any) {
    console.error(
      "Visa müraciəti xətası:",
      error.response?.data || error.message
    );
    return null;
  }
};

const makePayment = async (
  data: PaymentRequestData
): Promise<PaymentResponse | null> => {
  try {
    const response = await post(
      API_ENDPOINTS.PAYMENT.PAYMENT,
      {
        amount: data.amount,
        applyId: data.applyId,
        cardType: data.cardType,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Accept-Language": currentLanguage || "en",
          Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
        },
      }
    );

  
    if (response?.redirectUrl) {
      return response; 
    } else {
      console.error("Payment uğursuz:", response?.message);
      return null;
    }
  } catch (error: any) {
    console.error(
      "Payment xətası:",
      error.response?.data || error.message
    );
    return null;
  }
};

const getPaymentResult = async (
  paymentKey: string
): Promise<PaymentResultResponse | null> => {
  try {
    const response = await get(
      `${API_ENDPOINTS.PAYMENT.PAYMENT_RESULT}?payment_key=${paymentKey}`,
      {
        headers: {
          "Accept-Language": currentLanguage || "en",
          Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
        },
      }
    );

    return response;
  } catch (error: any) {
    console.error(
      "Payment result xətası:",
      error.response?.data || error.message
    );
    return null;
  }
};

const getAllSpecialties = async (): Promise<Specialty[]> => {
  try {
    const response = await get(API_ENDPOINTS.OCCUPATION.ALL_SPECIALTY, {
      headers: {
        "Accept-Language": currentLanguage || "en",
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },
    });

    if (response?.success) {
      setSpecialties(response.data || []);
      return response.data || [];
    } else {
      console.error("Specialties alınmadı:", response?.message);
      return [];
    }
  } catch (error) {
    console.error("Specialties alınarkən xəta:", error);
    return [];
  }
};




useEffect(() => {
  getAllCountries();
  getBirthCountries();
  getAllPassports();
  getAllPurposes();
  getAllSpecialties();
}, [currentLanguage]);


  return (
    <VisaContext.Provider
      value={{
        getAllCountries,
        countries,
        birthCountries,
        getAllPassports,
        passports,
        getAllPurposes,
        purposes,
        uploadImage,
        getAllSpecialties,
    specialties,
        deleteImage,
        getCaptcha,
    verifyCaptcha,
    applyVisa,
    makePayment,
    getPaymentResult,
      }}
    >
      {children}
    </VisaContext.Provider>
  );
};

