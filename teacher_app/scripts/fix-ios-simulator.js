const fs = require('fs');
const path = require('path');

const targetFile = path.join(
  __dirname,
  '..',
  'node_modules',
  '@react-native-community',
  'cli-platform-apple',
  'build',
  'commands',
  'runCommand',
  'runOnSimulator.js',
);

if (!fs.existsSync(targetFile)) {
  process.exit(0);
}

const content = fs.readFileSync(targetFile, 'utf8');
const originalLine =
  "_child_process().default.execFileSync('open', [`${activeDeveloperDir}/Applications/Simulator.app`, '--args', '-CurrentDeviceUDID', simulator.udid]);";

if (!content.includes(originalLine)) {
  process.exit(0);
}

const replacement = `const fs = require('fs');
  const simAppPath = \`\${activeDeveloperDir}/Applications/Simulator.app\`;
  const deviceHubPath = \`\${activeDeveloperDir}/../Applications/DeviceHub.app\`;
  if (fs.existsSync(simAppPath)) {
    _child_process().default.execFileSync('open', [simAppPath, '--args', '-CurrentDeviceUDID', simulator.udid]);
  } else if (fs.existsSync(deviceHubPath)) {
    _child_process().default.execFileSync('open', [deviceHubPath]);
  }`;

fs.writeFileSync(targetFile, content.replace(originalLine, replacement), 'utf8');
