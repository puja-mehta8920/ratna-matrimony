import somyaImage from "@/assets/somya.webp.asset.json";
import ananyaImage from "@/assets/ananya.webp.asset.json";
import meeraImage from "@/assets/meera.webp.asset.json";
import kavyaImage from "@/assets/kavya.webp.asset.json";
import aaravImage from "@/assets/aarav.webp.asset.json";
import rohanImage from "@/assets/rohan.webp.asset.json";
import vikramImage from "@/assets/vikram.webp.asset.json";
import kabirImage from "@/assets/kabir.webp.asset.json";
import heroImage from "@/assets/hero-couple.webp.asset.json";
import successImage from "@/assets/success-story.webp.asset.json";

export const heroCoupleImage = heroImage;
export const successStoryImage = successImage;
export const currentUserImage = aaravImage;

export type Profile = {
  id: string;
  name: string;
  age: number;
  gender: "Female" | "Male";
  height: string;
  religion: string;
  caste: string;
  location: string;
  state: string;
  education: string;
  college: string;
  profession: string;
  company: string;
  income: string;
  maritalStatus: string;
  motherTongue: string;
  image: string;
  verified: boolean;
  online: boolean;
  matchScore: number;
  about: string;
  hobbies: string[];
  fatherOccupation: string;
  motherOccupation: string;
  familyType: string;
  familyStatus: string;
  siblings: string;
  partnerAge: string;
  partnerLocation: string;
  partnerEducation: string;
};

