import fs from "node:fs";
import path from "node:path";

const nativeFile = path.join(
  process.cwd(),
  "public",
  "versions",
  "Vynl-AppNative.apk",
);

const nativeAvailable = fs.existsSync(nativeFile);
const nativeSize = nativeAvailable
  ? `${(fs.statSync(nativeFile).size / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`
  : null;

export const nativeRelease = {
  version: "1.0.0",
  file: "/versions/Vynl-AppNative.apk",
  fileName: "Vynl-AppNative.apk",
  size: nativeSize,
  available: nativeAvailable,
  repository: "https://github.com/wagner123782/Vynl-Player-mobile-native",
  repositoryLabel: "wagner123782/Vynl-Player-mobile-native",
};

export const appRelease = {
  version: "1.0.1",
  file: "/versions/vynl-app-1.0.1.apk",
  fileName: "vynl-app-1.0.1.apk",
  size: "4,8 MB",
  minAndroid: "7.0+",
  repository: "https://github.com/wagner123782/Vynl-Player-mobile",
  repositoryLabel: "wagner123782/Vynl-Player-mobile",
};

export const webRelease = {
  repository: "https://github.com/wagner123782/Vynl-Player-web",
  repositoryLabel: "wagner123782/Vynl-Player-web",
  download:
    "https://github.com/wagner123782/Vynl-Player-web/archive/refs/heads/main.zip",
  branch: "main",
};
