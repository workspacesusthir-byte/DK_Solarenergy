const [major, minor] = process.versions.node.split(".").map(Number);
const supportsEsmRequire =
  major > 22 || (major === 22 && minor >= 12) || (major === 20 && minor >= 19);

if (!supportsEsmRequire) {
  console.error(
    `DK Solar requires Node.js 20.19+ or 22.12+ for the installed Tailwind CSS toolchain. ` +
      `Current version: ${process.version}. Run "nvm use 22.17.0" from the project directory, then restart the dev server.`
  );
  process.exit(1);
}
