import heroWorkbench from "@/src/assets/images/hero_robotics_workbench_1796546627572.jpg";
import robowarChassis from "@/src/assets/images/project_robowar_chassis_1796546626264.jpg";
import airsightTelemetry from "@/src/assets/images/project_airsight_telemetry_1796546627226.jpg";
import weatherFirmware from "@/src/assets/images/project_weather_firmware_1796546627645.jpg";
import type { StaticImageData } from "next/image";

export const HERO_MEDIA: StaticImageData = heroWorkbench;

export const PROJECT_MEDIA: Record<
  "robowar" | "airsight" | "weather",
  StaticImageData
> = {
  robowar: robowarChassis,
  airsight: airsightTelemetry,
  weather: weatherFirmware,
};
