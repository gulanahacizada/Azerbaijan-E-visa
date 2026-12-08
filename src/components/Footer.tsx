import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { Link } from "react-router-dom";
import footerBg from "../images/evisa_backround.png";
import logo from "../images/eVisa-logo_footer.png"


const Footer = () => {
  const { t } = useLanguage();

  return (
<footer className="relative text-white py-2 sm:py-2.5 md:py-3 flex-shrink-0">
  <div
    className="absolute inset-0"
    style={{
      backgroundImage: `
        linear-gradient(to right, transparent 0%, #1f2937 20%, #1f2937 80%, transparent 100%),
        url(${footerBg})
      `,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}
  ></div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
    <div className="max-w-5xl m-auto grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
      {/* 1️⃣ Column */}
      <div>
        <h3 className="text-[10px] sm:text-xs md:text-sm lg:text-base font-semibold mb-1 sm:mb-1.5 md:mb-2">
          {t("footer.title")}
        </h3>
        <ul className="space-y-0.5 sm:space-y-1 text-[9px] sm:text-[10px] md:text-xs lg:text-sm text-gray-400">
          <li>
            <Link to="/about" className="hover:text-blue-600">
              {t("header.about")}
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-blue-600">
              {t("header.contact")}
            </Link>
          </li>
        </ul>
      </div>

      {/* 2️⃣ Column */}
      <div>
        <h3 className="text-[10px] sm:text-xs md:text-sm lg:text-base font-semibold mb-1 sm:mb-1.5 md:mb-2">
          {t("footer.legal")}
        </h3>
        <ul className="space-y-0.5 sm:space-y-1 text-[9px] sm:text-[10px] md:text-xs lg:text-sm text-gray-400">
          <li>{t("footer.privacy")}</li>
          <li>{t("footer.terms")}</li>
          <li>{t("footer.legislation")}</li>
        </ul>
      </div>

      {/* 3️⃣ Column - yalnız desktop üçün */}
      <div className=" md:block pl-16 col-span-2 md:col-span-1 ">
          <div className="w-30 m-auto ">
        {/* <img  className="h-20 ml-2" src={logo}/> */}
          <div className='flex h-20 ml-7'>
          
          <div className="flex  ">
            <Link to="/">
              <h2 className="text-xl font-medium text-white">Azerbaijan</h2>
              <p className="text-sm font-medium text-white leading-tight text-end">Electronic Visa</p>
            </Link>
          </div>
          <img src={logo} alt="eVisa Logo" className="h-10 w-auto mt-1 pl-2"/>
          </div>
      </div>
        <p className="text-sm text-gray-400 md:mt-0">

          &copy; {t("footer.copyright")}
        </p>
      </div>
    </div>
  </div>
</footer>
  );
};

export default Footer;
