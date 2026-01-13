function parseTime(timeStr) {
  const regex = /(\d+)\s*(h|m|s)/g;
  let totalSeconds = 0;
  let match;
  while ((match = regex.exec(timeStr)) !== null) {
    const value = parseInt(match[1]);
    const unit = match[2];
    if (unit === "h") {
      totalSeconds += value * 3600;
    } else if (unit === "m") {
      totalSeconds += value * 60;
    } else if (unit === "s") {
      totalSeconds += value;
    }
  }
  return totalSeconds * 1000;
}

const args = process.argv.slice(2);
const timeStr = args.join(" ");
const totalMs = parseTime(timeStr);

setTimeout(() => {
  console.log(timeStr);
}, totalMs);
