export interface IndiaStateInfo {
  slug: string;
  name: string;
  cities: string[];
  priority?: boolean;
}

export const INDIA_STATES: IndiaStateInfo[] = [
  {
    slug: "gujarat",
    name: "Gujarat",
    priority: true,
    cities: [
      "Surat",
      "Ahmedabad",
      "Vadodara",
      "Rajkot",
      "Gandhinagar",
      "GIFT City",
      "Vapi",
      "Ankleshwar",
      "Bharuch",
      "Bhavnagar",
      "Jamnagar",
      "Morbi",
      "Mehsana",
      "Anand",
      "Navsari",
      "Junagadh",
      "Gandhidham",
      "Hazira",
      "Sanand",
      "Dahej",
      "Halol",
      "Mundra",
      "Valsad",
      "Nadiad",
      "Palanpur",
      "Porbandar",
    ],
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    priority: true,
    cities: ["Mumbai", "Pune", "Navi Mumbai", "Thane", "Nagpur", "Nashik"],
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    priority: true,
    cities: ["Bangalore", "Bengaluru", "Mysore", "Mangalore", "Hubli"],
  },
  {
    slug: "telangana",
    name: "Telangana",
    priority: true,
    cities: ["Hyderabad", "Warangal", "Secunderabad"],
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    priority: true,
    cities: ["Chennai", "Coimbatore", "Madurai", "Trichy"],
  },
  {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
    priority: true,
    cities: ["Noida", "Greater Noida", "Lucknow", "Kanpur", "Ghaziabad"],
  },
  {
    slug: "haryana",
    name: "Haryana",
    priority: true,
    cities: ["Gurugram", "Gurgaon", "Faridabad", "Panchkula"],
  },
  {
    slug: "delhi",
    name: "Delhi",
    priority: true,
    cities: ["New Delhi", "Delhi"],
  },
  {
    slug: "kerala",
    name: "Kerala",
    priority: true,
    cities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"],
  },
  {
    slug: "madhya-pradesh",
    name: "Madhya Pradesh",
    cities: ["Indore", "Bhopal", "Gwalior", "Jabalpur"],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    cities: ["Jaipur", "Udaipur", "Jodhpur", "Kota"],
  },
  {
    slug: "west-bengal",
    name: "West Bengal",
    cities: ["Kolkata", "Siliguri", "Durgapur"],
  },
  {
    slug: "chandigarh",
    name: "Chandigarh",
    cities: ["Chandigarh"],
  },
  {
    slug: "odisha",
    name: "Odisha",
    cities: ["Bhubaneswar", "Cuttack", "Rourkela"],
  },
  { slug: "andhra-pradesh", name: "Andhra Pradesh", cities: ["Visakhapatnam", "Vijayawada", "Tirupati"] },
  { slug: "arunachal-pradesh", name: "Arunachal Pradesh", cities: ["Itanagar"] },
  { slug: "assam", name: "Assam", cities: ["Guwahati", "Dibrugarh"] },
  { slug: "bihar", name: "Bihar", cities: ["Patna", "Gaya"] },
  { slug: "chhattisgarh", name: "Chhattisgarh", cities: ["Raipur", "Bhilai"] },
  { slug: "goa", name: "Goa", cities: ["Panaji", "Margao"] },
  { slug: "himachal-pradesh", name: "Himachal Pradesh", cities: ["Shimla", "Dharamshala"] },
  { slug: "jharkhand", name: "Jharkhand", cities: ["Ranchi", "Jamshedpur"] },
  { slug: "manipur", name: "Manipur", cities: ["Imphal"] },
  { slug: "meghalaya", name: "Meghalaya", cities: ["Shillong"] },
  { slug: "mizoram", name: "Mizoram", cities: ["Aizawl"] },
  { slug: "nagaland", name: "Nagaland", cities: ["Kohima", "Dimapur"] },
  { slug: "punjab", name: "Punjab", cities: ["Mohali", "Ludhiana", "Amritsar", "Jalandhar"] },
  { slug: "sikkim", name: "Sikkim", cities: ["Gangtok"] },
  { slug: "tripura", name: "Tripura", cities: ["Agartala"] },
  { slug: "uttarakhand", name: "Uttarakhand", cities: ["Dehradun", "Haridwar"] },
  { slug: "andaman-and-nicobar", name: "Andaman and Nicobar Islands", cities: ["Port Blair"] },
  { slug: "dadra-nagar-haveli-daman-diu", name: "Dadra and Nagar Haveli and Daman and Diu", cities: ["Silvassa", "Daman"] },
  { slug: "jammu-and-kashmir", name: "Jammu and Kashmir", cities: ["Srinagar", "Jammu"] },
  { slug: "ladakh", name: "Ladakh", cities: ["Leh"] },
  { slug: "lakshadweep", name: "Lakshadweep", cities: ["Kavaratti"] },
  { slug: "puducherry", name: "Puducherry", cities: ["Puducherry"] },
];

