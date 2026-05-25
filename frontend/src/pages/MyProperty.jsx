import React from "react";
import { useNavigate } from "react-router";
import {
  Search,
  Bell,
  Plus,
  MapPin,
  SquareChartGantt,
  Users,
  House,
  Pencil,
  Trash2,
} from "lucide-react";

const properties = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop",
    title: "Skyline Tower",
    location:
      "Arera Colony, Bhopal",
    price: "$840,000",
    status: "Ready to move",
    tag: "For Sale",
    sold: "38 / 50",
    enquiries: 20,
    visits: "1.2K",
    booking: 38,
  },

  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop",
    title: "Skyline Tower",
    location:
      "Arera Colony, Bhopal",
    price: "$840,000",
    status:
      "Under Construction",
    tag: "For Sale",
    sold: "38 / 50",
    enquiries: 20,
    visits: "1.2K",
    booking: 38,
    progress: 65,
  },

  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop",
    title: "Skyline Tower",
    location:
      "Arera Colony, Bhopal",
    price: "$840,000",
    status: "Ready to move",
    tag: "For Rent",
    sold: "38 / 50",
    enquiries: 20,
    visits: "1.2K",
    booking: 38,
  },
];

const MyProperties = () => {

    const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* TOP HEADER */}

      <div
        className="
          flex
          items-center
          justify-between
          mb-8
        "
      >
        <h1
          className="
            text-[32px]
            font-semibold
            text-[#1D1D1D]
          "
        >
          My Properties
        </h1>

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

      {/* SEARCH */}

      <div
        className="
          flex
          flex-col
          lg:flex-row
          gap-4
          mb-8
        "
      >
        <div
          className="
            flex-1
            flex
            items-center
            gap-3
          "
        >
          {/* SEARCH INPUT */}

          <div
            className="
              flex-1
              h-[56px]
              bg-white
              rounded-2xl
              px-5
              flex
              items-center
              border
              border-gray-200
            "
          >
            <Search
              size={18}
              className="text-gray-400"
            />

            <input
              type="text"
              placeholder="Search property"
              className="
                flex-1
                h-full
                px-3
                outline-none
                text-[15px]
                bg-transparent
              "
            />
          </div>

          {/* SEARCH BUTTON */}

          <button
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
            <Search size={16} />

            Search
          </button>
        </div>

        {/* ADD PROPERTY */}

        <button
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
            justify-center
            gap-2
            font-medium
          "
          onClick={()=>navigate("/agent/basic-details")}
        >
          <Plus size={18} />

          Add New Property
        </button>
      </div>

      {/* PROPERTY GRID */}

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-6
        "
      >
        {properties.map((item) => (
          <div
            key={item.id}
            className="
              bg-white
              rounded-[28px]
              p-4
              shadow-sm
            "
          >
            {/* IMAGE */}

            <div className="relative">
              <img
                src={item.image}
                alt=""
                className="
                  w-full
                  h-[220px]
                  rounded-[22px]
                  object-cover
                "
              />

              {/* BADGES */}

              <div
                className="
                  absolute
                  top-3
                  left-3
                  flex
                  gap-2
                "
              >
                <span
                  className="
                    px-3
                    py-1
                    rounded-full
                    text-[11px]
                    bg-[#DDFCEF]
                    text-[#0F9D58]
                  "
                >
                  {item.status}
                </span>

                <span
                  className="
                    px-3
                    py-1
                    rounded-full
                    text-[11px]
                    bg-[#FFE9E9]
                    text-[#FF4D4F]
                  "
                >
                  {item.tag}
                </span>
              </div>

              {/* ACTIONS */}

              <div
                className="
                  absolute
                  top-3
                  right-3
                  flex
                  gap-2
                "
              >
                <button
                  className="
                    w-8
                    h-8
                    rounded-full
                    bg-white
                    flex
                    items-center
                    justify-center
                  "
                >
                  <Pencil
                    size={14}
                    className="text-[#FFB800]"
                  />
                </button>

                <button
                  className="
                    w-8
                    h-8
                    rounded-full
                    bg-white
                    flex
                    items-center
                    justify-center
                  "
                >
                  <Trash2
                    size={14}
                    className="text-[#FF4D4F]"
                  />
                </button>
              </div>
            </div>

            {/* CONTENT */}

            <div className="mt-4">
              <h2
                className="
                  text-[24px]
                  font-semibold
                  text-[#1D1D1D]
                "
              >
                {item.title}
              </h2>

              <div
                className="
                  flex
                  items-center
                  gap-1
                  mt-1
                  text-gray-400
                  text-[14px]
                "
              >
                <MapPin size={14} />

                {item.location}
              </div>

              {/* PRICE */}

              <div
                className="
                  flex
                  items-center
                  justify-between
                  mt-4
                "
              >
                <h1
                  className="
                    text-[28px]
                    font-bold
                    text-[#8B5CF6]
                  "
                >
                  {item.price}
                </h1>

                <span
                  className="
                    text-gray-400
                    text-[13px]
                  "
                >
                  Units Sold:
                  {item.sold}
                </span>
              </div>

              {/* PROGRESS */}

              {item.progress && (
                <div className="mt-4">
                  <div
                    className="
                      flex
                      justify-between
                      text-[13px]
                      mb-2
                    "
                  >
                    <span>
                      {item.progress}%
                      complete
                    </span>
                  </div>

                  <div
                    className="
                      h-2
                      bg-gray-100
                      rounded-full
                    "
                  >
                    <div
                      className="
                        h-2
                        rounded-full
                        bg-[#8B5CF6]
                      "
                      style={{
                        width: `${item.progress}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* STATS */}

              <div
                className="
                  grid
                  grid-cols-3
                  gap-3
                  mt-5
                "
              >
                <div
                  className="
                    bg-[#F8F8F8]
                    rounded-2xl
                    p-3
                  "
                >
                  <SquareChartGantt
                    size={18}
                    className="text-gray-500"
                  />

                  <h3
                    className="
                      mt-2
                      font-semibold
                    "
                  >
                    {item.enquiries}
                  </h3>

                  <p
                    className="
                      text-[12px]
                      text-gray-400
                    "
                  >
                    Enquiries
                  </p>
                </div>

                <div
                  className="
                    bg-[#F8F8F8]
                    rounded-2xl
                    p-3
                  "
                >
                  <Users
                    size={18}
                    className="text-gray-500"
                  />

                  <h3
                    className="
                      mt-2
                      font-semibold
                    "
                  >
                    {item.visits}
                  </h3>

                  <p
                    className="
                      text-[12px]
                      text-gray-400
                    "
                  >
                    Visit
                  </p>
                </div>

                <div
                  className="
                    bg-[#F8F8F8]
                    rounded-2xl
                    p-3
                  "
                >
                  <House
                    size={18}
                    className="text-gray-500"
                  />

                  <h3
                    className="
                      mt-2
                      font-semibold
                    "
                  >
                    {item.booking}
                  </h3>

                  <p
                    className="
                      text-[12px]
                      text-gray-400
                    "
                  >
                    Booking
                  </p>
                </div>
              </div>

              {/* BUTTONS */}

              <div
                className="
                  flex
                  gap-3
                  mt-5
                "
              >
                {item.progress && (
                  <button
                    className="
                      flex-1
                      h-[50px]
                      rounded-2xl
                      bg-[#F1EBFF]
                      text-[#8B5CF6]
                      font-medium
                    "
                  >
                    Add Update
                  </button>
                )}

                <button
                  className="
                    flex-1
                    h-[50px]
                    rounded-2xl
                    bg-gradient-to-r
                    from-[#9B6BFF]
                    to-[#7C3AED]
                    text-white
                    font-medium
                  "
                >
                  View Detail
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyProperties;