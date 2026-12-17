import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(90);
Config.setPixelFormat("yuv420p");
Config.setOverwriteOutput(true);
Config.setHardwareAcceleration("if-possible");
