/* ==========================================================================
   PORTFOLIO CONTENT. This is the only file you need to edit.
   --------------------------------------------------------------------------
   • Change any text between the quotes. Keep the commas between items.
   • To add a project, copy one { ... } block in "projects", paste it, edit it.
   • Images: put a file in the /images folder and write its name, e.g.
       image: "images/baja-suspension.jpg"
     Leave image: "" and the site draws a technical schematic instead.
   • Videos: put an .mp4 in /images and write video: "images/test-run.mp4".
     A video plays (muted, looping) in the project viewer.
   • More photos: images: ["images/a.jpg", "images/b.jpg"] adds a gallery strip.
   • Extra buttons: buttons: [["Read the report", "files/report.pdf"]].
   • "drawing" picks that schematic: uav, arm, rod, sub, suspension, truck,
     airfoil, network, frame, sensor, quad, building, code.
   • Delete a whole block to remove it. Save, then refresh the browser.
   ========================================================================== */

window.PORTFOLIO = {

  /* ---------- Identity (top of the page) ---------- */
  name: "Maykel Tohme",
  role: "Mechanical Engineering — Robotics & Autonomous Systems",
  tagline: "I design, model and simulate robotic systems: soft manipulators, autonomous aircraft and the mechanics that make them work.",
  institution: "American University of Beirut",
  degree: "B.E. Mechanical Engineering",
  graduation: "Expected May 2028",
  location: "Beirut, Lebanon",
  gpa: "4.0 / 4.0 · Dean's Honor List every semester",

  /* Your portrait (square photo works best). "" hides it. */
  photo: "images/profile.jpg",

  /* ---------- Links (leave "" to hide a button) ---------- */
  email: "mit12@mail.aub.edu",
  linkedin: "https://www.linkedin.com/in/maykel-tohme-749b363bb",
  github: "https://github.com/MiT506",
  /* Visitor statistics (free, goatcounter.com). Write only your site code,
     e.g. "maykel" if your dashboard is maykel.goatcounter.com. "" = off. */
  goatcounter: "",

  cv: "",   /* e.g. "files/Maykel_Tohme_CV.pdf" (use a CV without your phone number) */

  /* ---------- About ---------- */
  about: [
    "I am a third-year Mechanical Engineering student at the American University of Beirut, working where robotics meets mechanics: intelligent physical systems, computational mechanics and autonomy.",
    "My current work spans soft-robotics research, autonomous UAV simulation, scientific machine learning and vehicle design. I co-lead AUB's Human-Powered Submarine team and lead the BAJA SAE suspension subteam.",
    "My long-term goal is graduate study in robotics and autonomous systems, with applications in aerospace."
  ],

  /* Short highlighted facts shown beside the About text */
  facts: [
    { label: "Research groups", value: "4" },
    { label: "Engineering teams led", value: "2" },
    { label: "FNO relative L2 error", value: "0.0065" },
    { label: "GPA", value: "4.0" }
  ],

  /* Research interests shown as a list */
  interests: [
    "Soft & continuum robotics",
    "Autonomous aerial systems",
    "Computational & contact mechanics",
    "Scientific machine learning",
    "Dynamics and control"
  ],

  /* ---------- Research (shown as a timeline) ---------- */
  research: [
    {
      title: "Soft Robotics & Computational Mechanics",
      position: "Research Assistant",
      org: "AUB · Dr. Theresa Honein",
      dates: "Jan 2026 – Present",
      summary: "Developing a nonsmooth Discrete Elastic Rod (DER) dynamics and contact solver for deformable robotic fingers that conform to and wrap around objects.",
      points: [
        "Models large deformation, stretching and bending, damping, gravity, friction and impact.",
        "Traced force assembly, active-set constraints, implicit integration and residuals to diagnose convergence.",
        "Validated equilibrium against rod settling and continuum elastica boundary-value problems.",
        "Extending the model to adhesion, sticking, peeling and detachment in rod–surface contact."
      ],
      tags: ["DER", "Kirchhoff rods", "Contact & friction", "Newmark-β", "MATLAB", "Python"]
    },
    {
      title: "Autonomous Firefighting UAV",
      position: "Undergraduate Researcher",
      org: "AUB · Dr. Bilal Kaddouh",
      dates: "Fall 2026 – Present",
      summary: "Building a PX4 / Gazebo simulation of a scaled CL-415-type firefighting amphibious aircraft for autonomous water-scooping missions.",
      points: [
        "Rebuilt the aircraft model: geometry at 2.03 m span, mass and inertia, aerodynamics, control surfaces and propulsion.",
        "Set up the ROS 2 Jazzy / PX4 SITL / Gazebo environment and autonomous mission workflow.",
        "Reproduced porpoising with an improved hull–water model; studied wave coupling, landing and taxi dynamics and roll stability."
      ],
      tags: ["ROS 2", "PX4 SITL", "Gazebo", "QGroundControl", "Flight dynamics"]
    },
    {
      title: "Hyperspectral Sensing & ML for Corrosion",
      position: "Research Assistant",
      org: "AUB · Dr. Samir Mustapha",
      dates: "Aug – Dec 2025",
      summary: "Corrosion monitoring that links hyperspectral imaging and resistivity measurements to material condition.",
      image: "images/corrosion-team.jpg",
      caption: "Team presentation: SWIR hyperspectral imaging for non-destructive detection of chloride ingress in painted and unpainted concrete.",
      points: [
        "Specimen preparation, hyperspectral acquisition and processing, electrical resistivity measurements.",
        "Classification and regression models in Python and MATLAB."
      ],
      tags: ["Python", "scikit-learn", "pandas", "MATLAB"]
    },
    {
      title: "Scientific Machine Learning: Fourier Neural Operator",
      position: "Fellow",
      org: "LebNet Tech Fellows Program",
      dates: "2026",
      summary: "Ten-week fellowship implementing a Fourier Neural Operator in PyTorch to learn the solution operator of 2D Darcy flow.",
      points: [
        "~1.19M-parameter model reaching a mean relative L2 error of ≈ 0.0065.",
        "Ran Fourier-mode and training-data ablations; authored the technical research paper."
      ],
      tags: ["PyTorch", "Neural operators", "PDEs"]
    },
    {
      title: "Active Learning in Engineering Education",
      position: "URVP Researcher",
      org: "AUB",
      dates: "2025 – Present",
      summary: "Systematic review of 111 studies, classifying active-learning methods into eight clusters; poster and manuscript in progress.",
      points: [],
      tags: ["Literature review", "Research methods"]
    }
  ],

  /* ---------- Projects (shown as cards, filterable by category) ----------
     category must be one of: "Robotics & Autonomy", "Mechanical Design",
     "Simulation & Analysis"  (or add your own; a filter button appears). */
  projects: [
    {
      title: "Soft Robotic Finger: Rod-Contact Solver",
      category: "Robotics & Autonomy",
      year: "2026",
      drawing: "rod",
      image: "",
      video: "",
      summary: "Nonsmooth DER solver simulating a deformable finger wrapping an object, validated against continuum elastica.",
      stats: [["Model", "Discrete Elastic Rod"], ["Contact", "Active set + friction"]],
      tags: ["DER", "MATLAB", "Python"],
      link: ""
    },
    {
      title: "CL-415 Amphibious UAV Simulation",
      category: "Robotics & Autonomy",
      year: "2026",
      drawing: "uav",
      image: "",
      video: "",
      summary: "Custom firefighting aircraft in PX4 SITL / Gazebo with hull–water interaction, porpoising and autonomous missions.",
      stats: [["Span", "2.03 m"], ["Stack", "ROS 2 · PX4 · Gazebo"]],
      tags: ["ROS 2", "PX4", "Gazebo"],
      link: ""
    },
    {
      title: "Fixed-Wing UAV Design",
      category: "Robotics & Autonomy",
      year: "2026 – Present",
      drawing: "uav",
      image: "",
      video: "",
      summary: "Leading the design of an endurance RC aircraft built for future autonomous flight: aero and propulsion sizing, CG and static margin, control surfaces.",
      stats: [["Span", "1.8 m"], ["Mass", "≈ 2.6 kg"]],
      tags: ["MATLAB", "SolidWorks", "Aircraft design"],
      link: ""
    },
    {
      title: "Quadcopter Build",
      category: "Robotics & Autonomy",
      year: "Ongoing",
      drawing: "quad",
      image: "",
      video: "",
      summary: "Hands-on build integrating airframe, propulsion, flight electronics and wiring into a working vehicle.",
      stats: [["Type", "Quadcopter"], ["Focus", "Integration"]],
      tags: ["Electromechanical", "Flight controller"],
      link: ""
    },
    {
      title: "Wireless 8-Wheel Dump Truck with VR Driving",
      category: "Robotics & Autonomy",
      year: "2026",
      drawing: "truck",
      image: "images/dumptruck-1.jpg",
      video: "images/dumptruck-drive.mp4",
      images: ["images/dumptruck-1.jpg", "images/dumptruck-gearbox.jpg", "images/dumptruck-controls.jpg"],
      summary: "Four-axle RC dump truck driven from a custom steering wheel and pedal rig over MQTT. It has four steering modes including crab, a servo-shifted gearbox with two forward and two reverse speeds, a servo-tipped bed, and an ESP32 FPV camera on a pan-tilt head that follows the driver's phone in VR.",
      stats: [["Steering", "4 modes, incl. crab"], ["Control", "ESP32 · MQTT · Python"]],
      tags: ["ESP32", "MQTT", "Python", "Servo control", "Mechanism design", "FPV"],
      link: ""
    },
    {
      title: "Human-Powered Submarine",
      category: "Mechanical Design",
      year: "2026 – Present",
      drawing: "sub",
      image: "",
      video: "",
      summary: "Co-leading ASME AUB's design cycle across hull, propulsion, ballast and control surfaces, with an external-flow CFD drag workflow.",
      stats: [["Role", "Co-Leader"], ["CFD", "SST k-ω, y+ control"]],
      tags: ["ANSYS Fluent", "SolidWorks", "Team lead"],
      link: ""
    },
    {
      title: "BAJA SAE Suspension",
      category: "Mechanical Design",
      year: "2026 – Present",
      drawing: "suspension",
      image: "",
      video: "",
      summary: "Double A-arm geometry, camber through bump and rebound, shock selection, wheel hub design and worst-case load FEA.",
      stats: [["Role", "Subteam Lead"], ["Type", "Double A-arm"]],
      tags: ["SolidWorks", "FEA", "Vehicle dynamics"],
      link: ""
    },
    {
      title: "Active Flow Control for Stall Mitigation",
      category: "Simulation & Analysis",
      year: "2026",
      drawing: "airfoil",
      image: "",
      video: "",
      summary: "Dual-slot flow control on a NACA 64A604 airfoil at 15° angle of attack, diagnosing stall and vortex shedding.",
      stats: [["Mesh", "C-mesh, y+ ≤ 1"], ["AoA", "15°"]],
      tags: ["ANSYS Fluent", "CFD"],
      link: ""
    },
    {
      title: "Trident-Lite 150: Voron-Inspired Motion Platform",
      category: "Mechanical Design",
      year: "2026",
      drawing: "frame",
      image: "images/trident-build-poster.jpg",
      video: "images/trident-build.mp4",
      images: [],
      summary: "A Voron-Trident-inspired XYZ motion platform with a 150 × 150 mm bed: designed, built and analysed. Covers welded frame, gantry and Z-carriage design, load cases and ANSYS structural and modal FEA of the critical parts.",
      stats: [["Bed", "150 × 150 mm"], ["Analysis", "ANSYS static + modal"]],
      tags: ["SolidWorks", "ANSYS", "FEA", "Design & build"],
      buttons: [["Watch the full walkthrough (10 min)", "images/trident-walkthrough.mp4"]],
      link: ""
    },
    {
      title: "Fourier Neural Operator for Darcy Flow",
      category: "Simulation & Analysis",
      year: "2026",
      drawing: "network",
      image: "",
      video: "",
      summary: "PyTorch neural operator learning a PDE solution map, with mode and data ablations and a written paper.",
      stats: [["Params", "≈ 1.19M"], ["Rel. L2", "≈ 0.0065"]],
      tags: ["PyTorch", "Scientific ML"],
      link: "https://github.com/MiT506/fno-darcy-reproduction"
    }
  ],

  /* ---------- Other experience ---------- */
  experience: [
    { title: "HVAC Engineering Intern", org: "Quest Construction · Australia-based project", dates: "Aug 2026",
      text: "Heat loads, duct sizing, pressure drops, equipment selection and Revit mechanical documentation." },
    { title: "Backend & Systems Developer", org: "Amazon Mentorship Program", dates: "2026",
      text: "Akkar Connect airport ground-mobility platform: Laravel, PostgreSQL/PostGIS, REST APIs, booking and dispatch, Python demand forecasting." },
    { title: "Engineering Tutor", org: "AUB Engineering Tutoring Center", dates: "2026 – Present",
      text: "Statics, dynamics, fluid mechanics, thermodynamics, circuits and CAD." }
  ],

  /* ---------- Skills (group name: list of skills) ---------- */
  skills: [
    { group: "Robotics & simulation", items: ["ROS 2 Jazzy", "PX4 SITL", "Gazebo", "QGroundControl", "Autonomous missions"] },
    { group: "Mechanics & analysis", items: ["Nonlinear rod mechanics", "Contact & friction", "ANSYS Mechanical", "ANSYS Fluent", "CFD", "FEA"] },
    { group: "Design & CAD", items: ["SolidWorks", "Mechanism design", "Vehicle dynamics", "Revit"] },
    { group: "Programming & ML", items: ["Python", "MATLAB", "PyTorch", "NumPy", "pandas", "scikit-learn"] }
  ]
};