export const profiles: Profile[] = [
  {
    id: "somya-singhal",
    name: "Somya Singhal",
    age: 29,
    gender: "Female",
    height: `5'1"`,
    religion: "Hindu",
    caste: "Vaish",
    location: "Agra",
    state: "Uttar Pradesh",
    education: "B.Com",
    college: "Dayalbagh Educational Institute",
    profession: "Interior Designer",
    company: "Independent practice",
    income: "Not specified",
    maritalStatus: "Never Married",
    motherTongue: "Hindi",
    image: somyaImage.url,
    verified: true,
    online: true,
    matchScore: 94,
    about:
      "An independent and strong individual who believes in balancing a modern outlook with traditional values. Sincere, caring and family-oriented, Somya enjoys dancing, reading, travelling, music, badminton and discovering home-cooked cuisines. Her last holiday was to Kashmir for its scenic beauty and serenity.",
    hobbies: ["Dancing", "Reading", "Travelling", "Badminton"],
    fatherOccupation: "Businessman",
    motherOccupation: "Homemaker",
    familyType: "Nuclear Family",
    familyStatus: "Affluent",
    siblings: "One younger sister, working in IT",
    partnerAge: "29–34 years",
    partnerLocation: "India",
    partnerEducation: "Graduate or above",
  },
  {
    id: "ananya-rao",
    name: "Ananya Rao",
    age: 27,
    gender: "Female",
    height: `5'4"`,
    religion: "Hindu",
    caste: "Brahmin",
    location: "Bengaluru",
    state: "Karnataka",
    education: "MBA",
    college: "Christ University",
    profession: "Product Manager",
    company: "Fintech company",
    income: "₹18–24 lakh",
    maritalStatus: "Never Married",
    motherTongue: "Kannada",
    image: ananyaImage.url,
    verified: true,
    online: false,
    matchScore: 91,
    about:
      "Curious, optimistic and equally happy planning a trek or a quiet Sunday with family. Ananya cares about meaningful work, honest communication and finding humour in everyday life.",
    hobbies: ["Trekking", "Pottery", "Podcasts", "Cooking"],
    fatherOccupation: "Professor",
    motherOccupation: "Doctor",
    familyType: "Nuclear Family",
    familyStatus: "Upper middle class",
    siblings: "One elder brother, married",
    partnerAge: "27–32 years",
    partnerLocation: "Bengaluru, Hyderabad or Chennai",
    partnerEducation: "Postgraduate preferred",
  },
  {
    id: "meera-kapoor",
    name: "Meera Kapoor",
    age: 31,
    gender: "Female",
    height: `5'3"`,
    religion: "Hindu",
    caste: "Khatri",
    location: "New Delhi",
    state: "Delhi",
    education: "CA",
    college: "Institute of Chartered Accountants of India",
    profession: "Finance Consultant",
    company: "Consulting firm",
    income: "₹25–35 lakh",
    maritalStatus: "Never Married",
    motherTongue: "Punjabi",
    image: meeraImage.url,
    verified: true,
    online: true,
    matchScore: 89,
    about:
      "A thoughtful finance professional with a soft spot for old films, bookshops and long conversations over coffee. Meera values kindness, ambition and a partnership where both people keep growing.",
    hobbies: ["Reading", "Classical music", "Yoga", "Films"],
    fatherOccupation: "Retired banker",
    motherOccupation: "Teacher",
    familyType: "Nuclear Family",
    familyStatus: "Upper middle class",
    siblings: "No siblings",
    partnerAge: "31–36 years",
    partnerLocation: "Delhi NCR or open to relocation",
    partnerEducation: "Professional qualification",
  },
  {
    id: "kavya-shah",
    name: "Kavya Shah",
    age: 26,
    gender: "Female",
    height: `5'2"`,
    religion: "Jain",
    caste: "Shwetambar",
    location: "Ahmedabad",
    state: "Gujarat",
    education: "B.Arch",
    college: "CEPT University",
    profession: "Architect",
    company: "Design studio",
    income: "₹10–15 lakh",
    maritalStatus: "Never Married",
    motherTongue: "Gujarati",
    image: kavyaImage.url,
    verified: false,
    online: true,
    matchScore: 86,
    about:
      "Creative, warm and deeply connected to her family. Kavya loves designing thoughtful spaces, sketching while she travels and hosting intimate dinners for the people she loves.",
    hobbies: ["Sketching", "Travel", "Baking", "Dance"],
    fatherOccupation: "Business owner",
    motherOccupation: "Homemaker",
    familyType: "Joint Family",
    familyStatus: "Affluent",
    siblings: "One younger brother",
    partnerAge: "26–31 years",
    partnerLocation: "Gujarat or Mumbai",
    partnerEducation: "Graduate or above",
  },
  {
    id: "aarav-malhotra",
    name: "Aarav Malhotra",
    age: 32,
    gender: "Male",
    height: `5'11"`,
    religion: "Hindu",
    caste: "Khatri",
    location: "New Delhi",
    state: "Delhi",
    education: "MBA",
    college: "IIM Lucknow",
    profession: "Strategy Lead",
    company: "Consumer technology",
    income: "₹35–45 lakh",
    maritalStatus: "Never Married",
    motherTongue: "Hindi",
    image: aaravImage.url,
    verified: true,
    online: true,
    matchScore: 100,
    about:
      "Grounded, curious and family-oriented. Aarav enjoys early morning runs, discovering independent bookstores and cooking Sunday brunch for friends.",
    hobbies: ["Running", "Books", "Cooking", "Travel"],
    fatherOccupation: "Business consultant",
    motherOccupation: "Retired teacher",
    familyType: "Nuclear Family",
    familyStatus: "Upper middle class",
    siblings: "One elder sister, married",
    partnerAge: "26–32 years",
    partnerLocation: "India",
    partnerEducation: "Graduate or above",
  },
  {
    id: "rohan-mehta",
    name: "Rohan Mehta",
    age: 30,
    gender: "Male",
    height: `5'10"`,
    religion: "Hindu",
    caste: "Vaish",
    location: "Mumbai",
    state: "Maharashtra",
    education: "M.Tech",
    college: "IIT Bombay",
    profession: "Engineering Manager",
    company: "Technology company",
    income: "₹30–40 lakh",
    maritalStatus: "Never Married",
    motherTongue: "Gujarati",
    image: rohanImage.url,
    verified: true,
    online: false,
    matchScore: 88,
    about:
      "A calm and dependable person who enjoys building useful things, cycling along the coast and spending unhurried weekends with family.",
    hobbies: ["Cycling", "Photography", "Chess", "Music"],
    fatherOccupation: "Chartered accountant",
    motherOccupation: "Homemaker",
    familyType: "Nuclear Family",
    familyStatus: "Upper middle class",
    siblings: "One younger sister",
    partnerAge: "25–30 years",
    partnerLocation: "Mumbai or open to relocation",
    partnerEducation: "Graduate or above",
  },
  {
    id: "vikram-sethi",
    name: "Vikram Sethi",
    age: 34,
    gender: "Male",
    height: `6'0"`,
    religion: "Sikh",
    caste: "Arora",
    location: "Chandigarh",
    state: "Punjab",
    education: "MBA",
    college: "Delhi School of Economics",
    profession: "Entrepreneur",
    company: "Hospitality business",
    income: "₹40–50 lakh",
    maritalStatus: "Divorced",
    motherTongue: "Punjabi",
    image: vikramImage.url,
    verified: true,
    online: true,
    matchScore: 83,
    about:
      "An easygoing entrepreneur who believes in second chances, direct conversations and showing up for people. He enjoys long drives and hosting family lunches.",
    hobbies: ["Long drives", "Cricket", "Food", "Mentoring"],
    fatherOccupation: "Retired army officer",
    motherOccupation: "Homemaker",
    familyType: "Joint Family",
    familyStatus: "Affluent",
    siblings: "Two elder sisters, both married",
    partnerAge: "28–34 years",
    partnerLocation: "North India",
    partnerEducation: "No preference",
  },
  {
    id: "kabir-nair",
    name: "Kabir Nair",
    age: 28,
    gender: "Male",
    height: `5'9"`,
    religion: "Hindu",
    caste: "Nair",
    location: "Kochi",
    state: "Kerala",
    education: "B.Des",
    college: "NID Ahmedabad",
    profession: "UX Designer",
    company: "Global design consultancy",
    income: "₹15–20 lakh",
    maritalStatus: "Never Married",
    motherTongue: "Malayalam",
    image: kabirImage.url,
    verified: false,
    online: true,
    matchScore: 81,
    about:
      "A playful, thoughtful designer who loves live music, seaside walks and finding the best local food wherever he goes. He hopes for a best friend in a life partner.",
    hobbies: ["Live music", "Illustration", "Swimming", "Food trails"],
    fatherOccupation: "Journalist",
    motherOccupation: "College lecturer",
    familyType: "Nuclear Family",
    familyStatus: "Middle class",
    siblings: "One twin brother",
    partnerAge: "24–29 years",
    partnerLocation: "India or abroad",
    partnerEducation: "Graduate or above",
  },
];

