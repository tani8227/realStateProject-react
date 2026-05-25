import React, { useState } from "react";

import {
  Bell,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
  Plus,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { setConfiguration } from "../redux/reducers/property/propertySlice";
import Stepper from "./Stepper.jsx";


const Configuration = () => {
  const currentStep = 3;

  const propertyData = useSelector((state) => state.property);

  console.log(propertyData);
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const [formData, setFormData] =
    useState(
      {
        configurationName: propertyData?.configurations?.configurationName,
        totalUnits: propertyData?.configurations?.totalUnits,
        price: propertyData?.configurations?.price,
        area: propertyData?.configurations?.area,
        availableUnits: propertyData?.configurations?.availableUnits,
        floorPlan: propertyData?.configurations?.floorPlan,
      },
    );

  /* HANDLE CHANGE */

  const handleChange = (e) => {

    const { name, value } = e.target;
    console.log(name, value);
    setFormData({
      ...formData,
      [name]: value,
    });

    console.log(formData);
  };

  const handleFileChange = (e) => {
    const { name, value } = e.target;
    const files = Array.from(e.target.files)
    console.log(name, value);


    const preview =
      files.map((file) => ({
        file,
        preview:
          URL.createObjectURL(
            file
          ),
        type: file.type,
      }));

    setFormData({
      ...formData,
      [name]: preview,
    });
  };


  const handleNext = () => {
    console.log(formData);

    dispatch(
      setConfiguration(
        formData
      )
    );

    navigate(
      "/agent/upload-media"
    );
  };

  console.log(propertyData)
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

      {/* CARD */}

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
          Configuration Setup
        </h2>

        {/* CONFIGURATIONS */}

        <div
          className="
                grid
                grid-cols-1
                lg:grid-cols-2
                gap-6
                border-b
                border-gray-100
                pb-10
                mb-10
              "
        >
          {/* LEFT */}

          <div className="space-y-5">
            <InputField
              label="Configuration Name"
              name="configurationName"
              value={
                formData.configurationName
              }

              onChange={(e) =>
                handleChange(e)
              }
              placeholder="Enter Configuration Name"
            />

            <InputField
              label="Total Units"
              name="totalUnits"
              value={
                formData.totalUnits
              }
              onChange={(e) =>
                handleChange(

                  e
                )
              }
              placeholder="Enter"
            />

            <InputField
              label="Price"
              name="price"
              value={
                formData.price
              }
              onChange={(e) =>
                handleChange(

                  e
                )
              }
              placeholder="Enter"
            />
          </div>

          {/* RIGHT */}

          <div className="space-y-5">
            <InputField
              label="Area (sq.ft)"
              name="area"
              value={
                formData.area
              }
              onChange={(e) =>
                handleChange(

                  e
                )
              }
              placeholder="Enter"
            />

            <InputField
              label="Available Units"
              name="availableUnits"
              value={
                formData.availableUnits
              }
              onChange={(e) =>
                handleChange(

                  e
                )
              }
              placeholder="Enter"
            />

            {/* FILE */}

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
                Floor Plan Upload
              </label>

              <input
                type="file"
                name="floorPlan"
                multiple
                onChange={(e) =>
                  handleFileChange(e)
                }
                className="
                      w-full
                      border
                      border-dashed
                      border-[#E7D9FF]
                      rounded-2xl
                      p-5
                    "
              />


              <p
                className="
                        text-sm
                        text-[#8B5CF6]
                        mt-2
                      "
              >
              </p>
            </div>
          </div>
        </div>

        {/* ADD MORE */}

        <button
          type="button"
          className="
            mt-2
            flex
            items-center
            gap-2
            text-[#8B5CF6]
            font-medium
          "
        >
          <Plus size={18} />

          Add Another Configuration
        </button>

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
                "/agent/property-details"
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

export default Configuration;