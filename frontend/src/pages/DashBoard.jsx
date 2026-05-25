import React from "react";

import {
  Bell,
  Search,
  ArrowUpRight,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
} from "recharts";
import { useSelector } from "react-redux";

const data = [
  { month: "Jan", value: 6 },
  { month: "Feb", value: 12 },
  { month: "Mar", value: 18 },
  { month: "Apr", value: 14 },
  { month: "May", value: 16 },
  { month: "Jun", value: 4 },
  { month: "Jul", value: 12 },
];

const Dashboard = () => {

  const token = localStorage.getItem("token")

  return (
    <div className="w-full">
      {/* HEADER */}

      <div
        className="
          flex
          items-center
          justify-between
          mb-6
        "
      >
        {/* LEFT */}

        <h1
          className="
            text-[30px]
            font-semibold
            text-[#1D1D1D]
          "
        >
          Dashboard
        </h1>

        {/* RIGHT */}

        <div
          className="
            flex
            items-center
            gap-4
          "
        >
          {/* SEARCH */}

          <div
            className="
              w-[340px]
              h-[48px]
              rounded-2xl
              bg-white
              border
              border-gray-100
              px-4
              flex
              items-center
              gap-3
            "
          >
            <Search
              size={18}
              className="text-gray-400"
            />

            <input
              type="text"
              placeholder="Search property or lead"
              className="
                w-full
                bg-transparent
                outline-none
                text-sm
              "
            />
          </div>

          <div
            className="
              w-11
              h-11
              rounded-full
              bg-white
              flex
              items-center
              justify-center
            "
          >
            <Bell
              size={20}
              className="text-gray-500"
            />
          </div>

          {/* PROFILE */}

          <img
            src="https://i.pravatar.cc/100"
            alt=""
            className="
              w-11
              h-11
              rounded-full
              object-cover
            "
          />
        </div>
      </div>

      {/* HERO */}

      <div
        className="
          w-full
          h-[220px]
          rounded-[32px]
          bg-[#EFE7FF]
          p-8
          flex
          items-center
          justify-between
          overflow-hidden
          relative
        "
      >
        {/* LEFT */}

        <div className="z-10">
          <p
            className="
              text-gray-500
              text-sm
            "
          >
            Welcome back!
          </p>

          <h2
            className="
              text-[32px]
              font-bold
              text-[#8B5CF6]
              mt-1
            "
          >
           Hello
          </h2>

          <p
            className="
              text-gray-500
              mt-3
            "
          >
            Here's what's happening
            with your properties
            today.
          </p>

          <button
            className="
              mt-6
              h-[50px]
              px-7
              rounded-2xl
              bg-gradient-to-r
              from-[#9B6BFF]
              to-[#7C3AED]
              text-white
              font-medium
            "
          >
            View All Properties
          </button>
        </div>

        {/* IMAGE */}

        <img
          src="https://cdn-icons-png.flaticon.com/512/1040/1040230.png"
          alt=""
          className="
            w-[280px]
            object-contain
          "
        />
      </div>

      {/* STATS */}

      <div
        className="
          grid
          grid-cols-4
          gap-5
          mt-6
        "
      >
        <StatCard
          title="Total Properties"
          value="15"
          sub="2 Property added this month"
        />

        <StatCard
          title="Active Leads"
          value="24"
          sub="5 new enquiries this week"
        />

        <StatCard
          title="Total Earnings"
          value="$480,000.00"
          sub="↑ 5% growth this month"
        />

        <StatCard
          title="Ongoing Properties"
          value="6"
          sub="1 project nearing completion"
        />
      </div>

      {/* BOTTOM */}

      <div
        className="
          grid
          grid-cols-2
          gap-6
          mt-6
        "
      >
        {/* PROJECTS */}

        <div
          className="
            bg-white
            rounded-[28px]
            p-6
          "
        >
          {/* HEADER */}

          <div
            className="
              flex
              items-center
              justify-between
              mb-6
            "
          >
            <h2
              className="
                text-[22px]
                font-semibold
              "
            >
              Ongoing Projects
            </h2>

            <button
              className="
                w-9
                h-9
                rounded-full
                bg-[#F5F3FF]
                flex
                items-center
                justify-center
              "
            >
              <ArrowUpRight
                size={18}
                className="text-[#8B5CF6]"
              />
            </button>
          </div>

          {/* ITEMS */}

          <div className="space-y-5">
            <ProjectCard
              image="https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop"
              title="Skyline Tower"
              progress="65%"
            />

            <ProjectCard
              image="https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop"
              title="Skyline Tower"
              progress="40%"
            />

            <ProjectCard
              image="https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop"
              title="Skyline Tower"
              progress="32%"
            />
          </div>
        </div>

        {/* REVENUE */}

        <div
          className="
            bg-white
            rounded-[28px]
            p-6
          "
        >
          {/* HEADER */}

          <div
            className="
              flex
              items-center
              justify-between
              mb-6
            "
          >
            <h2
              className="
                text-[22px]
                font-semibold
              "
            >
              Total Revenue
            </h2>

            <div
              className="
                flex
                gap-2
              "
            >
              <button
                className="
                  px-3
                  py-1
                  rounded-full
                  bg-gray-100
                  text-xs
                "
              >
                Week
              </button>

              <button
                className="
                  px-3
                  py-1
                  rounded-full
                  bg-[#8B5CF6]
                  text-white
                  text-xs
                "
              >
                Month
              </button>

              <button
                className="
                  px-3
                  py-1
                  rounded-full
                  bg-gray-100
                  text-xs
                "
              >
                Year
              </button>
            </div>
          </div>

          {/* CHART */}

          <div className="h-[300px]">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart data={data}>
                <XAxis
                  dataKey="month"
                />

                <Bar
                  dataKey="value"
                  radius={[10, 10, 0, 0]}
                  fill="#8B5CF6"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* TABLE + SUMMARY */}

      <div
        className="
          grid
          grid-cols-2
          gap-6
          mt-6
        "
      >
        {/* TABLE */}

        <div
          className="
            bg-white
            rounded-[28px]
            p-6
          "
        >
          <h2
            className="
              text-[22px]
              font-semibold
              mb-6
            "
          >
            Leads Snapshot
          </h2>

          <table className="w-full">
            <thead>
              <tr
                className="
                  text-left
                  text-gray-400
                  text-sm
                "
              >
                <th className="pb-4">
                  Lead Name
                </th>

                <th className="pb-4">
                  Property
                </th>

                <th className="pb-4">
                  Status
                </th>

                <th className="pb-4">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {[1, 2, 3, 4].map(
                (item) => (
                  <tr
                    key={item}
                    className="text-sm"
                  >
                    <td className="py-4">
                      Arjun Mehta
                    </td>

                    <td>
                      Ocean View
                    </td>

                    <td className="text-orange-500">
                      Interested
                    </td>

                    <td>
                      <button
                        className="
                          px-4
                          py-2
                          rounded-xl
                          bg-[#F5F3FF]
                          text-[#8B5CF6]
                        "
                      >
                        View
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>

        {/* FACILITY */}

        <div
          className="
            bg-white
            rounded-[28px]
            p-6
          "
        >
          <h2
            className="
              text-[22px]
              font-semibold
              mb-6
            "
          >
            Facility Summary
          </h2>

          <div className="space-y-5">
            {[1, 2].map(
              (item) => (
                <div
                  key={item}
                  className="
                    border
                    border-gray-100
                    rounded-2xl
                    p-5
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                    "
                  >
                    <div>
                      <h3
                        className="
                          font-semibold
                        "
                      >
                        Skyline Tower
                      </h3>
                      
                      <p
                        className="
                          text-sm
                          text-gray-400
                          mt-1
                        "
                      >
                        Managed by:
                        UrbanCore
                        Facilities
                      </p>
                    </div>

                    <span
                      className="
                        px-4
                        py-1
                        rounded-full
                        bg-green-100
                        text-green-600
                        text-sm
                      "
                    >
                      Active
                    </span>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      mt-5
                    "
                  >
                    <p
                      className="
                        text-sm
                        text-gray-400
                      "
                    >
                      Last Update:
                      5 days ago
                    </p>

                    <p
                      className="
                        text-sm
                        font-medium
                        text-[#8B5CF6]
                      "
                    >
                      16/24 Task
                      Complete
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* STAT CARD */

const StatCard = ({
  title,
  value,
  sub,
}) => {
  return (
    <div
      className="
        bg-white
        rounded-[24px]
        p-6
      "
    >
      <p
        className="
          text-gray-400
          text-sm
        "
      >
        {title}
      </p>

      <h2
        className="
          text-[32px]
          font-bold
          mt-2
          text-[#1D1D1D]
        "
      >
        {value}
      </h2>

      <p
        className="
          text-sm
          text-gray-400
          mt-2
        "
      >
        {sub}
      </p>
    </div>
  );
};

/* PROJECT CARD */

const ProjectCard = ({
  image,
  title,
  progress,
}) => {
  return (
    <div
      className="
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
          gap-4
        "
      >
        <img
          src={image}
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
              font-semibold
              text-[#1D1D1D]
            "
          >
            {title}
          </h3>

          <p
            className="
              text-sm
              text-gray-400
              mt-1
            "
          >
            589 Richmond Ford,
            Lake Northern
          </p>
        </div>
      </div>

      {/* RIGHT */}

      <div className="text-right">
        <p
          className="
            text-[#8B5CF6]
            font-semibold
          "
        >
          {progress}
        </p>

        <button
          className="
            mt-3
            px-5
            py-2
            rounded-xl
            bg-[#F5F3FF]
            text-[#8B5CF6]
            text-sm
          "
        >
          Add Update
        </button>
      </div>
    </div>
  );
};

export default Dashboard;