export const INTERNATIONAL_COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "Netherlands",
  "France",
  "Ireland",
  "Singapore",
  "UAE",
  "Saudi Arabia",
  "Japan",
  "New Zealand",
  "Switzerland",
  "Sweden",
  "Norway",
  "Denmark",
  "Poland",
  "Portugal",
  "Spain",
  "Italy",
  "Worldwide",
];

export const PRIMARY_JOB_KEYWORDS = [
  "Frontend Developer",
  "React Developer",
  "React.js Developer",
  "Next.js Developer",
  "JavaScript Developer",
  "TypeScript Developer",
  "Frontend Engineer",
  "UI Developer",
  "Web Developer",
  "Full Stack Developer",
  "Junior React Developer",
  "Senior React Developer",
  "Next.js Engineer",
];

const CITY_TO_STATE: Record<string, string> = {};
for (const st of INDIA_STATES) {
  for (const c of st.cities) {
    CITY_TO_STATE[c.toLowerCase()] = st.name;
  }
}

export function parseLocation(raw: string): {
  country: string;
  state: string;
  city: string;
  isIndia: boolean;
  isWorldwideRemote: boolean;
} {
  const lower = (raw || "").toLowerCase();

  if (!lower || lower.includes("worldwide") || lower.includes("anywhere") || lower === "remote") {
    return {
      country: "Worldwide",
      state: "",
      city: "",
      isIndia: false,
      isWorldwideRemote: true,
    };
  }

  // Check Indian cities first
  for (const [cityLower, stateName] of Object.entries(CITY_TO_STATE)) {
    if (lower.includes(cityLower)) {
      const normalizedCity = cityLower === "bengaluru" ? "Bangalore" : cityLower === "gurgaon" ? "Gurugram" :
        cityLower.replace(/\b\w/g, (m) => m.toUpperCase());
      return {
        country: "India",
        state: stateName,
        city: normalizedCity,
        isIndia: true,
        isWorldwideRemote: false,
      };
    }
  }

  // Check Indian states
  for (const st of INDIA_STATES) {
    if (lower.includes(st.name.toLowerCase())) {
      return {
        country: "India",
        state: st.name,
        city: "",
        isIndia: true,
        isWorldwideRemote: false,
      };
    }
  }

  if (lower.includes("india") || lower.includes("apac")) {
    return {
      country: "India",
      state: "",
      city: "",
      isIndia: true,
      isWorldwideRemote: false,
    };
  }

  const countryAliases: Array<[string[], string]> = [
    [["united states", "usa", "us only", "san francisco", "new york", "seattle", "austin", "boston", "california"], "United States"],
    [["united kingdom", "uk", "london", "manchester"], "United Kingdom"],
    [["canada", "toronto", "vancouver", "montreal"], "Canada"],
    [["australia", "sydney", "melbourne"], "Australia"],
    [["germany", "berlin", "munich", "hamburg", "frankfurt", "deutschland"], "Germany"],
    [["netherlands", "amsterdam", "rotterdam"], "Netherlands"],
    [["france", "paris", "lyon"], "France"],
    [["ireland", "dublin"], "Ireland"],
    [["singapore"], "Singapore"],
    [["uae", "dubai", "abu dhabi", "united arab emirates"], "UAE"],
    [["saudi arabia", "riyadh"], "Saudi Arabia"],
    [["japan", "tokyo"], "Japan"],
    [["new zealand", "auckland"], "New Zealand"],
    [["switzerland", "zurich", "geneva"], "Switzerland"],
    [["sweden", "stockholm"], "Sweden"],
    [["norway", "oslo"], "Norway"],
    [["denmark", "copenhagen"], "Denmark"],
    [["poland", "warsaw", "krakow"], "Poland"],
    [["portugal", "lisbon", "porto"], "Portugal"],
    [["spain", "madrid", "barcelona"], "Spain"],
    [["italy", "milan", "rome"], "Italy"],
  ];

  for (const [patterns, country] of countryAliases) {
    if (patterns.some((p) => lower.includes(p))) {
      return {
        country,
        state: "",
        city: raw.split(",")[0]?.trim() || "",
        isIndia: false,
        isWorldwideRemote: false,
      };
    }
  }

  return {
    country: raw.includes(",") ? raw.split(",").pop()?.trim() || "Other" : raw.trim(),
    state: "",
    city: raw.includes(",") ? raw.split(",")[0]?.trim() || "" : "",
    isIndia: false,
    isWorldwideRemote: false,
  };
}
