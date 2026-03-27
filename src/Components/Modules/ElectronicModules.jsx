import React from 'react'
import './Modules.css'
import {
  FaMicrochip,
  FaCogs,
  FaTools,
  FaProjectDiagram,
  FaLaptopCode,
  FaIndustry,
  FaWrench,
  FaRobot,
  FaBolt,
  FaClipboardCheck,
  FaShieldAlt,
  FaDraftingCompass
} from "react-icons/fa";

const modules = [
  { icon: <FaBolt />, name: "Introduction to Electronics & Robotronics" },
  { icon: <FaMicrochip />, name: "Basic Electronic Components" },
  { icon: <FaTools />, name: "Circuit Design Fundamentals" },
  { icon: <FaDraftingCompass />, name: "Reading Circuit Diagrams" },
  { icon: <FaClipboardCheck />, name: "Safety Practices in Electronics" },
  { icon: <FaIndustry />, name: "Applications in Industry" },

  { icon: <FaLaptopCode />, name: "Introduction to Microcontrollers" },
  { icon: <FaMicrochip />, name: "Embedded Systems Basics" },
  { icon: <FaProjectDiagram />, name: "Programming Logic & Flow" },
  { icon: <FaCogs />, name: "Input/Output Interfacing" },
  { icon: <FaWrench />, name: "Sensor Integration" },
  { icon: <FaClipboardCheck />, name: "Testing & Debugging" },

  { icon: <FaRobot />, name: "Introduction to Robotics" },
  { icon: <FaCogs />, name: "Robot Components & Working" },
  { icon: <FaTools />, name: "Motor Control & Drivers" },
  { icon: <FaProjectDiagram />, name: "Robotics Programming Basics" },
  { icon: <FaClipboardCheck />, name: "System Integration" },
  { icon: <FaIndustry />, name: "Industrial Robotics Applications" },

  { icon: <FaLaptopCode />, name: "IoT Basics & Smart Systems" },
  { icon: <FaMicrochip />, name: "Wireless Communication Basics" },
  { icon: <FaShieldAlt />, name: "Maintenance & Troubleshooting" },
  { icon: <FaProjectDiagram />, name: "Live Robotics Projects" },
  { icon: <FaClipboardCheck />, name: "Interview Preparation" },
  { icon: <FaRobot />, name: "Job Readiness & Industry Exposure" }
];

const ElectronicModules = () => {
  return (
    <div className="cnc-modules">

      <svg width="0" height="0">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(150, 0, 255)" />
            <stop offset="100%" stopColor="rgb(0, 200, 255)" />
          </linearGradient>
        </defs>
      </svg>

      <section className="modules-section">

        <div className="modules-container">

          <h2 className="modules-title">
            Electronics Systems Design & Robotronics Modules
          </h2>

          <p className="modules-desc">
            Our Electronics & Robotronics training program focuses on practical learning,
            covering circuits, embedded systems, and robotics development.
            Each module is designed to build hands-on skills and make you job-ready
            for electronics and automation industries.
          </p>

          <div className="modules-grid">

            {modules.map((module, index) => (
              <div className="module-card" key={index}>
                <div className="module-icon">{module.icon}</div>
                <p className="module-name">{module.name}</p>
              </div>
            ))}

          </div>

        </div>

      </section>

    </div>
  )
}

export default ElectronicModules