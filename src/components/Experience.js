import React from 'react'
import cognizantLogoSymbol from '../assets/cognizant_logo_symbol.jpeg'
import gfgLogo from '../assets/gfg_logo.png'
import tcsLogo from '../assets/tcs_logo_1.png'

const Experience = () => {
  const experience = [
    {
      designation: "Systems Engineer",
      company: "TATA Consultancy Services",
      startYear: 2026,
      startMonth: "July",
      endYear: null,
      endMonth: null,
      location: "Chennai, India",
      isCurrentlyWorking: true,
      image: tcsLogo,
      description: "Currently working as a System Engineer, contributing to software development and cloud deployment. Involved in building and enhancing applications, and delivering scalable, reliable cloud-based solutions.",
    },
    {
      designation: "Software Engineer Trainee",
      company: "Cognizant",
      startYear: 2025,
      startMonth: "March",
      endYear: 2026,
      endMonth: "July",
      location: "Chennai, India",
      isCurrentlyWorking: false,
      image: cognizantLogoSymbol,
      description: "Worked as a junior Software Engineer, contributing to enterprise-level applications and collaborating with cross-functional teams to deliver high-quality solutions.",
    },
    {
      designation: "Campus Ambassador",
      company: "Geeks For Geeks",
      startYear: 2022,
      startMonth: "December",
      endYear: 2023,
      endMonth: "December",
      location: "Remote",
      isCurrentlyWorking: false,
      image: gfgLogo,
      description: "Represented GeeksforGeeks on campus, organized coding events, workshops, and helped students enhance their DSA and programming skills.",
    }
  ]

  const calculateYOE = (startYear, startMonth, endYear, endMonth) => {
    const monthOrder = {
      January: 1, February: 2, March: 3, April: 4,
      May: 5, June: 6, July: 7, August: 8,
      September: 9, October: 10, November: 11, December: 12
    };

    let toYear, toMonth;

    if (endYear === null || endMonth === null) {
      const now = new Date();
      toYear = now.getFullYear();
      toMonth = now.getMonth() + 1;
    } else {
      toYear = endYear;
      toMonth = monthOrder[endMonth];
    }

    const totalMonths =
      (toYear - startYear) * 12 + (toMonth - monthOrder[startMonth]);

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    if (years === 0) return `${months} mo`;
    if (months === 0) return `${years} yr`;
    return `${years} yr ${months} mo`;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div
        className="block lg:hidden w-full h-[1px]
        bg-gradient-to-r from-transparent
        via-customGreen to-transparent animate-pulse mb-6"
      />

      <h1 className="text-4xl font-bold text-customPink mb-14 text-center animate-fade-left font-cursive">
        Places That Trusted Me 🤗
      </h1>

      <div className="relative animate-fade-right">
        {experience.map((exp, idx) => (
          <div key={idx} className="flex items-stretch gap-4 sm:gap-6">
            
            {/* Left Timeline Rail */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="relative flex items-center justify-center w-10 h-10 flex-shrink-0 mt-1">
                <div className="absolute w-10 h-10 rounded-full border-2 border-dashed border-gray-400" />
                {exp.isCurrentlyWorking
                  ? <div className="w-4 h-4 rounded-full bg-teal-500 z-10" />
                  : <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />}
              </div>

              {idx < experience.length - 1 && (
                <div className="flex-1 w-px border-l-2 border-dashed border-gray-400 my-2" />
              )}
            </div>

            {/* Right Experience Card */}
            <div
              className={`flex-1 bg-white/5 backdrop-blur-md border border-customGreen/40 shadow-lg p-5 sm:p-6
                          rounded-ss-lg rounded-ee-lg rounded-se-3xl rounded-es-3xl
                          hover:scale-[1.01] transition-transform duration-300
                          ${idx < experience.length - 1 ? "mb-8" : ""}`}>
                            
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white/10 p-1.5 flex items-center justify-center flex-shrink-0">
                    <img
                      src={exp.image}
                      alt={exp.company}
                      className="w-full h-full object-contain rounded"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-customGreen leading-snug">
                      {exp.designation}
                    </h3>
                    <p className="text-white/80 font-semibold text-sm">
                      {exp.company}
                    </p>
                  </div>
                </div>

                {/* Duration & Date */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 text-xs sm:text-sm">
                  <span className="text-customTeal font-semibold bg-white/10 px-3 py-1 rounded-full">
                    {calculateYOE(exp.startYear, exp.startMonth, exp.endYear, exp.endMonth)}
                  </span>
                  <span className="text-gray-400">
                    {exp.startMonth} {exp.startYear} -{" "}
                    {exp.isCurrentlyWorking ? "Present" : `${exp.endMonth} ${exp.endYear}`}
                  </span>
                </div>
              </div>

              {/* Location Tag */}
              <p className="text-sm text-gray-400 mb-3">
                 📍 {exp.location}
              </p>

              {/* Description */}
              <p className="text-gray-300 leading-relaxed text-sm">
                {exp.description}
              </p>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Experience