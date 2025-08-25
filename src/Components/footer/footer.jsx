import React from "react";
import { FaTelegram, FaInstagram, FaTwitter, FaPhone, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* بخش اول: درباره ما */}
        <div>
          <h3 className="text-lg font-semibold mb-4">درباره ما</h3>
          <p className="text-sm leading-6">
            ما یک تیم حرفه‌ای هستیم که در زمینه تولید محتوای دیجیتال، طراحی وب و اپلیکیشن فعالیت می‌کنیم.
          </p>
        </div>

        {/* بخش دوم: لینک‌های مفید */}
        <div>
          <h3 className="text-lg font-semibold mb-4">لینک‌های مفید</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">خانه</a></li>
            <li><a href="#" className="hover:underline">خدمات</a></li>
            <li><a href="#" className="hover:underline">مقالات</a></li>
            <li><a href="#" className="hover:underline">تماس با ما</a></li>
          </ul>
        </div>

        {/* بخش سوم: شبکه‌های اجتماعی */}
        <div>
          <h3 className="text-lg font-semibold mb-4">ما را دنبال کنید</h3>
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-gray-400"><FaTelegram /></a>
            <a href="#" className="hover:text-gray-400"><FaInstagram /></a>
            <a href="#" className="hover:text-gray-400"><FaTwitter /></a>
          </div>
        </div>

        {/* بخش چهارم: اطلاعات تماس */}
        <div>
          <h3 className="text-lg font-semibold mb-4">اطلاعات تماس</h3>
          <ul className="text-sm space-y-2">
            <li className="flex items-center gap-2">
              <FaPhone /> <span>۰۹۱۲۳۴۵۶۷۸۹</span>
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope /> <span>info@example.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* خط پایین فوتر */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm">
        © {new Date().getFullYear()} تمام حقوق محفوظ است.
      </div>
    </footer>
  );
}
