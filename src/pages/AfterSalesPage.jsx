import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaSearch, FaFilter } from "react-icons/fa";
import {
  MdPedalBike,
  MdSportsTennis,
  MdSupportAgent,
  MdRecycling,
} from "react-icons/md";

const AfterSalesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Getting selected service from FeaturedProducts navigate state
  const selectedServiceFromState = location?.state?.selectedService || "";

  const [search, setSearch] = useState("");
  const [selectedService, setSelectedService] = useState(selectedServiceFromState);

  // ✅ Services (React Icons instead of emojis)
  const services = useMemo(
    () => [
      {
        id: "cycle",
        title: "Fitness Equipment",
        badge: "FEATURED",
        desc: "Get your fitness equipment serviced by best technicians with genuine spare parts.",
        icon: MdPedalBike,
        actionText: "BOOK NOW",
        type: "Fitness Equipment",
      },
      {
        id: "restringing",
        title: "Restringing Service",
        desc: "Get the restringing done for any brand Badminton, Tennis or Squash rackets.",
        icon: MdSportsTennis,
        actionText: "BOOK NOW",
        type: "Restringing Service",
      },
      {
        id: "expert",
        title: "Free Expert Advisory",
        desc: "Get an appointment with an expert advisor at a store near you & make easy buying decisions.",
        icon: MdSupportAgent,
        actionText: "BOOK NOW",
        type: "Free Expert Advisory",
      },
      {
        id: "buyback",
        title: "Buyback",
        desc: "Get an estimate for your Bicycle, Scooter, or Fitness equipment and book a visit to the store to sell for buyback.",
        icon: MdRecycling,
        actionText: "GET A QUOTE TODAY",
        type: "Buyback",
      },
    ],
    []
  );

  // ✅ Search Filter
  const filteredServices = useMemo(() => {
    if (!search.trim()) return services;
    const q = search.toLowerCase();
    return services.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        s.type.toLowerCase().includes(q)
    );
  }, [search, services]);

  // ✅ Keep selectedService synced
  useEffect(() => {
    if (selectedServiceFromState) setSelectedService(selectedServiceFromState);
  }, [selectedServiceFromState]);

  // ✅ Banner slider
  const banners = useMemo(
    () => [
      {
        id: 1,
        title: "ASSISTED SHOPPING",
        subtitle: "Get expert advice while choosing from your favourite products.",
        buttonText: "BOOK NOW",
        image:
          "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?auto=format&fit=crop&w=1500&q=80",
      },
      {
        id: 2,
        title: "BUYBACK",
        subtitle: "Sell your old sports gear and contribute to sustainability.",
        buttonText: "GET A QUOTE",
        image:
          "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=1500&q=80",
      },
      {
        id: 3,
        title: "CYCLE SERVICING",
        subtitle: "Professional maintenance & genuine spare parts for your cycle.",
        buttonText: "BOOK NOW",
        image:
          "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1500&q=80",
      },
    ],
    []
  );

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % banners.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [banners.length]);

  // ✅ Handle service open / booking (UPDATED FOR FITNESS EQUIPMENT ROUTING)
  const handleServiceAction = (serviceType) => {
    setSelectedService(serviceType);

    if (serviceType === "Fitness Equipment") {
      // Routes to the new warranty page we just created
      navigate("/fitness-warranty"); 
    } else {
      alert(`Booking Started for: ${serviceType}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* Top Blue Header */}
      <div className="bg-[#2f3fbf] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">
            Hi, Guest
          </h1>
          <p className="text-white/90 mt-1 text-sm sm:text-base font-medium">
            What service are you looking for?
          </p>

          {/* Search Bar */}
          <div className="mt-5 w-full bg-white rounded-md overflow-hidden shadow-md flex items-center">
            <div className="px-3 text-gray-500">
              <FaSearch />
            </div>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-2 py-3 outline-none text-gray-800 placeholder:text-gray-400"
              placeholder={`Searching for "Fitness Equipment"`}
            />

            <button
              className="w-12 h-12 flex items-center justify-center border-l text-gray-600 hover:bg-gray-100 transition"
              title="Filter"
              type="button"
            >
              <FaFilter />
            </button>
          </div>
        </div>
      </div>

      {/* Service Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredServices.map((s) => {
            const Icon = s.icon;

            return (
              <div
                key={s.id}
                className={`bg-white rounded-xl shadow-sm border transition hover:shadow-md ${
                  selectedService === s.type
                    ? "border-blue-500 ring-2 ring-blue-200"
                    : "border-gray-100"
                }`}
              >
                <div className="p-4 flex items-center gap-4">
                  {/* React Icon */}
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                    <Icon className="text-2xl text-blue-600" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900 text-base sm:text-lg">
                        {s.title}
                      </h3>

                      {s.badge && (
                        <span className="text-[10px] font-bold bg-blue-600 text-white px-2 py-[2px] rounded-full">
                          {s.badge}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-gray-600 mt-1 leading-snug">
                      {s.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => handleServiceAction(s.type)}
                    className="text-blue-600 hover:text-blue-800 font-bold text-xl"
                    title="Open"
                  >
                    →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner Slider */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Big Slider */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <div className="relative h-[260px] sm:h-[320px]">
              <img
                src={banners[activeSlide].image}
                alt={banners[activeSlide].title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white max-w-md">
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-wide">
                  {banners[activeSlide].title}
                </h2>
                <p className="mt-2 text-white/90 text-sm sm:text-base">
                  {banners[activeSlide].subtitle}
                </p>

                <button
                  onClick={() => handleServiceAction(selectedService || "Fitness Equipment")}
                  className="mt-4 bg-white text-gray-900 font-bold px-5 py-2 rounded-md hover:bg-gray-100 transition"
                >
                  {banners[activeSlide].buttonText}
                </button>
              </div>

              {/* Slide dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {banners.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      idx === activeSlide ? "bg-white" : "bg-white/40"
                    }`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right small banner */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 flex flex-col">
            <div className="h-[260px] sm:h-[320px] relative">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80"
                alt="Book Service"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="text-2xl font-extrabold uppercase tracking-wider">
                  Book Now
                </h3>
                <p className="text-white/90 mt-1 text-sm">
                  Quick booking for after sales services.
                </p>

                <button
                  onClick={() =>
                    handleServiceAction(selectedService || "Fitness Equipment")
                  }
                  className="mt-4 w-full bg-blue-600 hover:bg-blue-700 transition font-semibold py-2 rounded-md"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Service Bar */}
        {selectedService && (
          <div className="mt-8 bg-white border border-gray-100 rounded-xl shadow-sm p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Selected Service
              </p>
              <h4 className="text-lg font-extrabold text-gray-900">
                {selectedService}
              </h4>
            </div>

            <div className="flex gap-3 w-full sm:w-auto">
              <button
                onClick={() => setSelectedService("")}
                className="w-full sm:w-auto px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 font-semibold text-gray-800 transition"
              >
                Clear
              </button>

              <button
                onClick={() => handleServiceAction(selectedService)}
                className="w-full sm:w-auto px-4 py-2 rounded-md bg-green-600 hover:bg-green-700 font-semibold text-white transition"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AfterSalesPage;