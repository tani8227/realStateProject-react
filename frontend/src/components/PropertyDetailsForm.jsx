import React, { useState } from "react";

import {
  Bell,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { setPropertyDetails } from "../redux/reducers/property/propertySlice";

import Stepper from "./Stepper.jsx";


const PropertyDetails = () => {
  const currentStep = 2;

  const propertyData = useSelector((state) => state.property);


  const navigate = useNavigate();

  const dispatch = useDispatch();

  const [formData, setFormData] =
    useState({
      totalArea: propertyData?.propertyDetails?.totalArea,

      towers: propertyData?.propertyDetails?.towers,

      startingPrice: propertyData?.propertyDetails?.startingPrice,

      builderName: propertyData?.propertyDetails?.builderName,

      amenities: propertyData?.propertyDetails?.amenities,

      totalUnits: propertyData?.propertyDetails?.totalUnits,

      totalFloors: propertyData?.propertyDetails?.totalFloors,

      yearBuild: propertyData?.propertyDetails?.yearBuild,

      description: propertyData?.propertyDetails?.description,
    });



  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };



  const handleNext = () => {
    console.log(formData);

    dispatch(
      setPropertyDetails(
        formData
      )
    );

    navigate(
      "/agent/configuration"
    );
  };

  console.log(propertyData);

  return (
    <div className="w-full">
      {/* HEADER */}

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
          w-full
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
          Property Details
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
              label="Total Area"
              name="totalArea"
              value={formData.totalArea}
              onChange={handleChange}
              placeholder="Enter Total Area"
            />

            <InputField
              label="No. of Towers / Blocks"
              name="towers"
              value={formData.towers}
              onChange={handleChange}
              placeholder="Enter"
            />

            <InputField
              label="Starting Price"
              name="startingPrice"
              value={
                formData.startingPrice
              }
              onChange={handleChange}
              placeholder="Enter"
            />

            <InputField
              label="Developer / Builder Name"
              name="builderName"
              value={
                formData.builderName
              }
              onChange={handleChange}
              placeholder="Enter"
            />

            <InputField
              label="Amenities"
              name="amenities"
              value={formData.amenities}
              onChange={handleChange}
              placeholder="Enter"
            />
          </div>

          {/* RIGHT */}

          <div className="space-y-5">
            <InputField
              label="Total Units"
              name="totalUnits"
              value={
                formData.totalUnits
              }
              onChange={handleChange}
              placeholder="Enter"
            />

            <InputField
              label="No. of Floors"
              name="totalFloors"
              value={
                formData.totalFloors
              }
              onChange={handleChange}
              placeholder="Enter"
            />

            <InputField
              label="Year Build"
              name="yearBuild"
              value={
                formData.yearBuild
              }
              onChange={handleChange}
              placeholder="Enter"
            />

            {/* TEXTAREA */}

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
                Property Description
              </label>

              <textarea
                rows="5"
                name="description"
                value={
                  formData.description
                }
                onChange={handleChange}
                placeholder="Enter"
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
          </div>
        </div>

        {/* BUTTONS */}

        <div
          className="
            flex
            items-center
            justify-end
            gap-4
            mt-10
          "
        >
          {/* BACK */}

          <button
            type="button"
            onClick={() =>
              navigate(
                "/agent/basic-details"
              )
            }
            className="
              h-[54px]
              px-8
              rounded-2xl
              border
              border-gray-200
              text-gray-500
              flex
              items-center
              gap-2
              font-medium
              hover:bg-gray-50
              transition-all
            "
          >
            <ArrowLeft size={18} />

            Back
          </button>

          {/* NEXT */}

          <button
            type="button"
            onClick={handleNext}
            className="
              h-[54px]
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
              hover:opacity-95
              transition-all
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

export default PropertyDetails;