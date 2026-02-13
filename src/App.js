import React, { useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  Beer,
  Layers,
  Music,
  Star,
  CheckCircle,
  XCircle,
  HelpCircle,
  Search,
  Filter,
} from "lucide-react";

const TahoeBarsApp = () => {
  const [selectedArea, setSelectedArea] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const bars = [
    // South Lake Tahoe
    {
      id: 1,
      name: "Classic Cue",
      area: "South Lake Tahoe",
      address: "1961 Lake Tahoe Blvd, South Lake Tahoe, CA",
      phone: "(530) 541-8704",
      website: "https://tahoeclassiccue.com",
      hours: "11:00 AM - 2:00 AM Daily",
      currentlyOpen: true,
      poolTables: true,
      poolDetails: "Multiple billiards tables - $10/hour",
      guinness: "unknown",
      guinessDetails: "Call to confirm Guinness availability",
      features: [
        "Multiple pool tables",
        "Air hockey",
        "Darts",
        "Arcade games",
        "Food menu",
        "Sports on TV",
        "Karaoke nights",
      ],
      specials: [
        "Monday: $6 fish/chicken tacos (11am-10pm)",
        "Monday: $3 Miller cans",
      ],
      vibe: "Family-friendly sports bar with games",
      rating: 4.5,
    },
    {
      id: 2,
      name: "Whiskey Dick's Saloon",
      area: "South Lake Tahoe",
      address: "2660 Lake Tahoe Blvd, South Lake Tahoe, CA",
      phone: "(530) 544-3857",
      website: null,
      hours: "2:00 PM - 2:00 AM Daily",
      currentlyOpen: true,
      poolTables: true,
      poolDetails: "2 pool tables - FREE on Wednesdays!",
      guinness: "unknown",
      guinessDetails: "Full bar - call to confirm Guinness",
      features: [
        "2 pool tables",
        "Darts",
        "Shuffleboard",
        "Table tennis",
        "Free pinball",
        "Live music",
        "No food (nearby options)",
      ],
      specials: [
        "Free pool every Wednesday",
        "Free shuffleboard every Monday",
        "Happy hour 2-6pm & 11pm-close",
      ],
      vibe: "Rowdy dive bar with live music",
      rating: 4.0,
    },
    {
      id: 3,
      name: "Audible's Sports Bar & Gaming",
      area: "South Lake Tahoe",
      address: "South Lake Tahoe, CA",
      phone: "Check website",
      website: "http://audiblestahoe.com",
      hours: "Check website for hours",
      currentlyOpen: true,
      poolTables: "unknown",
      poolDetails: "Call to confirm pool table availability",
      guinness: true,
      guinessDetails: "Guinness on tap - $7",
      features: [
        "Sports bar",
        "Gaming",
        "Full food menu",
        "Ron's Guinness BBQ Sauce",
        "Multiple TVs",
        "Wings & burgers",
      ],
      specials: ["Guinness on draft $7", "Various beer specials"],
      vibe: "Sports bar with gaming",
      rating: 4.3,
    },
    {
      id: 4,
      name: "MacDuff's Pub",
      area: "South Lake Tahoe",
      address: "South Lake Tahoe, CA",
      phone: "Check online",
      website: null,
      hours: "Check online for hours",
      currentlyOpen: "unknown",
      poolTables: "likely",
      poolDetails: "Pub atmosphere - likely has pool",
      guinness: "likely",
      guinessDetails: "Irish pub - likely serves Guinness",
      features: ["Irish pub", "Full bar", "Pub atmosphere"],
      specials: [],
      vibe: "Irish pub",
      rating: 4.0,
    },
    // North Lake Tahoe / Tahoe City
    {
      id: 5,
      name: "Pete 'n Peters",
      area: "Tahoe City",
      address: "Tahoe City, CA",
      phone: "Check website",
      website: "https://petenpeterstahoecity.com",
      hours: "Check website - open since 1976",
      currentlyOpen: true,
      poolTables: true,
      poolDetails: "2 regulation-size pool tables",
      guinness: "unknown",
      guinessDetails: "Full bar - call to confirm",
      features: [
        "2 pool tables",
        "Dart boards",
        "Shuffleboard",
        "Multiple TVs",
        "Pepper's Taqueria next door",
        "Sports bar",
      ],
      specials: ["Solid drink specials daily", "Mexican food from next door"],
      vibe: "Classic sports bar since 1976",
      rating: 4.5,
    },
    {
      id: 6,
      name: "Blue Coyote Bar & Grill",
      area: "Truckee",
      address: "Truckee, CA",
      phone: "Check online",
      website: null,
      hours: "Check online for hours",
      currentlyOpen: true,
      poolTables: "likely",
      poolDetails: "Sports bar - likely has pool tables",
      guinness: "unknown",
      guinessDetails: "Call to confirm",
      features: [
        "20+ TVs",
        "Family-friendly",
        "Full menu",
        "Locally owned",
        "Watch parties",
        "Fundraisers",
      ],
      specials: ["Game day specials"],
      vibe: "Community-focused sports bar",
      rating: 4.4,
    },
    {
      id: 7,
      name: "Tourist Club",
      area: "Truckee",
      address: "Truckee, CA",
      phone: "Check online",
      website: null,
      hours: "Check online for hours",
      currentlyOpen: true,
      poolTables: true,
      poolDetails: "Pool tables available",
      guinness: "unknown",
      guinessDetails: "Dive bar - call to confirm",
      features: ["Pool tables", "Cold drinks", "Local vibe", "No-frills"],
      specials: ["Cheap drinks"],
      vibe: "Locals' favorite dive bar",
      rating: 4.2,
    },
    {
      id: 8,
      name: "Crosby's Tavern & Gaming",
      area: "Incline Village",
      address: "Incline Village, NV",
      phone: "Check online",
      website: null,
      hours: "Closed Wednesdays",
      currentlyOpen: true,
      poolTables: "likely",
      poolDetails: "Bar/restaurant/gaming - likely has pool",
      guinness: "unknown",
      guinessDetails: "Full bar - call to confirm",
      features: [
        "Gaming",
        "Restaurant",
        "Bar",
        "Multiple TVs",
        "All-day brunch",
      ],
      specials: ["Happy hour specials"],
      vibe: "Vegas-style sports bar & gaming",
      rating: 4.3,
    },
    // Olympic Valley
    {
      id: 9,
      name: "The Auld Dubliner",
      area: "Olympic Valley",
      address: "Olympic Valley (Palisades Tahoe), CA",
      phone: "Check website",
      website: null,
      hours: "Seasonal - closes late Oct-early Nov",
      currentlyOpen: "seasonal",
      poolTables: false,
      poolDetails: "No pool tables mentioned",
      guinness: true,
      guinessDetails: "Draft Guinness in 20oz Imperial glasses",
      features: [
        "Irish pub",
        "Guinness on draft",
        "Shepherd's pie",
        "Hot wings",
        "Live music weekends",
        "Weekly karaoke",
        "Sunday breakfast",
      ],
      specials: ["Authentic Irish Guinness service"],
      vibe: "Authentic Irish pub",
      rating: 4.5,
    },
    // Carson City
    {
      id: 10,
      name: "Westside Pour House",
      area: "Carson City",
      address: "Carson City, NV",
      phone: "Check online",
      website: null,
      hours: "Check online for hours",
      currentlyOpen: true,
      poolTables: true,
      poolDetails: "Pool tables in back room",
      guinness: "unknown",
      guinessDetails: "Full bar - call to confirm",
      features: [
        "Pool tables",
        "Karaoke Saturdays",
        "Good music",
        "Friendly staff",
        "Affordable drinks",
      ],
      specials: ["Karaoke every Saturday"],
      vibe: "Packed neighborhood bar",
      rating: 4.3,
    },
    {
      id: 11,
      name: "Polecat Tavern",
      area: "Carson City",
      address: "260 West Winnie Lane, Carson City, NV",
      phone: "Check website",
      website: "https://www.polecattavern.com",
      hours: "Open 7 days at 2pm",
      currentlyOpen: true,
      poolTables: true,
      poolDetails: "Pool tables available",
      guinness: "unknown",
      guinessDetails: "Full bar - call to confirm",
      features: [
        "Pool tables",
        "Board game table",
        "Live music",
        "Open mic",
        "Solos & duos",
        "Relaxed atmosphere",
      ],
      specials: ["Happy hour specials daily"],
      vibe: "Live music venue with games",
      rating: 4.2,
    },
    {
      id: 12,
      name: "The Tap Shack",
      area: "Carson City",
      address: "Carson City, NV",
      phone: "Check website",
      website: "https://thetapshack.beer",
      hours: "Check website for hours",
      currentlyOpen: true,
      poolTables: "likely",
      poolDetails: "Gaming options available",
      guinness: "unknown",
      guinessDetails: "Good beer selection - call to confirm",
      features: [
        "Outdoor heated patio",
        "Gaming",
        "Smoke-free gaming area",
        "Good beer",
        "Live music",
        "Event space",
      ],
      specials: ["Check for live music nights"],
      vibe: "Neighborhood bar with patio",
      rating: 4.4,
    },
    {
      id: 13,
      name: "Lamplighter Bar",
      area: "Carson City",
      address: "Carson City, NV",
      phone: "Check online",
      website: null,
      hours: "Check online for hours",
      currentlyOpen: true,
      poolTables: true,
      poolDetails: "Pool and darts available",
      guinness: "unknown",
      guinessDetails: "Full bar - call to confirm",
      features: [
        "Pool tables",
        "Darts",
        "All-day happy hour",
        "Newly renovated",
        "Neighborhood bar",
      ],
      specials: ["All-day, never-ending happy hour"],
      vibe: "Renovated neighborhood bar",
      rating: 4.1,
    },
    {
      id: 14,
      name: "Ed's Doghouse",
      area: "Carson City",
      address: "Near Carson City Airport, NV",
      phone: "Check online",
      website: null,
      hours: "Check online for hours",
      currentlyOpen: true,
      poolTables: true,
      poolDetails: "Pool tables available",
      guinness: "unknown",
      guinessDetails: "Sports bar - call to confirm",
      features: [
        "Pool tables",
        "Sports bar",
        "Neighborhood vibe",
        "Loved by locals",
        "Character-filled",
      ],
      specials: [],
      vibe: "Neighborhood sports bar with character",
      rating: 4.0,
    },
  ];

  const areas = [
    { value: "all", label: "All Areas" },
    { value: "South Lake Tahoe", label: "South Lake Tahoe" },
    { value: "Tahoe City", label: "Tahoe City / North Shore" },
    { value: "Truckee", label: "Truckee" },
    { value: "Incline Village", label: "Incline Village" },
    { value: "Olympic Valley", label: "Olympic Valley (Palisades)" },
    { value: "Carson City", label: "Carson City" },
  ];

  const filteredBars = bars.filter((bar) => {
    const matchesArea = selectedArea === "all" || bar.area === selectedArea;
    const matchesSearch =
      searchTerm === "" ||
      bar.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bar.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bar.vibe.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesArea && matchesSearch;
  });

  const StatusBadge = ({ status }) => {
    if (status === true)
      return (
        <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
          <CheckCircle size={14} /> Yes
        </span>
      );
    if (status === false)
      return (
        <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-semibold">
          <XCircle size={14} /> No
        </span>
      );
    if (status === "likely")
      return (
        <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-semibold">
          <HelpCircle size={14} /> Likely
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-semibold">
        <HelpCircle size={14} /> Unknown
      </span>
    );
  };

  const OpenBadge = ({ status }) => {
    if (status === true)
      return (
        <span className="inline-flex items-center gap-1 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Open
        </span>
      );
    if (status === "seasonal")
      return (
        <span className="inline-flex items-center gap-1 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Seasonal
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
        Check Hours
      </span>
    );
  };

  const getAreaColor = (area) => {
    const colors = {
      "South Lake Tahoe": "bg-blue-500",
      "Tahoe City": "bg-purple-500",
      Truckee: "bg-green-500",
      "Incline Village": "bg-indigo-500",
      "Olympic Valley": "bg-emerald-600",
      "Carson City": "bg-red-500",
    };
    return colors[area] || "bg-gray-500";
  };

  const stats = {
    total: bars.length,
    poolConfirmed: bars.filter((b) => b.poolTables === true).length,
    guinnessConfirmed: bars.filter((b) => b.guinness === true).length,
    areas: [...new Set(bars.map((b) => b.area))].length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-2xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Beer size={40} />
                Lake Tahoe & Carson City Bars
              </h1>
              <p className="text-xl text-blue-100">
                Pool Tables & Guinness Finder
              </p>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search bars by name, area, or vibe..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>
            <div className="relative">
              <Filter
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white appearance-none cursor-pointer"
              >
                {areas.map((area) => (
                  <option key={area.value} value={area.value}>
                    {area.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {filteredBars.length}
            </div>
            <div className="text-gray-600 font-medium text-sm">Bars Found</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {stats.poolConfirmed}
            </div>
            <div className="text-gray-600 font-medium text-sm">
              Pool Tables Confirmed
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {stats.guinnessConfirmed}
            </div>
            <div className="text-gray-600 font-medium text-sm">
              Guinness Confirmed
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {stats.areas}
            </div>
            <div className="text-gray-600 font-medium text-sm">
              Areas Covered
            </div>
          </div>
        </div>

        {/* Results Count */}
        {filteredBars.length > 0 && (
          <div className="mb-4 text-white text-lg">
            Showing {filteredBars.length}{" "}
            {filteredBars.length === 1 ? "bar" : "bars"}
            {selectedArea !== "all" &&
              ` in ${areas.find((a) => a.value === selectedArea)?.label}`}
          </div>
        )}

        {/* Bar Cards */}
        {filteredBars.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-gray-600 text-lg">
              No bars found matching your criteria. Try adjusting your filters.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBars.map((bar) => (
              <div
                key={bar.id}
                className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`${getAreaColor(bar.area)} h-2`}></div>

                <div className="p-6">
                  <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h2 className="text-2xl font-bold text-gray-900">
                          {bar.name}
                        </h2>
                        <OpenBadge status={bar.currentlyOpen} />
                        <span
                          className={`${getAreaColor(
                            bar.area
                          )} text-white px-3 py-1 rounded-full text-sm font-semibold`}
                        >
                          {bar.area}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 mb-2">
                        <MapPin size={18} className="text-blue-600" />
                        <span className="text-sm">{bar.address}</span>
                      </div>
                      {bar.phone && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone size={18} className="text-green-600" />
                          <a
                            href={`tel:${bar.phone}`}
                            className="text-sm hover:text-blue-600"
                          >
                            {bar.phone}
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <Star
                        className="text-yellow-500 fill-yellow-500"
                        size={20}
                      />
                      <span className="text-xl font-bold text-gray-900">
                        {bar.rating}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 bg-gray-50 p-4 rounded-lg">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Layers className="text-blue-600" size={20} />
                        <span className="font-semibold text-gray-900">
                          Pool Tables:
                        </span>
                        <StatusBadge status={bar.poolTables} />
                      </div>
                      <p className="text-sm text-gray-600 ml-7">
                        {bar.poolDetails}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Beer className="text-amber-700" size={20} />
                        <span className="font-semibold text-gray-900">
                          Guinness:
                        </span>
                        <StatusBadge status={bar.guinness} />
                      </div>
                      <p className="text-sm text-gray-600 ml-7">
                        {bar.guinessDetails}
                      </p>
                    </div>

                    <div className="md:col-span-2">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="text-purple-600" size={20} />
                        <span className="font-semibold text-gray-900">
                          Hours:
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 ml-7">{bar.hours}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Music className="text-indigo-600" size={20} />
                      <span className="font-semibold text-gray-900">Vibe:</span>
                      <span className="text-gray-700">{bar.vibe}</span>
                    </div>

                    <div className="mb-3">
                      <span className="font-semibold text-gray-900 block mb-2">
                        Features:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {bar.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {bar.specials.length > 0 && (
                      <div>
                        <span className="font-semibold text-gray-900 block mb-2">
                          Specials:
                        </span>
                        <ul className="space-y-1">
                          {bar.specials.map((special, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-green-700 font-medium flex items-center gap-2"
                            >
                              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                              {special}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3 flex-wrap pt-4 border-t border-gray-200">
                    {bar.website && (
                      <a
                        href={bar.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                      >
                        Visit Website
                      </a>
                    )}
                    <a
                      href={`https://www.yelp.com/search?find_desc=${encodeURIComponent(
                        bar.name
                      )}&find_loc=${encodeURIComponent(bar.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
                    >
                      View on Yelp
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        bar.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                      Get Directions
                    </a>
                    {bar.phone &&
                      bar.phone !== "Check website" &&
                      bar.phone !== "Check online" && (
                        <a
                          href={`tel:${bar.phone}`}
                          className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium"
                        >
                          Call Now
                        </a>
                      )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Tips */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Pro Tips 🎱🍺
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                <strong>Call ahead</strong> to confirm Guinness availability -
                bars change their draft selections
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                <strong>Whiskey Dick's</strong> (South Lake) has FREE pool on
                Wednesdays!
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                <strong>Pete 'n Peters</strong> (Tahoe City) is a classic since
                1976 with 2 regulation pool tables
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                <strong>Audible's</strong> (South Lake) is confirmed to have
                Guinness on tap for $7
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                <strong>The Auld Dubliner</strong> (Olympic Valley) has
                authentic Irish Guinness but closes seasonally
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                <strong>Carson City</strong> has several bars with pool tables -
                call ahead for Guinness
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                Use the <strong>area filter</strong> to narrow down bars by
                location
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TahoeBarsApp;
