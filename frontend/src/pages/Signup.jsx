import React, { useState } from "react";

import { Eye, EyeOff, Mail, Lock, Phone, User, ChevronLeft, Trophy, } from "lucide-react";
import { useNavigate } from "react-router";

import { useDispatch, useSelector } from "react-redux";
import signupThunk from "../redux/reducers/auth/authReducers/signupThunk.js";


const roles = [
    "Buyer",
    "Agent",
    "Developers",
];

const Signup = () => {
    const [selectedRole, setSelectedRole] = useState("Agent");

    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [formData, setFormData] =
        useState({
            name: "",
            email: "",
            phone: "",
            password: "",
            confirmPassword: "",
        });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const data = await dispatch(signupThunk({
                ...formData,
                role: selectedRole,
            }));
            console.log(data);
            navigate("/sign-in")

        } catch (error) {
            console.log("error in sign up", error);
        }
    };

    return (
        <div
            className="
          w-full
          min-h-[100vh]
          flex
          flex-col
          lg:flex-row
          bg-[#05058C]
        "
        >
            {/* LEFT SECTION */}

            <div
                className="
            hidden
            lg:flex
            lg:w-1/2
            relative
            overflow-hidden
            p-6
          "
            >
                {/* BACKGROUND */}

                <div
                    className="
              absolute
              inset-0
              bg-gradient-to-br
              from-[#02025A]
              via-[#06069E]
              to-[#12003B]
            "
                />

                {/* TOP CIRCLE */}

                <div
                    className="
              absolute
              -top-56
              -left-44
              w-[650px]
              h-[650px]
              rounded-full
              bg-[#2B2BB7]
              opacity-80
            "
                />

                {/* CENTER BLUR */}

                <div
                    className="
              absolute
              top-[180px]
              left-[150px]
              w-[220px]
              h-[220px]
              rounded-full
              bg-[#2D3BFF]
              blur-[120px]
              opacity-60
            "
                />

                {/* BOTTOM CIRCLE */}

                <div
                    className="
              absolute
              -bottom-52
              right-[-120px]
              w-[550px]
              h-[550px]
              rounded-full
              bg-[#0A0038]
            "
                />

                {/* LOGO */}

                <div className="relative z-10">
                    <h1
                        className="
                text-white
                text-[20px]
                font-semibold
              "
                    >
                        Real Estate
                    </h1>
                </div>

                {/* BACK BUTTON */}

                <div
                    className="
              absolute
              top-8
              right-8
              z-10
              flex
              items-center
              gap-2
              text-white
              text-sm
              cursor-pointer
            "
                >
                    <ChevronLeft size={15} />

                    Back to home
                </div>

                {/* LEFT TEXT */}

                <div
                    className="
              relative
              z-10
              mt-auto
              max-w-[320px]
            "
                >
                    <h1
                        className="
                text-white
                text-[28px]
                leading-[40px]
                font-semibold
              "
                    >
                        Join a platform that
                        connects buyers,
                        agents, and developers
                        to simplify every step
                        of the real estate
                        journey.
                    </h1>
                </div>
            </div>

            {/* RIGHT SECTION */}

            <div
                className="
            w-full
            lg:w-1/2
            flex
            items-center
            justify-center
            p-4
            md:p-6
          "
            >
                {/* FORM CARD */}

                <div
                    className="
              w-full
              max-w-[360px]
              bg-white
              rounded-[26px]
              px-5
              py-4
              shadow-2xl
            "
                >
                    {/* HEADING */}

                    <h1
                        className="
                text-[24px]
                font-semibold
                text-[#404040]
              "
                    >
                        Create Your Account
                    </h1>

                    <p
                        className="
                text-[12px]
                text-gray-500
                mt-1
                leading-4
              "
                    >
                        Sign up to explore
                        properties, manage
                        listings, and connect
                        with clients.
                    </p>

                    {/* ROLE SWITCH */}

                    <div
                        className="
                flex
                items-center
                justify-between
                mt-4
                mb-3
              "
                    >
                        {roles.map((role) => (
                            <button
                                key={role}
                                onClick={() =>
                                    setSelectedRole(
                                        role
                                    )
                                }
                                className={`
                    px-4
                    h-8
                    rounded-lg
                    text-xs
                    font-medium
                    transition-all
                    duration-300

                    ${selectedRole ===
                                        role
                                        ? "bg-[#EFE8FF] text-[#8B5CF6]"
                                        : "text-gray-400"
                                    }
                  `}
                            >
                                {role}
                            </button>
                        ))}
                    </div>

                    {/* FORM */}

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-2.5"
                    >
                        {/* FULL NAME */}

                        <div>
                            <label
                                className="
                    text-[11px]
                    font-medium
                    text-[#4B4B4B]
                  "
                            >
                                Full Name
                            </label>

                            <div
                                className="
                    mt-1
                    h-[42px]
                    border
                    border-gray-300
                    rounded-xl
                    flex
                    items-center
                    px-3
                    focus-within:border-[#8B5CF6]
                  "
                            >
                                <User
                                    size={15}
                                    className="text-gray-400"
                                />

                                <input
                                    type="text"
                                    name="name"
                                    value={
                                        formData.name
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter Name"
                                    className="
                      w-full
                      h-full
                      px-2
                      outline-none
                      text-[13px]
                    "
                                />
                            </div>
                        </div>

                        {/* EMAIL */}

                        <div>
                            <label
                                className="
                    text-[11px]
                    font-medium
                    text-[#4B4B4B]
                  "
                            >
                                Email
                            </label>

                            <div
                                className="
                    mt-1
                    h-[42px]
                    border
                    border-gray-300
                    rounded-xl
                    flex
                    items-center
                    px-3
                    focus-within:border-[#8B5CF6]
                  "
                            >
                                <Mail
                                    size={15}
                                    className="text-gray-400"
                                />

                                <input
                                    type="email"
                                    name="email"
                                    value={
                                        formData.email
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter Email"
                                    className="
                      w-full
                      h-full
                      px-2
                      outline-none
                      text-[13px]
                    "
                                />
                            </div>
                        </div>

                        {/* PHONE */}

                        <div>
                            <label
                                className="
                    text-[11px]
                    font-medium
                    text-[#4B4B4B]
                  "
                            >
                                Phone Number
                            </label>

                            <div
                                className="
                    mt-1
                    h-[42px]
                    border
                    border-gray-300
                    rounded-xl
                    flex
                    items-center
                    px-3
                    focus-within:border-[#8B5CF6]
                  "
                            >
                                <Phone
                                    size={15}
                                    className="text-gray-400"
                                />

                                <input
                                    type="text"
                                    name="phone"
                                    value={
                                        formData.phone
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter Phone Number"
                                    className="
                      w-full
                      h-full
                      px-2
                      outline-none
                      text-[13px]
                    "
                                />
                            </div>
                        </div>

                        {/* PASSWORD */}

                        <div>
                            <label
                                className="
                    text-[11px]
                    font-medium
                    text-[#4B4B4B]
                  "
                            >
                                Password
                            </label>

                            <div
                                className="
                    mt-1
                    h-[42px]
                    border
                    border-gray-300
                    rounded-xl
                    flex
                    items-center
                    px-3
                    focus-within:border-[#8B5CF6]
                  "
                            >
                                <Lock
                                    size={15}
                                    className="text-gray-400"
                                />

                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="password"
                                    value={
                                        formData.password
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter Password"
                                    className="
                      w-full
                      h-full
                      px-2
                      outline-none
                      text-[13px]
                    "
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff
                                            size={15}
                                            className="text-gray-400"
                                        />
                                    ) : (
                                        <Eye
                                            size={15}
                                            className="text-gray-400"
                                        />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* CONFIRM PASSWORD */}

                        <div>
                            <label
                                className="
                    text-[11px]
                    font-medium
                    text-[#4B4B4B]
                  "
                            >
                                Confirm Password
                            </label>

                            <div
                                className="
                    mt-1
                    h-[42px]
                    border
                    border-gray-300
                    rounded-xl
                    flex
                    items-center
                    px-3
                    focus-within:border-[#8B5CF6]
                  "
                            >
                                <Lock
                                    size={15}
                                    className="text-gray-400"
                                />

                                <input
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="confirmPassword"
                                    value={
                                        formData.confirmPassword
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Confirm Password"
                                    className="
                      w-full
                      h-full
                      px-2
                      outline-none
                      text-[13px]
                    "
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff
                                            size={15}
                                            className="text-gray-400"
                                        />
                                    ) : (
                                        <Eye
                                            size={15}
                                            className="text-gray-400"
                                        />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* SIGNUP BUTTON */}

                        <button
                            type="submit"
                            className="
                  w-full
                  h-[42px]
                  rounded-xl
                  bg-gradient-to-r
                  from-[#8B5CF6]
                  to-[#7C3AED]
                  text-white
                  text-[13px]
                  font-semibold
                  hover:opacity-95
                  transition-all
                "
                        >
                            Sign Up
                        </button>

                        {/* DIVIDER */}

                        <div
                            className="
                  flex
                  items-center
                  gap-3
                "
                        >
                            <div className="flex-1 h-[1px] bg-gray-200" />

                            <span className="text-[11px] text-gray-400">
                                or
                            </span>

                            <div className="flex-1 h-[1px] bg-gray-200" />
                        </div>

                        {/* SOCIAL BUTTONS */}

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                className="
                    h-[40px]
                    rounded-xl
                    border
                    border-gray-300
                    text-[12px]
                    font-medium
                    flex
                    items-center
                    justify-center
                    gap-2
                  "
                            >
                                <img
                                    src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
                                    alt=""
                                    className="w-4 h-4"
                                />

                                Google
                            </button>

                            <button
                                type="button"
                                className="
                    h-[40px]
                    rounded-xl
                    border
                    border-gray-300
                    text-[12px]
                    font-medium
                    flex
                    items-center
                    justify-center
                    gap-2
                  "
                            >
                                <img
                                    src="https://cdn-icons-png.flaticon.com/512/0/747.png"
                                    alt=""
                                    className="w-4 h-4"
                                />

                                Apple
                            </button>
                        </div>

                        {/* LOGIN */}

                        <p
                            className="
                  text-center
                  text-[11px]
                  text-gray-500
                "
                        >
                            Already have an
                            account?{" "}
                            <span
                                className="
                    text-[#8B5CF6]
                    font-medium
                    cursor-pointer
                  "
                                onClick={() => navigate("/sign-in")}
                            >
                                Sign In
                            </span>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Signup;