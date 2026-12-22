import React from "react";
import { Link } from "react-router";
import ScoreCircle from "./ScoreCircle";

const ResumeCard = ({
  resume: { id, companyName, feedback, jobTitle, imagePath },
}: {
  resume: Resume;
}) => {
  return (
    <Link
      to={`/resume/${id}`}
      className="resume-card animate-in fade-in duration-1000 "
    >
      <div className="resume-card-header">
        <div className="flex  flex-col gap-2">
          <h2 className="text-black!  font-bold">{companyName}</h2>
          <h3 className="text-gray-500 text-lg ">{jobTitle}</h3>
        </div>
        <div className="flex shrink-0">
          <ScoreCircle score={feedback.overallScore} />
        </div>
      </div>
      <div className="w-full h-full border-gradient fade-in animate-in duration-1000">
        <img
          src={imagePath}
          alt="resume"
          className="object-cover w-full h-88 max-sm:h-50"
        />
      </div>
    </Link>
  );
};

export default ResumeCard;
