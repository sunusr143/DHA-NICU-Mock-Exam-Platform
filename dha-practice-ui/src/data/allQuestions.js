import core from "./NICUCoreBasics.json";
import resp from "./RespiratoryVentilation.json";
import cardiac from "./CardiacPDAShock.json";
import sepsis from "./SepsisInfectionNEC.json";
import drugs from "./DrugsAndFluids.json";
import ethics from "./EthicsSafetyDHAPattern.json";

export const allQuestions = [
  ...core,
  ...resp,
  ...cardiac,
  ...sepsis,
  ...drugs,
  ...ethics
];
