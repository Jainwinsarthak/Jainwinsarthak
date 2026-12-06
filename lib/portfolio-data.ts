export type ProjectCategory = "all" | "robotics" | "ml" | "web";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  yearOrContext: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  repoUrl?: string;
  mediaKey: "robowar" | "airsight" | "weather" | "portfolio";
  architectureNote: string;
  codeExcerpt: {
    filename: string;
    language: string;
    code: string;
  };
}

export interface SkillItem {
  name: string;
  domain: "Systems & Robotics" | "ML & Data" | "Web & Tooling";
  context: string;
  projectIds: string[];
}

export interface AchievementItem {
  title: string;
  issuer: string;
  status: string;
  category: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  copyable?: boolean;
}

export const PROFILE_SPEC = {
  name: "Sarthak Jain",
  role: "Systems, Robotics & Software Engineering",
  headline: "Reliable software built for real-world constraints.",
  subheadline:
    "From deterministic C++ control loops in world-championship combat robotics to automated machine learning pipelines and web platforms shipped on Vercel.",
  location: "Ghaziabad, India",
  availability: "Open to Software Engineering Internships",
  email: "sarthak23.06jain@gmail.com",
  github: "https://github.com/Jainwinsarthak",
  linkedin: "https://www.linkedin.com/in/jainwin-sarthak/",
  portfolio: "https://jainsarthak.vercel.app/",
  cppSnippet: `class SarthakJain {
public:
    std::string focus = "Systems Programming, Robotics, and DSA";
    std::string goal = "Software Engineering Internship";
    std::string location = "Ghaziabad, India";
    std::string highlight = "Global Runner-Up, TechnoXian 8.0 World Robotics Championship";
};`,
};

