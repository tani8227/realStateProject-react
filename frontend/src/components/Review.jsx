import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Bell, ChevronLeft, ArrowLeft, Play, CheckCircle2, } from "lucide-react";

import { useNavigate } from "react-router-dom";

import Stepper from "./Stepper.jsx";

import addPropertyThunk from "../redux/reducers/property/propertyReducers/addPropertyThunk.js";

const Review = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  const currentStep = 6;
  const propertyData =
    useSelector(
      (state) => state.property
    );

  const {
    basicInfo,
    propertyDetails,
    configurations,
    media,
    documents,
  } = propertyData;



  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(addPropertyThunk({ propertyData: propertyData, token: token }))
  }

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

      {/* MAIN CARD */}

      <div
        className="
          bg-white
          rounded-[32px]
          p-8
        "
      >
        {/* BASIC INFORMATION */}

        <SectionTitle
          title="Basic Information"
        />

        <div
          className="
            grid
            grid-cols-2
            gap-x-16
            gap-y-7
            mb-14
          "
        >
          <InfoItem
            label="Property Name"
            value={
              basicInfo?.propertyName
            }
          />

          <InfoItem
            label="Property Type"
            value={
              basicInfo?.propertyType
            }
          />

          <InfoItem
            label="Listing Purpose"
            value={
              basicInfo?.listingPurpose
            }
          />

          <InfoItem
            label="Listing Category"
            value={
              basicInfo?.listingCategory
            }
          />

          <InfoItem
            label="Property Status"
            value={
              basicInfo?.propertyStatus
            }
          />

          <InfoItem
            label="Country"
            value={
              basicInfo?.country
            }
          />

          <InfoItem
            label="State"
            value={basicInfo?.state}
          />

          <InfoItem
            label="City"
            value={basicInfo?.city}
          />

          <InfoItem
            label="Locality / Area"
            value={
              basicInfo?.locality
            }
          />

          <InfoItem
            label="Pin / Postal Code"
            value={
              basicInfo?.pinCode
            }
          />

          <InfoItem
            label="Address"
            value={
              basicInfo?.address
            }
          />
        </div>

        {/* PROPERTY DETAILS */}

        <SectionTitle
          title="Property Details"
        />

        <div
          className="
            grid
            grid-cols-2
            gap-x-16
            gap-y-7
            mb-14
          "
        >
          <InfoItem
            label="Total Area"
            value={
              propertyDetails?.totalArea
            }
          />

          <InfoItem
            label="Total Units"
            value={
              propertyDetails?.totalUnits
            }
          />

          <InfoItem
            label="No. of Towers / Blocks"
            value={
              propertyDetails?.towers
            }
          />

          <InfoItem
            label="No. of Floors"
            value={
              propertyDetails?.totalFloors
            }
          />

          <InfoItem
            label="Starting Price"
            value={
              propertyDetails?.startingPrice
            }
          />

          <InfoItem
            label="Year Build"
            value={
              propertyDetails?.yearBuild
            }
          />

          <InfoItem
            label="Developer / Builder Name"
            value={
              propertyDetails?.builderName
            }
          />

          <InfoItem
            label="Property Description"
            value={
              propertyDetails?.description
            }
          />

          <InfoItem
            label="Amenities"
            value={
              propertyDetails?.amenities
            }
          />
        </div>

        <SectionTitle
          title="Configuration Setup"
        />

        <div className="space-y-5 mb-14">

          <div
            className="
                  border
                  border-gray-100
                  rounded-2xl
                  p-5
                  flex
                  items-center
                  justify-between
                "
          >
            {/* LEFT */}

            <div
              className="
                    flex
                    items-center
                    gap-5
                  "
            >
              <img
                src={
                  configurations?.floorPlan?.length > 0 && configurations?.floorPlan[0].preview
                }
                alt=""
                className="
                      w-[70px]
                      h-[70px]
                      rounded-2xl
                      object-cover
                    "
              />

              <div>
                <h3
                  className="
                        text-[17px]
                        font-semibold
                      "
                >
                  {
                    configurations?.configurationName
                  }
                </h3>

                <div
                  className="
                        flex
                        items-center
                        gap-3
                        mt-2
                        text-sm
                        text-gray-500
                      "
                >
                  <span>
                    {
                      configurations?.area
                    }
                    sqft
                  </span>

                  <span>
                    •
                  </span>

                  <span>
                    Total Unit -
                    {
                      configurations?.totalUnits
                    }
                  </span>

                  <span>
                    •
                  </span>

                  <span>
                    Available -
                    {
                      configurations?.availableUnits
                    }
                  </span>

                  <span>
                    •
                  </span>

                  <span>
                    $
                    {
                      configurations?.price
                    }
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT */}

            <div
              className="
                    flex
                    items-center
                    gap-3
                  "
            >
              <img
                src={
                  configurations?.floorPlan?.length > 0 && configurations?.floorPlan[0].preview
                }
                alt=""
                className="
                      w-[55px]
                      h-[55px]
                      rounded-xl
                      object-cover
                    "
              />


            </div>
          </div>

        </div>

        {/* MEDIA */}

        <SectionTitle
          title="Upload Media"
        />

        {/* IMAGES */}

        <div
          className="
            grid
            grid-cols-4
            gap-5
            mb-6
          "
        >
          {media?.images?.map(
            (img, index) => (
              <img
                key={index}
                src={img.preview}
                alt=""
                className="
                  w-full
                  h-[170px]
                  rounded-2xl
                  object-cover
                "
              />
            )
          )}
        </div>

        {/* VIDEOS */}

        <div
          className="
            grid
            grid-cols-4
            gap-5
            mb-14
          "
        >
          {media?.videos?.map(
            (video, index) => (
              <div
                key={index}
                className="relative"
              >
                <video
                  controls
                  className="
                    w-full
                    h-[170px]
                    rounded-2xl
                    object-cover
                    bg-black
                  "
                >
                  <source
                    src={
                      video.preview
                    }
                    type="video/mp4"
                  />
                </video>

                {/* PLAY */}

                <div
                  className="
                    absolute
                    inset-0
                    flex
                    items-center
                    justify-center
                    pointer-events-none
                  "
                >
                  <div
                    className="
                      w-14
                      h-14
                      rounded-full
                      bg-white/80
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <Play
                      size={24}
                      className="
                        text-[#8B5CF6]
                      "
                      fill="#8B5CF6"
                    />
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        {/* DOCUMENTS */}

        <SectionTitle
          title="Documents"
        />

        <div
          className="
            grid
            grid-cols-3
            gap-5
            mb-14
          "
        >
          {Object.values(
            documents || {}
          ).map(
            (doc, index) => (
              <div
                key={index}
                className="
                  border
                  border-gray-100
                  rounded-2xl
                  overflow-hidden
                "
              >
                {/* PREVIEW */}

                <div
                  className="
                    h-[190px]
                    bg-[#F8F8F8]
                    flex
                    items-center
                    justify-center
                  "
                >
                  <CheckCircle2
                    size={52}
                    className="
                      text-[#8B5CF6]
                    "
                  />
                </div>

                {/* NAME */}

                <div className="p-4">
                  <p
                    className="
                      text-sm
                      text-center
                      text-gray-600
                    "
                  >
                    {doc?.name}
                  </p>
                </div>
              </div>
            )
          )}
        </div>

        {/* BUTTONS */}

        <div
          className="
            flex
            items-center
            justify-end
            gap-4
          "
        >
          {/* BACK */}

          <button
            type="button"
            onClick={() =>
              navigate(
                "/agent/document"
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

          {/* SUBMIT */}

          <button
            type="button"
            onClick={handleSubmit}
            className="
              h-[54px]
              px-10
              rounded-2xl
              bg-gradient-to-r
              from-[#9B6BFF]
              to-[#7C3AED]
              text-white
              font-medium
            "
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

/* SECTION TITLE */

const SectionTitle = ({
  title,
}) => {
  return (
    <h2
      className="
        text-[24px]
        font-semibold
        text-[#1D1D1D]
        mb-7
      "
    >
      {title}
    </h2>
  );
};

/* INFO ITEM */

const InfoItem = ({
  label,
  value,
}) => {
  return (
    <div>
      <p
        className="
          text-[13px]
          text-gray-400
          mb-2
        "
      >
        {label}
      </p>

      <h3
        className="
          text-[15px]
          font-medium
          text-[#1D1D1D]
        "
      >
        {value || "-"}
      </h3>
    </div>
  );
};

export default Review;