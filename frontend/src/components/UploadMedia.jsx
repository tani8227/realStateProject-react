import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setMedia } from "../redux/reducers/property/propertySlice.js";

import {
  Bell,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
  UploadCloud,
  X,
} from "lucide-react";

import Stepper from "./Stepper.jsx";

const UploadMedia = () => {
  const currentStep = 4;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { media } = useSelector((state) => state.property);

  
  const [videos, setVideos] = useState(
    [...media?.videos]
  );
  const [images, setImages] = useState([...media?.images]);
  
  const [newMedia, setNewMedia]= useState({});
  
  const handleImageUpload = (e) => {

    const files = Array.from(
      e.target.files
    );

    const preview =
      files.map((file) => ({
        file,
        preview:
          URL.createObjectURL(
            file
          ),
      }));

     setNewMedia({
      ...newMedia,
       images: preview,
     });

    setImages((prev) => [
      ...prev,
      ...preview,
    ]);
  };

  /* VIDEO */

  const handleVideoUpload = (e) => {
    const files = Array.from(
      e.target.files
    );

    const preview =
      files.map((file) => ({
        file,
        preview:
          URL.createObjectURL(
            file
          ),
        type: file.type,
      }));


      setNewMedia({
        ...newMedia,
        videos:preview,
      })

    setVideos((prev) => [
      ...prev,
      ...preview,
    ]);
  };

  /* REMOVE */

  const removeImage = (
    index
  ) => {
    setImages((prev) =>
      prev.filter(
        (_, i) => i !== index
      )
    );
  };

  const removeVideo = (
    index
  ) => {
    setVideos((prev) =>
      prev.filter(
        (_, i) => i !== index
      )
    );
  };

  const handleNext=()=>
    {
      console.log(newMedia);
      dispatch(setMedia(newMedia));

       navigate(
                "/agent/document"
              )
    }


console.log(media)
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
          Upload Media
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

          <div>
            {/* IMAGES */}

            <h3
              className="
                text-[15px]
                font-medium
                mb-3
              "
            >
              Property Images
            </h3>

            <UploadBox
              text="Drag & drop OR upload multiple files"
              support="Supported formats: JPG, PNG"
              multiple={true}
              accept="image/*"
              onChange={
                handleImageUpload
              }
            />

            {/* IMAGE PREVIEW */}

            <div
              className="
                flex
                flex-wrap
                gap-4
                mt-5
              "
            >
              {images.map(
                (
                  image,
                  index
                ) => (
                  <PreviewImage
                    key={index}
                    src={
                      image.preview
                    }
                    onRemove={() =>
                      removeImage(
                        index
                      )
                    }
                  />
                )
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <h3
              className="
                text-[15px]
                font-medium
                mb-3
              "
            >
              Videos
            </h3>

            <UploadBox
              text="Drag & drop OR click to browse"
              support="Supported formats: MP4"
              accept="video/mp4,video/webm,video/ogg"
              multiple={true}
              onChange={
                handleVideoUpload
              }
            />

            {/* VIDEO PREVIEW */}

            <div
              className="
                flex
                flex-wrap
                gap-4
                mt-5
              "
            >
              {videos.map(
                (
                  video,
                  index
                ) => (
                  <PreviewVideo
                    key={index}
                    src={
                      video.preview
                    }
                    onRemove={() =>
                      removeVideo(
                        index
                      )
                    }
                  />
                )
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
            mt-10
          "
        >
          {/* BACK */}

          <button
            type="button"
            onClick={() =>
              navigate(
                "/agent/configuration"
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

/* UPLOAD BOX */

const UploadBox = ({
  text,
  support,
  multiple,
  accept,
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
        multiple={multiple}
        accept={accept}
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
        {text}
      </p>

      <p
        className="
          text-[12px]
          text-gray-400
          mt-1
        "
      >
        {support}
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

/* IMAGE PREVIEW */

const PreviewImage = ({
  src,
  onRemove,
}) => {
  return (
    <div className="relative w-[120px]">
      <img
        src={src}
        alt=""
        className="
          w-[120px]
          h-[90px]
          rounded-2xl
          object-cover
        "
      />

      {/* REMOVE */}

      <button
        type="button"
        onClick={onRemove}
        className="
          absolute
          -top-2
          -right-2
          w-6
          h-6
          rounded-full
          bg-white
          shadow-md
          flex
          items-center
          justify-center
        "
      >
        <X
          size={14}
          className="text-red-500"
        />
      </button>
    </div>
  );
};

/* VIDEO PREVIEW */

const PreviewVideo = ({
  src,
  onRemove,
}) => {
  return (
    <div className="relative w-[140px]">
      {/* VIDEO */}

      <video
        controls
        muted
        preload="metadata"
        className="
          w-[140px]
          h-[100px]
          rounded-2xl
          object-cover
          bg-black
        "
      >
        <source
          src={src}
          type="video/mp4"
        />

        Your browser does not
        support video.
      </video>

      {/* REMOVE */}

      <button
        type="button"
        onClick={onRemove}
        className="
          absolute
          -top-2
          -right-2
          w-6
          h-6
          rounded-full
          bg-white
          shadow-md
          flex
          items-center
          justify-center
        "
      >
        <X
          size={14}
          className="text-red-500"
        />
      </button>
    </div>
  );
};

export default UploadMedia;