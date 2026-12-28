import cafeImage from "../assets/jobs/cafeAssistant.jpg";
import dataEntryImage from "../assets/jobs/dataEntry.jpg";
import mathTutorImage from "../assets/jobs/mathTutor.jpg";
import salesImage from "../assets/jobs/salesAssistant.jpg";

export const jobs = [
  {
    id: 1,
    jobTitle: "Cafe Assistant",
    companyName: "Urban Cafe",
    location: "Colombo 07",
    pay: "Rs. 800 / day",
    jobType: "Part-time",
    postedDaysAgo: 2,
    imageUrl: cafeImage,
  },
  {
    id: 2,
    jobTitle: "Data Entry Assistant",
    companyName: "Tech Solutions",
    location: "Colombo 05",
    pay: "Rs. 600 / day",
    jobType: "Remote",
    postedDaysAgo: 3,
    imageUrl: dataEntryImage,
  },
  {
    id: 3,
    jobTitle: "Math Tutor",
    companyName: "Study Hub",
    location: "Colombo 07",
    pay: "Rs. 1,000 / hour",
    jobType: "Tutoring",
    postedDaysAgo: 4,
    imageUrl: mathTutorImage,
  },
  {
    id: 4,
    jobTitle: "Sales Assistant",
    companyName: "Fashion House",
    location: "Colombo 03",
    pay: "Rs. 700 / day",
    jobType: "Retail",
    postedDaysAgo: 5,
    imageUrl: salesImage,
  },
];