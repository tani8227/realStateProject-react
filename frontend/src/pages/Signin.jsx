import React, { useState } from "react";

import { ArrowLeft, Eye, EyeOff, Mail, Lock, } from "lucide-react";
import { Link, useNavigate } from "react-router";
import signinThunk from "../redux/reducers/auth/authReducers/signinThunk.js";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { setToken } from "../redux/reducers/auth/authSlice.js"

const InputField = ({
    label,
    placeholder,
    icon,
    type = "text",
    name,
    value,
    onChange,
}) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    return (
        <div className="space-y-1.5">
            <label className="text-[13px] text-gray-700 font-medium">
                {label}
            </label>

            <div
                className="
          w-full
          h-11
          border
          border-gray-300
          rounded-xl
          flex
          items-center
          px-3
          gap-2
          focus-within:border-violet-500
          transition-all
        "
            >
                {icon}

                <input
                    type={
                        isPassword
                            ? showPassword
                                ? "text"
                                : "password"
                            : type
                    }
                    placeholder={placeholder}
                    name={name}
                    value={value}
                    onChange={onChange}
                    className="
            w-full
            h-full
            outline-none
            text-sm
            bg-transparent
          "
                />

                {isPassword && (
                    <button
                        type="button"
                        onClick={() =>
                            setShowPassword(!showPassword)
                        }
                    >
                        {showPassword ? (
                            <EyeOff
                                size={17}
                                className="text-gray-400"
                            />
                        ) : (
                            <Eye
                                size={17}
                                className="text-gray-400"
                            />
                        )}
                    </button>
                )}
            </div>
        </div>
    );
};

const roles = ["Buyer", "Agent", "Developers"];

