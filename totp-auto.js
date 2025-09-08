const notp = require("notp");
const base32 = require("thirty-two");

const SECRET_KEY = "";
// Run every 10 seconds
const INTERVAL_SECONDS = 10;
// OTP step size in seconds (standard is 30)
const OTP_STEP = 30;

const decodedSecret = base32.decode(
  SECRET_KEY.replace(/\s+/g, "").toUpperCase()
);

let lastToken = null;

function pad(num) {
  return num < 10 ? "0" + num : num;
}

function run() {
  setInterval(() => {
    const now = Math.floor(Date.now() / 1000);
    const secondsRemaining = OTP_STEP - (now % OTP_STEP);

    const token = notp.totp.gen(decodedSecret);

    if (token !== lastToken) {
      console.log(`\n🔐 New OTP Code: ${token}`);
      lastToken = token;
    }

    console.log(`${pad(secondsRemaining)}s remaining: ${token}`);
  }, INTERVAL_SECONDS * 1000);
}

run();
