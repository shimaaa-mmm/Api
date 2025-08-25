import React from "react";
import { Select, Input } from "antd";

const { Option } = Select;

const religions = ["اسلام", "مسیحیت", "یهودیت", "بهایی", "بدون مذهب"];
const skillsOptions = ["برنامه نویسی", "طراحی", "مدیریت", "بازاریابی"];
const englishLevels = ["مقدماتی", "متوسط", "پیشرفته"];

export default function UserForm({
  formData,
  handleChange,
  handleSubmit,
  editingId,
}) {
  const handleSelectChange = (name, value) => {
    handleChange({
      target: {
        name,
        value,
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      dir="rtl"
      className="bg-gradient-to-br to-green-50 p-10 rounded-2xl shadow-2xl w-full md:w-[700px] mx-auto text-right"
      style={{
        backgroundImage: "linear-gradient(to bottom right, #314448, #d9f0f9)",
      }}
    >
      <h2 className="text-3xl font-extrabold text-[#fff] mb-8 text-center">
        {editingId ? "ویرایش کاربر" : "افزودن کاربر"}
      </h2>

      {/* نام و نام خانوادگی */}
      <div className="flex flex-col md:flex-row gap-6 mb-6">
        <div className="w-full">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            نام
          </label>
          <Input
            required
            name="firstName"
            placeholder="نام"
            value={formData.firstName}
            onChange={handleChange}
            className="bg-white text-gray-800 border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:border-green-500"
          />
        </div>

        <div className="w-full">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            نام خانوادگی
          </label>
          <Input
            required
            name="lastName"
            placeholder="نام خانوادگی"
            value={formData.lastName}
            onChange={handleChange}
            className="bg-white text-gray-800 border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:border-green-500"
          />
        </div>
      </div>

      {/* مذهب و سطح زبان */}
      <div className="flex flex-col md:flex-row gap-6 mb-6">
        <div className="w-full">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            مذهب
          </label>
          <Select
            showSearch
            placeholder="انتخاب مذهب"
            value={formData.religion}
            onChange={(value) => handleSelectChange("religion", value)}
            className="w-full bg-white rounded-lg shadow-sm"
            optionFilterProp="children"
            filterOption={(input, option) =>
              option?.children?.toLowerCase().includes(input.toLowerCase())
            }
          >
            {religions.map((r) => (
              <Option key={r} value={r}>
                {r}
              </Option>
            ))}
          </Select>
        </div>

        <div className="w-full">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            سطح زبان انگلیسی
          </label>
          <Select
            showSearch
            placeholder="انتخاب سطح"
            value={formData.englishLevel}
            onChange={(value) => handleSelectChange("englishLevel", value)}
            className="w-full bg-white rounded-lg shadow-sm"
            optionFilterProp="children"
            filterOption={(input, option) =>
              option?.children?.toLowerCase().includes(input.toLowerCase())
            }
          >
            {englishLevels.map((level) => (
              <Option key={level} value={level}>
                {level}
              </Option>
            ))}
          </Select>
        </div>
      </div>

      {/* شماره تلفن و ایمیل */}
      <div className="flex flex-col md:flex-row gap-6 mb-6">
        <div className="w-full">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            شماره تلفن
          </label>
          <Input
            required
            name="phone"
            type="tel"
            placeholder="شماره تلفن"
            value={formData.phone}
            onChange={handleChange}
            className="bg-white text-gray-800 border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:border-green-500"
          />
        </div>

        <div className="w-full">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            ایمیل
          </label>
          <Input
            required
            name="email"
            type="email"
            placeholder="ایمیل"
            value={formData.email}
            onChange={handleChange}
            className="bg-white text-gray-800 border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:border-green-500"
          />
        </div>
      </div>

      {/* آدرس */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-800 mb-2">
          آدرس
        </label>
        <Input
          required
          name="address"
          placeholder="آدرس محل سکونت"
          value={formData.address}
          onChange={handleChange}
          className="bg-white text-gray-800 border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:border-green-500"
        />
      </div>

      {/* استعدادها */}
      <fieldset className="mb-6">
        <legend className="block text-sm font-semibold text-gray-800 mb-2">
          استعدادها
        </legend>
        <div className="flex flex-wrap gap-4">
          {skillsOptions.map((skill) => (
            <label
              key={skill}
              className="flex items-center text-sm text-gray-800"
            >
              <input
                type="checkbox"
                name="skills"
                value={skill}
                checked={formData.skills.includes(skill)}
                onChange={handleChange}
                className="ml-2 accent-green-600"
              />
              {skill}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="mt-12 w-[125px] mx-auto bg-[#446ea4] text-white py-3 rounded-lg hover:bg-green-700 transition duration-300 font-bold text-base shadow-md block"
      >
        {editingId ? "ذخیره تغییرات" : "ثبت اطلاعات"}
      </button>
    </form>
  );
}
