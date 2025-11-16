import group from "../assets/icons/Group 7.svg";
import student from "../assets/icons/Students.svg";
import video from "../assets/icons/videos.svg";
const Info = () => {
  return (
    <section className="p-20 bg-dark flex items-center justify-center">
      <div className="flex flex-wrap gap-10 justify-between items-center relative p-5 w-5/6">
        <img src={group} alt="" className="absolute top-0 left-0 " />
        <div className="list">
          <img src={student} alt="student.svg" />
        </div>
        <div className="list">
          <img src={video} alt="video.svg" />
        </div>
      </div>
    </section>
  );
};

export default Info;