export const PROOF_METRICS = [
  {
    value: "Global Runner-Up",
    label: "TechnoXian 8.0 World Robotics Championship",
  },
  {
    value: "0 Crashes",
    label: "Across 7 consecutive RoboWar elimination rounds",
  },
  {
    value: "4 Shipped Systems",
    label: "Spanning embedded C++, ML pipelines & Next.js",
  },
  {
    value: "Daily Forecasts",
    label: "Automated AQI ingestion & XGBoost inference",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "robowar-combat-robot",
    title: "RoboWar Combat Robot",
    subtitle: "TechnoXian 8.0 World Robotics Championship · Global Runner-Up",
    category: "robotics",
    categoryLabel: "Robotics & Embedded",
    yearOrContext: "Competition Control System",
    summary:
      "Deterministic C++ differential-drive control firmware engineered for a competition-grade combat robot, sustaining zero software crashes across seven high-impact elimination rounds.",
    highlights: [
      "Built the C++ differential-drive control system for a competition-grade combat robot.",
      "Delivered zero software crashes across 7 consecutive elimination rounds.",
      "Engineered deterministic control behavior, watchdog fault recovery, and rapid parameter iteration between live arena matches.",
    ],
    stack: ["C++", "Systems Programming", "OOP", "Robotics"],
    metrics: [
      { label: "Placement", value: "Global Runner-Up" },
      { label: "Software Crashes", value: "0 in 7 rounds" },
      { label: "Architecture", value: "Differential Drive" },
    ],
    mediaKey: "robowar",
    architectureNote:
      "Separated radio receiver input normalization, motor throttle mixing, and emergency fail-safe cutoffs into bounded, allocation-free C++ modules so loop latency stayed predictable under heavy electrical noise.",
    codeExcerpt: {
      filename: "drive_controller.hpp",
      language: "cpp",
      code: `struct MotorCommand {
    int16_t leftPwm;
    int16_t rightPwm;
};

MotorCommand mixDifferential(int16_t throttle, int16_t steer) {
    int32_t left = clamp(throttle + steer, -255, 255);
    int32_t right = clamp(throttle - steer, -255, 255);
    return { static_cast<int16_t>(left), static_cast<int16_t>(right) };
}`,
    },
  },
  {
    id: "airsight-india",
    title: "AirSight India – AQI Prediction System",
    subtitle: "Machine Learning Forecasting Platform · Live on Vercel",
    category: "ml",
    categoryLabel: "Machine Learning",
    yearOrContext: "End-to-End ML Pipeline",
    summary:
      "Production air-quality forecasting platform using historical Indian pollution datasets, XGBoost regression, FastAPI serving, and automated daily data updates.",
    highlights: [
      "Developed a machine learning-based AQI prediction platform using historical pollution data.",
      "Built the complete ML pipeline including data preprocessing, feature engineering, model training, evaluation, and deployment.",
      "Automated daily AQI data updates to improve prediction accuracy and keep forecasts current.",
      "Designed an intuitive web interface for real-time AQI forecasting and visualization.",
    ],
    stack: [
      "Python",
      "Machine Learning",
      "XGBoost",
      "Pandas",
      "FastAPI",
      "HTML/CSS",
      "Git",
    ],
    metrics: [
      { label: "Inference API", value: "FastAPI" },
      { label: "Model Family", value: "XGBoost" },
      { label: "Refresh Cadence", value: "Daily Automated" },
    ],
    liveUrl: "https://predictaqi.vercel.app/",
    mediaKey: "airsight",
    architectureNote:
      "Decoupled daily data ingestion and feature transformation from the FastAPI inference service so updated pollutant readings re-hydrate forecasts without manual intervention.",
    codeExcerpt: {
      filename: "forecast_service.py",
      language: "python",
      code: `@app.post("/predict")
def predict_aqi(payload: StationFeatures):
    frame = build_feature_vector(payload)
    forecast = float(xgb_model.predict(frame)[0])
    return {
        "predicted_aqi": round(forecast, 1),
        "category": classify_aqi(forecast),
    }`,
    },
  },
  {
    id: "weather-monitoring-system",
    title: "Weather Monitoring System",
    subtitle: "Embedded Firmware for Multi-Sensor Environmental Telemetry",
    category: "robotics",
    categoryLabel: "Robotics & Embedded",
    yearOrContext: "Embedded C++ Firmware",
    summary:
      "Modular C++ embedded firmware designed to sample, calibrate, and denoise environmental sensor streams while allowing hardware sensor swaps without rewriting application logic.",
    highlights: [
      "Developed C++ firmware to collect, process, and calibrate real-time sensor data.",
      "Reduced noisy readings through calibration logic and modular sensor handling.",
      "Designed abstract sensor interfaces that make hardware swaps straightforward without rewriting core application logic.",
    ],
    stack: ["C++", "Arduino IDE", "OOP", "Data Processing"],
    metrics: [
      { label: "Runtime", value: "Arduino / C++" },
      { label: "Signal Pipeline", value: "Calibrated Filter" },
      { label: "Hardware Layer", value: "Swappable Interface" },
    ],
    mediaKey: "weather",
    architectureNote:
      "Applied object-oriented sensor abstractions with offset calibration and moving-window smoothing so temperature, humidity, and pressure modules remain decoupled from telemetry formatting.",
    codeExcerpt: {
      filename: "sensor_bus.hpp",
      language: "cpp",
      code: `class EnvironmentalSensor {
public:
    virtual bool begin() = 0;
    virtual float readCalibrated() = 0;
    virtual ~EnvironmentalSensor() = default;
};`,
    },
  },
  {
    id: "ai-developer-portfolio",
    title: "AI-Assisted Developer Portfolio",
    subtitle: "Next.js & TypeScript Production Web Platform",
    category: "web",
    categoryLabel: "Web Systems",
    yearOrContext: "Shipped on Vercel",
    summary:
      "Responsive developer portfolio engineered with Next.js, TypeScript, and Tailwind CSS using structured GitHub version control and automated Vercel production deployments.",
    highlights: [
      "Built and deployed a responsive portfolio using AI-assisted development workflows.",
      "Managed version control with GitHub and production deployment with Vercel.",
      "Designed the site to communicate projects, skills, achievements, and contact paths clearly.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Git", "Vercel"],
    metrics: [
      { label: "Framework", value: "Next.js + TS" },
      { label: "Deployment", value: "Vercel Edge" },
      { label: "Live Domain", value: "jainsarthak.vercel.app" },
    ],
    liveUrl: "https://jainsarthak.vercel.app/",
    mediaKey: "portfolio",
    architectureNote:
      "Component-driven Next.js architecture prioritizing fast initial loads, clear information hierarchy for technical recruiters, and maintainable TypeScript content models.",
    codeExcerpt: {
      filename: "portfolio_config.ts",
      language: "typescript",
      code: `export const deploymentConfig = {
  framework: "Next.js App Router",
  styling: "Tailwind CSS",
  hosting: "Vercel",
  sourceControl: "GitHub",
} as const;`,
    },
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: "C++",
    domain: "Systems & Robotics",
    context: "Real-time control loops, OOP firmware, competitive DSA",
    projectIds: ["robowar-combat-robot", "weather-monitoring-system"],
  },
  {
    name: "Python",
    domain: "ML & Data",
    context: "ML pipelines, Pandas preprocessing, FastAPI services",
    projectIds: ["airsight-india"],
  },
  {
    name: "DSA",
    domain: "Systems & Robotics",
    context: "Algorithmic problem solving for technical interviews",
    projectIds: ["robowar-combat-robot", "airsight-india"],
  },
  {
    name: "OOP",
    domain: "Systems & Robotics",
    context: "Hardware abstraction layers & modular sensor interfaces",
    projectIds: ["robowar-combat-robot", "weather-monitoring-system"],
  },
  {
    name: "Robotics",
    domain: "Systems & Robotics",
    context: "Differential drive, arena fault tolerance, competition tuning",
    projectIds: ["robowar-combat-robot"],
  },
  {
    name: "Arduino IDE",
    domain: "Systems & Robotics",
    context: "Microcontroller flashing, calibration, serial diagnostics",
    projectIds: ["weather-monitoring-system"],
  },
  {
    name: "MATLAB",
    domain: "Systems & Robotics",
    context: "Signal analysis, control modeling & numerical evaluation",
    projectIds: ["weather-monitoring-system", "robowar-combat-robot"],
  },
  {
    name: "XGBoost",
    domain: "ML & Data",
    context: "Gradient boosted regression for daily AQI forecasting",
    projectIds: ["airsight-india"],
  },
  {
    name: "FastAPI",
    domain: "ML & Data",
    context: "Low-latency Python inference APIs for ML models",
    projectIds: ["airsight-india"],
  },
  {
    name: "Next.js",
    domain: "Web & Tooling",
    context: "App Router web apps & responsive engineering portfolios",
    projectIds: ["ai-developer-portfolio"],
  },
  {
    name: "TypeScript",
    domain: "Web & Tooling",
    context: "Typed UI state, modular data models & safer refactors",
    projectIds: ["ai-developer-portfolio"],
  },
  {
    name: "Git & GitHub",
    domain: "Web & Tooling",
    context: "Branching workflows, GitHub Actions automation & CI",
    projectIds: ["airsight-india", "ai-developer-portfolio"],
  },
  {
    name: "Vercel",
    domain: "Web & Tooling",
    context: "Continuous production deployments for web & ML apps",
    projectIds: ["airsight-india", "ai-developer-portfolio"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Global Runner-Up, TechnoXian 8.0 World Robotics Championship",
    issuer: "TechnoXian World Robotics",
    status: "Competition achievement",
    category: "Robotics",
  },
  {
    title: "Python Programming",
    issuer: "Coursera",
    status: "Verified",
    category: "Certification",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google Cloud",
    status: "Verified",
    category: "Certification",
  },
  {
    title: "Data Science Fundamentals",
    issuer: "Infosys",
    status: "Verified",
    category: "Certification",
  },
];

export const CURRENT_FOCUS = [
  {
    index: "01",
    title: "Competitive DSA",
    detail:
      "Consistent algorithmic rigor tailored for online assessments, graph/DP problem solving, and technical interviews.",
  },
  {
    index: "02",
    title: "Systems & Practical Engineering",
    detail:
      "Deepening C++, Python, systems programming, and clean OOP architecture built to hold up under real constraints.",
  },
  {
    index: "03",
    title: "Software Engineering Internships",
    detail:
      "Actively seeking internship roles where reliability, low-level systems thinking, and fast shipping matter.",
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: "sarthak23.06jain@gmail.com",
    href: "mailto:sarthak23.06jain@gmail.com",
    copyable: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/jainwin-sarthak",
    href: "https://www.linkedin.com/in/jainwin-sarthak/",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/Jainwinsarthak",
    href: "https://github.com/Jainwinsarthak",
  },
  {
    id: "portfolio",
    label: "Portfolio",
    value: "jainsarthak.vercel.app",
    href: "https://jainsarthak.vercel.app/",
  },
];