const Signin = () => {

    useEffect(() => {
        handleAuth();
    }, [])

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState("Agent");

    const [rememberMe, setRememberMe] = useState(false);

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleAuth = () => {
        const token = localStorage.getItem("token");
        console.log(token);
        if (token) {
            dispatch(setToken({ token: token, isLogin: true }));
            navigate("/agent/dashboard");
        } else {
            navigate("/sign-in");

        }
    }


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };


    const handleLogin = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            alert("Please fill all fields");
            return;
        }
        if (!formData.email || !formData.password) {
            alert("Please fill all fields");
            return;
        }
        try {

            const data = await dispatch(signinThunk({
                ...formData,
                role: selectedRole,
            }));
            if (data) {
                localStorage.setItem("token", data.payload?.token)
            }
            navigate("/agent/dashboard")

        } catch (error) {
            console.log(error);
        }
    };


    return (

        <div
            className="
          w-full
          lg:h-[100vh]
          relative
          flex
          items-center
          justify-center
        "
        >
            {/* BACKGROUND */}

            <div
                className="
            absolute
            inset-0
            bg-[#050564]
            overflow-hidden
          "
            >
                {/* TOP CIRCLE */}

                <div
                    className="
              absolute
              -top-56
              left-[10%]
              w-[700px]
              h-[700px]
              rounded-full
              bg-[#3B3BC7]
              opacity-70
            "
                />

                {/* CENTER BLUR */}

                <div
                    className="
              absolute
              top-[35%]
              left-[20%]
              w-[250px]
              h-[250px]
              rounded-full
              bg-blue-500
              blur-[120px]
              opacity-40
            "
                />

                {/* BOTTOM CIRCLE */}

                <div
                    className="
              absolute
              -bottom-56
              right-[10%]
              w-[700px]
              h-[700px]
              rounded-full
              bg-[#120032]
            "
                />
            </div>

            {/* CONTENT */}

            <div
                className="
            relative
            z-10
            w-full
            h-full
            flex
            flex-col
            lg:flex-row
          "
            >
                {/* LEFT SIDE */}

                <div
                    className="
              hidden
              lg:flex
              lg:w-1/2
              p-8
              xl:p-12
              flex-col
              justify-between
            "
                >
                    {/* TOP */}

                    <div className="flex items-center justify-between">
                        <h1 className="text-white text-xl font-bold">
                            Real Estate
                        </h1>

                        <button
                            className="
                  flex
                  items-center
                  gap-2
                  text-white
                  text-sm
                "
                        >
                            <ArrowLeft size={15} />
                            Back to home
                        </button>
                    </div>

                    {/* BOTTOM TEXT */}

                    <div className="max-w-[450px]">
                        <h1
                            className="
                  text-white
                  text-3xl
                  font-semibold
                  leading-[45px]
                "
                        >
                            Discover, book, and manage
                            properties effortlessly — all in
                            one platform for buyers, agents,
                            and developers.
                        </h1>
                    </div>
                </div>

                {/* RIGHT SIDE */}

                <div
                    className="
              w-full
              lg:w-1/2
              flex
              items-center
              justify-center
              px-4
              py-6
              lg:py-0
            "
                >
                    {/* CARD */}

                    <div
                        className="
                w-full
                max-w-[400px]
                bg-white
                rounded-[28px]
                px-5
                md:px-7
                py-6
                shadow-2xl
              "
                    >
                        {/* MOBILE LOGO */}

                        <div className="lg:hidden text-center mb-6">
                            <h1 className="text-2xl font-bold">
                                Real Estate
                            </h1>
                        </div>

                        {/* ROLE SWITCH */}

                        <div className="flex bg-gray-100 p-1 rounded-xl mb-5">
                            {roles.map((role) => (
                                <button
                                    key={role}
                                    onClick={() =>
                                        setSelectedRole(role)
                                    }
                                    className={`
                      flex-1
                      h-10
                      rounded-lg
                      text-xs
                      md:text-sm
                      font-medium
                      transition-all

                      ${selectedRole === role
                                            ? "bg-violet-500 text-white"
                                            : "text-gray-500"
                                        }
                    `}
                                >
                                    {role}
                                </button>
                            ))}
                        </div>

                        {/* HEADING */}

                        <div className="mb-6">
                            <h1 className="text-2xl font-bold">
                                Welcome Back!
                            </h1>

                            <p className="text-gray-500 text-sm mt-1.5 leading-6">
                                Access your account to explore,
                                manage, and grow your real estate
                                connections.
                            </p>
                        </div>

                        {/* FORM */}

                        <form
                            onSubmit={handleLogin}
                            className="space-y-4"
                        >
                            <InputField
                                label="Email/ Phone number"
                                placeholder="Enter Email/ Phone number"
                                icon={
                                    <Mail
                                        size={17}
                                        className="text-gray-400"
                                    />
                                }
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                            />

                            <div>
                                <InputField
                                    label="Password"
                                    placeholder="Enter Password"
                                    type="password"
                                    icon={
                                        <Lock
                                            size={17}
                                            className="text-gray-400"
                                        />
                                    }
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                />

                                <div className="flex items-center justify-between mt-2">
                                    {/* REMEMBER ME */}

                                    <label className="flex items-center gap-2 text-xs text-gray-600">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={() =>
                                                setRememberMe(
                                                    !rememberMe
                                                )
                                            }
                                        />

                                        Remember me
                                    </label>

                                    {/* FORGOT PASSWORD */}

                                    <button
                                        type="button"
                                        className="
                        text-xs
                        text-violet-500
                        hover:underline
                      "
                                    >
                                        Forgot Password?
                                    </button>
                                </div>
                            </div>

                            {/* LOGIN BUTTON */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="
                    w-full
                    h-11
                    rounded-xl
                    bg-gradient-to-r
                    from-violet-500
                    to-purple-600
                    text-white
                    text-sm
                    font-semibold
                    transition-all
                    duration-300
                    hover:scale-[1.01]
                    disabled:opacity-70
                  "
                            >
                                {loading
                                    ? "Logging In..."
                                    : `Log In as ${selectedRole}`}
                            </button>

                            {/* DIVIDER */}

                            <div className="flex items-center gap-3">
                                <div className="flex-1 h-[1px] bg-gray-200" />

                                <span className="text-gray-400 text-xs">
                                    or
                                </span>

                                <div className="flex-1 h-[1px] bg-gray-200" />
                            </div>

                            {/* SOCIAL BUTTONS */}

                            <div className="grid grid-cols-2 gap-3">
                                {/* GOOGLE */}

                                <button
                                    type="button"

                                    className="
                      h-11
                      border
                      border-gray-300
                      rounded-xl
                      text-xs
                      font-medium
                      flex
                      items-center
                      justify-center
                      gap-2
                      hover:bg-gray-50
                      transition-all
                    "
                                >
                                    <img
                                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                                        alt=""
                                        className="w-4 h-4"
                                    />

                                    Google
                                </button>

                                {/* APPLE */}

                                <button
                                    type="button"
                                    className="
                      h-11
                      border
                      border-gray-300
                      rounded-xl
                      text-xs
                      font-medium
                      flex
                      items-center
                      justify-center
                      gap-2
                      hover:bg-gray-50
                      transition-all
                    "
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="w-4 h-4"
                                    >
                                        <path d="M16.365 1.43c0 1.14-.465 2.224-1.26 3.03-.84.87-2.205 1.53-3.39 1.44-.15-1.11.42-2.295 1.2-3.09.81-.84 2.205-1.47 3.45-1.38zM20.94 17.22c-.57 1.29-.84 1.86-1.575 3-.99 1.53-2.385 3.42-4.125 3.435-1.545.015-1.95-.99-4.05-.975-2.1.015-2.55.99-4.095.975-1.74-.015-3.06-1.725-4.05-3.255-2.775-4.26-3.06-9.255-1.35-11.88 1.215-1.86 3.135-2.955 4.935-2.955 1.83 0 2.985 1.005 4.5 1.005 1.47 0 2.37-1.005 4.485-1.005 1.605 0 3.315.87 4.53 2.37-3.99 2.19-3.345 7.89.795 9.285z" />
                                    </svg>

                                    Apple
                                </button>
                            </div>

                            {/* SIGNUP */}

                            <p className="text-center text-xs text-gray-500 pt-1">
                                Don’t have an account?{" "}
                                <Link to={"/sign-up"}>
                                    <span className="text-violet-600 font-semibold cursor-pointer">
                                        Sign Up
                                    </span>
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signin;