import crypto from "crypto";

const generateDeviceId = () => {
  return crypto.randomBytes(16).toString("hex");
};

export default generateDeviceId;