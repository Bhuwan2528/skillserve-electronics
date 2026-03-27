import React, { useEffect } from 'react'
import './Choose.css'
import advance from '../../assets/Advanced.png'
import hands from '../../assets/blog.png'
import individual from '../../assets/indvidual.png'
import AOS from "aos";
import "aos/dist/aos.css";

/* fallback content */

const fallbackChoose = [
  {
    image: "https://media.istockphoto.com/id/1919863292/photo/e-learning-education-internet-lessons-and-online-learning-with-webinars-video-tutorials.jpg?s=612x612&w=0&k=20&c=zWAqp6FGH-zm6b0Os_CssxubtrgKh1MyFeMgelFZbOg=",
    title: "Learn What Electronics & Robotics Industry Actually Needs",
    description:
      "At SkillServe, this course is designed around real industry requirements, not just theory. You learn electronic circuits, microcontrollers, sensors, and robotics systems exactly the way companies expect. The focus is on building strong practical knowledge so you become job-ready from day one with skills that are directly used in real electronics and automation projects.",
  },
  {
    image: "https://media.istockphoto.com/id/1294339664/photo/on-the-desk-personal-computer-showing-infrastructure-system-control-on-its-display-in.jpg?s=612x612&w=0&k=20&c=s9ZiRPmFKxRBdRu2EAeh-HI_m7YSVd8TxLzXyJpMoU0=",
    title: "Work on Real Circuits & Robotics Projects",
    description:
      "SkillServe follows a practical-first approach where you learn by building real electronic circuits and robotic systems. From assembling components and programming microcontrollers to interfacing sensors and developing working robots, you gain hands-on experience through live practice and real-world projects. This builds confidence and prepares you for actual electronics and robotics environments.",
  },
  {
    image: "https://t3.ftcdn.net/jpg/02/76/26/88/360_F_276268861_Y4ZHLZuZoXVkrXsjaHkaJn7xbE57dz81.jpg",
    title: "Get Certified, Skilled & Industry-Ready Faster",
    description:
      "With NSQF-aligned training, you gain both practical skills and a recognized certification that adds real value to your career. Along with hands-on projects, exposure to embedded systems and robotics, and industry-relevant workflows, you become ready to work in electronics companies, automation industries, and robotics-based roles. This course helps you move faster from learning to earning with confidence and professional-level skills.",
  }
];

const Choose = ({ data }) => {

  useEffect(() => {

    const isMobile = window.innerWidth <= 768;

    AOS.init({
      offset: isMobile ? 50 : 300,
      duration: 1000,
      once: false
    });

  }, []);

  /* agar server data nahi hai to fallback use hoga */

  const chooseData = data && data.length ? data : fallbackChoose;

  return (

    <div className='choose'>

      <h4>Why Choose Us</h4>

{chooseData.map((item, index) => (

  <div
    className="choose-card"
    key={index}
    data-aos="fade-up"
    data-aos-delay="200"
    data-aos-anchor-placement="top-bottom"
  >

    <div className="card-left">
      <img src={item.image || individual} alt={item.title || "choose"} />
    </div>

    <div className="card-right">
      <h3>{item.title || "Default Title"}</h3>

      <p
        dangerouslySetInnerHTML={{
          __html: item?.description || "Default description"
        }}
      ></p>

    </div>

  </div>

))}

    </div>
  )
}

export default Choose