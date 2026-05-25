import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Bell, ChevronLeft, ArrowLeft, ArrowRight, UploadCloud, X, FileText } from "lucide-react";
import { setDocuments } from "../redux/reducers/property/propertySlice.js"
import Stepper from "./Stepper.jsx";


const Document = () => {
  const currentStep = 5;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { documents } = useSelector((state) => state.property);
  const [doc, setDoc] = useState({});


  /* STATES */

  const [rera, setRera] =
    useState(documents?.rera);

  const [legalNoc, setLegalNoc] =
    useState(documents?.legalNoc);

  const [floorPlan, setFloorPlan] =
    useState(documents?.floorPlan);

  const [
    ownershipProof,
    setOwnershipProof,
  ] = useState(documents?.ownershipProof);


  const handleUploadRera = (e) => {
    const { files } = e.target;
    console.log(files);
    if (files) {
      setRera(Array.from(files));
      setDoc({
        ...doc,
        rera: Array.from(files),
      })
      e.target.value = null;
    }
  };
  const handleUploadFloorPlan = (e) => {
    const { files } = e.target;
    console.log(files);
    if (files) {
      setFloorPlan(Array.from(files));
      setDoc({
        ...doc,
        floorPlan: Array.from(files)
      })
      e.target.value = null;
    }
  };
  const handleUploadLegalNoc = (e) => {
    const { files } = e.target;
    console.log(files);
    if (files) {
      setLegalNoc(Array.from(files));
      setDoc({
        ...doc,
        legalNoc: Array.from(files)

      })
      e.target.value = null;
    }
  };
  const handleUploadOwnerShipProof = (e) => {
    const { files } = e.target;
    console.log(files);
    if (files) {
      setOwnershipProof(Array.from(files));
      setDoc({
        ...doc,
        ownershipProof: Array.from(files),
      })
      e.target.value = null;
    }
  };
  const handleNext = () => {
    dispatch(setDocuments(doc))
    navigate(
      "/agent/review"
    )
  }


  const handleRemove = (type) => {
    if (type == "rera") {
      setRera([]);

    } else if (type == "legalNoc") {
      setLegalNoc([]);

    } else if (type == "floorPlan") {
      setFloorPlan([]);

    } else {
      setOwnershipProof([]);

    }
  }

  console.log(rera)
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
          Document
        </h2>

        {/* GRID */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-8
          "
        >
          {/* LEFT */}

          <div className="space-y-8">
            {/* RERA */}

            <div>
              <h3
                className="
                  text-[15px]
                  font-medium
                  mb-3
                "
              >
                RERA Certificate
              </h3>

              <UploadBox
                onChange={(e) =>
                  handleUploadRera(e)
                }
              />

              {rera && rera?.length > 0 && (
                <div className="mt-5">
                  <UploadedFile
                    file={rera[0]}
                    onRemove={() =>
                      handleRemove("rera")
                    }
                  />
                </div>
              )}
            </div>

            {/* LEGAL */}

            <div>
              <h3
                className="
                  text-[15px]
                  font-medium
                  mb-3
                "
              >
                Legal NOC
              </h3>

              <UploadBox
                onChange={(e) =>
                  handleUploadLegalNoc(e)
                }
              />

              {legalNoc && legalNoc?.length > 0 && (
                <div className="mt-5">
                  <UploadedFile
                    file={legalNoc[0]}
                    onRemove={() =>
                      handleRemove("legalNoc")
                    }
                  />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT */}

          <div className="space-y-8">
            {/* FLOOR */}

            <div>
              <h3
                className="
                  text-[15px]
                  font-medium
                  mb-3
                "
              >
                Floor Plan
              </h3>

              <UploadBox
                onChange={(e) =>
                  handleUploadFloorPlan(e)
                }
              />

              {floorPlan && floorPlan?.length > 0 && (
                <div className="mt-5">
                  <UploadedFile
                    file={floorPlan[0]}
                    onRemove={() =>
                      handleRemove("floorPlan")
                    }
                  />
                </div>
              )}
            </div>

            {/* OWNERSHIP */}

            <div>
              <h3
                className="
                  text-[15px]
                  font-medium
                  mb-3
                "
              >
                Ownership Proof
              </h3>

              <UploadBox
                onChange={(e) =>
                  handleUploadOwnerShipProof(e)
                }
              />

              {ownershipProof && ownershipProof?.length > 0 && (
                <div className="mt-5">
                  <UploadedFile
                    file={ownershipProof[0]}
                    onRemove={() =>
                      handleRemove("ownershipProof")
                    }
                  />
                </div>
              )}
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
            mt-12
          "
        >
          {/* BACK */}

          <button
            type="button"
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
            onClick={() =>
              navigate(
                "/agent/upload-media"
              )
            }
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

/* UPLOAD BOX */

const UploadBox = ({
  onChange,
}) => {
  return (
    <label
      className="
        h-[120px]
        rounded-2xl
        border
        border-dashed
        border-[#E7D9FF]
        bg-[#FFFCF5]
        flex
        flex-col
        items-center
        justify-center
        text-center
        px-5
        cursor-pointer
      "
    >
      {/* INPUT */}

      <input
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={onChange}
        className="hidden"
      />

      <UploadCloud
        size={28}
        className="text-[#8B5CF6]"
      />

      <p
        className="
          text-[14px]
          text-gray-500
          mt-3
        "
      >
        Drag & drop OR Click to
        browse
      </p>

      <p
        className="
          text-[12px]
          text-gray-400
          mt-1
        "
      >
        Supported formats: PDF,
        JPG, PNG
      </p>

      <p
        className="
          text-[12px]
          text-gray-400
        "
      >
        Max size 10 MB
      </p>
    </label>
  );
};

/* FILE */

const UploadedFile = ({
  file,
  onRemove,
}) => {
  return (
    <div
      className="
        h-[100px]
        rounded-2xl
        border
        border-gray-200
        px-4
        flex
        items-center
        justify-between
      "
    >

      <div
        className="
          flex
          items-center
          gap-2
        "
      >

        <div
          className="
            w-11
            h-11
            rounded-xl
            bg-[#F5F3FF]
            flex
            items-center
            justify-center
          "
        >
          <FileText
            size={22}
            className="text-[#8B5CF6]"
          />
        </div>

        {/* TEXT */}

        <div>
          <h3
            className="
              text-[14px]
              font-medium
              text-[#1D1D1D]
            "
          >
            {file.name}
          </h3>

          <p
            className="
              text-[12px]
              text-gray-400
            "
          >
            Size:
            {" "}
            {(
              file.size /
              1024 /
              1024
            ).toFixed(2)}
            mb
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onRemove}
        className="
          min-w-10
          h-10
          rounded-full
          bg-[#FFF1F2]
          flex
          items-center
          justify-center
        "
      >
        <X
          size={16}
          className="text-red-500"
        />
      </button>
    </div>
  );
};

export default Document;