export const matchProfiles = profiles.filter((profile) => profile.id !== "aarav-malhotra");
export const currentUser = profiles.find((profile) => profile.id === "aarav-malhotra")!;

export function getProfile(id: string) {
  return profiles.find((profile) => profile.id === id);
}

export type Plan = {
  id: string;
  name: "Gold" | "Gold Plus" | "Diamond" | "Diamond Plus" | "Platinum Plus";
  duration: string;
  price: number;
  originalPrice: number;
  monthly: number;
  discount: string;
  badge?: "Top Seller" | "Best Value";
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "gold",
    name: "Gold",
    duration: "3 Months",
    price: 681,
    originalPrice: 4540,
    monthly: 227,
    discount: "85% off",
    features: ["Send unlimited messages", "View up to 50 contact numbers", "Unlimited profile views", "Chat with accepted matches"],
  },
  {
    id: "gold-plus",
    name: "Gold Plus",
    duration: "3 Months",
    price: 834,
    originalPrice: 5560,
    monthly: 278,
    discount: "85% off",
    features: ["Send unlimited messages", "View up to 75 contact numbers", "Stand out in search results", "Unlimited profile views"],
  },
  {
    id: "diamond",
    name: "Diamond",
    duration: "6 Months",
    price: 978,
    originalPrice: 6520,
    monthly: 163,
    discount: "85% off",
    features: ["Send unlimited messages", "View up to 100 contact numbers", "Priority customer support", "Unlimited profile views"],
  },
  {
    id: "diamond-plus",
    name: "Diamond Plus",
    duration: "6 Months",
    price: 1230,
    originalPrice: 8199,
    monthly: 205,
    discount: "85% off",
    badge: "Top Seller",
    features: ["Everything in Diamond", "Stand out in search results", "Let matches contact you directly", "Unlimited for accepted matches"],
  },
  {
    id: "platinum-plus",
    name: "Platinum Plus",
    duration: "12 Months",
    price: 1995,
    originalPrice: 13304,
    monthly: 166,
    discount: "85% off",
    badge: "Best Value",
    features: ["Everything in Diamond Plus", "View up to 200 contact numbers", "Premium profile badge", "Unlimited for accepted matches"],
  },
];

export const cities = ["Agra", "Ahmedabad", "Bengaluru", "Chandigarh", "Kochi", "Mumbai", "New Delhi"];
export const religions = ["Hindu", "Jain", "Sikh", "Muslim", "Christian", "Buddhist", "Parsi", "Other"];
export const educationOptions = ["B.Com", "B.Arch", "B.Des", "MBA", "M.Tech", "CA", "Doctorate", "Other"];
export const professionOptions = ["Architect", "Engineering Manager", "Entrepreneur", "Finance Consultant", "Interior Designer", "Product Manager", "UX Designer"];
