import React from "react"


const steps = [
    "Basic Information",
    "Property Details",
    "Configuration Setup",
    "Upload Media",
    "Documents",
    "Review & Submit",
];

const Stepper = ({ currentStep }) => {

    return (

        <div className="flex items-start justify-between mb-10 overflow-x-auto gap-2">
            {steps.map((step, index) => (
                <div
                    key={index}
                    className="
            flex items-center flex-1 min-w-max"
                >


                    <div
                        className="
              flex
              flex-col
              items-center
              min-w-[120px]
              "
                    >
                        {/* NUMBER */}

                        <div
                            className={`
                    w-10
                    h-10
                    rounded-full
                    flex
                    items-center
                    justify-center
                    text-sm
                    font-semibold
                    
                    ${currentStep >
                                    index +1
                                    ? `
                        bg-[#8B5CF6]
                        text-white
                        `
                                    : `
                        bg-[#D1D5DB]
                        text-[#6B7280]
                        `
                                }
                    `}
                        >
                            {index + 1}
                        </div>

                        {/* NAME */}

                        <p
                            className={`
                    text-[13px]
                    font-medium
                    mt-3
                    text-center
                    whitespace-nowrap
                    
                    ${currentStep >=
                                    index 
                                    ? "text-[#8B5CF6]"
                                    : "text-gray-400"
                                }
                    `}
                        >
                            {step}
                        </p>
                    </div>

                    {/* LINE */}

                    {index !==
                        steps.length - 1 && (
                            <div
                                className="
                  flex-1
                  h-[2px]
                  bg-gray-200
                  mb-8
                  "
                            />
                        )}
                </div>
            ))}
        </div>
    )
}

export default Stepper;