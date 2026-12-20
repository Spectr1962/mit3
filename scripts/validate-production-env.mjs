import { validateProductionEnvFile } from "./lib/production-env.mjs";

const invalidVariables = validateProductionEnvFile();

if (invalidVariables.length > 0) {
  console.error(
    `Production environment rejected. Missing or invalid variables: ${invalidVariables.join(", ")}`,
  );
  process.exit(1);
}

console.log("Production environment validation passed.");
