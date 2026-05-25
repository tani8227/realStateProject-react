import React, { useState } from "react";

import {
  ChevronLeft,
  Bell,
  ArrowRight,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";

import { setBasicInfo } from "../redux/reducers/property/propertySlice";
import Stepper from "./Stepper.jsx";

const BasicDetailsForm = () => {
  const dispatch = useDispatch();
  const propertyData = useSelector((state) => state.property);



  const navigate = useNavigate();

  const currentStep = 1;

  const [formData, setFormData] =
    useState({
      propertyName: propertyData?.basicInfo?.propertyName,

      listingPurpose: propertyData?.basicInfo?.listingPurpose,

      propertyStatus: propertyData?.basicInfo?.propertyStatus,

      state: propertyData?.basicInfo?.state,

      locality: propertyData?.basicInfo?.locality,

      address: propertyData?.basicInfo?.address,

      propertyType: propertyData?.basicInfo?.propertyType,

      listingCategory: propertyData?.basicInfo?.listingCategory,

      city: propertyData?.basicInfo?.city,

      country: propertyData?.basicInfo?.country,

      pinCode: propertyData?.basicInfo?.pinCode,
    });

  /* HANDLE CHANGE */

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  /* NEXT */

  const handleNext = () => {
    console.log(formData);

    dispatch(
      setBasicInfo(formData)
    );

    navigate(
      "/agent/property-details"
    );
  };

  return (
    <div className="w-[80vw]">

      <div
        className="
          flex
          items-center
          justify-between
          mb-8
        "
      >
        {/* LEFT */}

        <div
          className="
            flex
            items-center
            gap-3
          "
        >
          <ChevronLeft
            size={22}
            className="text-gray-500"
          />

          <h1
            className="
              text-[30px]
              font-semibold
              text-[#1D1D1D]
            "
          >
            Add Property
          </h1>
        </div>

        {/* RIGHT */}

        <div
          className="
            flex
            items-center
            gap-5
          "
        >
          <Bell
            size={22}
            className="text-gray-400"
          />

          <img
            src="https://i.pravatar.cc/100"
            alt=""
            className="
              w-12
              h-12
              rounded-full
              object-cover
            "
          />
        </div>
      </div>

      {/* STEPPER */}

      <Stepper currentStep={currentStep} />
      {/* FORM CARD */}

      <div
        className="
          bg-white
          rounded-[32px]
          p-8
        "
      >
        {/* TITLE */}

        <h2
          className="
            text-[28px]
            font-semibold
            text-[#1D1D1D]
            mb-8
          "
        >
          Basic Information
        </h2>

        {/* FORM */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-6
          "
        >
          {/* LEFT */}

          <div className="space-y-5">
            <InputField
              label="Property Name"
              name="propertyName"
              value={
                formData.propertyName
              }
              onChange={handleChange}
              placeholder="Enter Property Name"
            />

            <SelectField
              label="Listing Purpose"
              name="listingPurpose"
              value={
                formData.listingPurpose
              }
              onChange={handleChange}
              options={[
                "Sale",
                "Rent",
              ]}
            />

            <SelectField
              label="Property Status"
              name="propertyStatus"
              value={
                formData.propertyStatus
              }
              onChange={handleChange}
              options={[
                "Ready to Move",
                "Under Construction",
              ]}
            />

            <InputField
              label="State"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="Enter State"
            />

            <InputField
              label="Locality / Area"
              name="locality"
              value={
                formData.locality
              }
              onChange={handleChange}
              placeholder="Enter"
            />

            <TextAreaField
              label="Address"
              name="address"
              value={
                formData.address
              }
              onChange={handleChange}
            />
          </div>

          {/* RIGHT */}

          <div className="space-y-5">
            <SelectField
              label="Property Type"
              name="propertyType"
              value={
                formData.propertyType
              }
              onChange={handleChange}
              options={[
                "Apartment",
                "Villa",
                "Commercial",
              ]}
            />

            <SelectField
              label="Listing Category"
              name="listingCategory"
              value={
                formData.listingCategory
              }
              onChange={handleChange}
              options={[
                "Premium",
                "Standard",
              ]}
            />

            <InputField
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter City"
            />

            <InputField
              label="Country"
              name="country"
              value={
                formData.country
              }
              onChange={handleChange}
              placeholder="Enter Country"
            />

            <InputField
              label="Pin / Postal code"
              name="pinCode"
              value={
                formData.pinCode
              }
              onChange={handleChange}
              placeholder="Enter"
            />
          </div>
        </div>

        {/* BUTTON */}

        <div
          className="
            flex
            justify-end
            mt-10
          "
        >
          <button
            type="button"
            onClick={handleNext}
            className="
              h-[56px]
              px-8
              rounded-2xl
              bg-gradient-to-r
              from-[#9B6BFF]
              to-[#7C3AED]
              text-white
              flex
              items-center
              gap-2
              font-medium
            "
          >
            Next

            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

/* INPUT */

const InputField = ({
  label,
  placeholder,
  name,
  value,
  onChange,
}) => {
  return (
    <div>
      <label
        className="
          text-[14px]
          font-medium
          text-[#1D1D1D]
          mb-2
          block
        "
      >
        {label}
      </label>

      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full
          h-[56px]
          rounded-2xl
          border
          border-gray-200
          px-5
          text-sm
          outline-none
          focus:border-[#8B5CF6]
        "
      />
    </div>
  );
};

/* SELECT */

const SelectField = ({
  label,
  name,
  value,
  onChange,
  options,
}) => {
  return (
    <div>
      <label
        className="
          text-[14px]
          font-medium
          text-[#1D1D1D]
          mb-2
          block
        "
      >
        {label}
      </label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        className="
          w-full
          h-[56px]
          rounded-2xl
          border
          border-gray-200
          px-5
          text-sm
          outline-none
          focus:border-[#8B5CF6]
        "
      >
        <option value="">
          Select
        </option>

        {options.map(
          (option, index) => (
            <option
              key={index}
              value={option}
            >
              {option}
            </option>
          )
        )}
      </select>
    </div>
  );
};

/* TEXTAREA */

const TextAreaField = ({
  label,
  name,
  value,
  onChange,
}) => {
  return (
    <div>
      <label
        className="
          text-[14px]
          font-medium
          text-[#1D1D1D]
          mb-2
          block
        "
      >
        {label}
      </label>

      <textarea
        rows="4"
        name={name}
        value={value}
        onChange={onChange}
        placeholder="Enter Full Address"
        className="
          w-full
          rounded-2xl
          border
          border-gray-200
          px-5
          py-4
          text-sm
          outline-none
          resize-none
          focus:border-[#8B5CF6]
        "
      />
    </div>
  );
};

export default BasicDetailsForm;