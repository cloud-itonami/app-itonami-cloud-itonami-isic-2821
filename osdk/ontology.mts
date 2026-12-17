import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A logged production batch recording product type, PTO no-load speed, quantity, and defect rate for a specific manufacturing run.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productType: str(),
    ptoNoLoadSpeed: dbl(),
    quantity: int(),
    defectRate: dbl(),
    loggedAt: ts(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssemblyLine = defineObject({
  apiName: "AssemblyLine",
  displayName: "Assembly Line",
  pluralDisplayName: "Assembly Lines",
  description: "A physical assembly line within the manufacturing plant that produces finished agricultural or forestry machinery.",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    lineName: str(),
    capacityPerHour: int(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    batchId: str(),
    concernId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestBenchEquipment = defineObject({
  apiName: "TestBenchEquipment",
  displayName: "Test Bench Equipment",
  pluralDisplayName: "Test Bench Equipments",
  description: "A test bench used to validate assembled machinery before shipment, including hydraulic and mechanical safety checks.",
  primaryKeyPropertyApiName: "benchId",
  titlePropertyApiName: "benchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    benchId: str(),
    benchName: str(),
    calibrationStatus: str(),
    lastCalibratedAt: ts(),
    requiresHydraulicCheck: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety concern related to worker safety, mechanical safety, or hydraulic safety within the plant.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernCategory: str(),
    severity: str(),
    description: str(),
    flaggedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound product shipment coordination record linking finished machinery to a delivery destination.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    destination: str(),
    estimatedShipDate: ts(),
    totalUnits: int(),
    isDispatched: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record capturing governance decisions, state transitions, and operational events in the plant.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorId: str(),
    payload: str(),
    recordedAt: ts(),
    lineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducedOnLine = defineLink({
  apiName: "producedOnLine",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyLine,
    metadata: {
      apiName: "assemblyLine",
      displayName: "assemblyLine",
      pluralDisplayName: "assemblyLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkTestedOnBench = defineLink({
  apiName: "testedOnBench",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "testedBatches",
      displayName: "testedBatches",
      pluralDisplayName: "testedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestBenchEquipment,
    metadata: {
      apiName: "testBench",
      displayName: "testBench",
      pluralDisplayName: "testBench",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkConcernFlaggedFor = defineLink({
  apiName: "concernFlaggedFor",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "flaggedConcerns",
      displayName: "flaggedConcerns",
      pluralDisplayName: "flaggedConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyLine,
    metadata: {
      apiName: "assemblyLineRef3",
      displayName: "assemblyLineRef3",
      pluralDisplayName: "assemblyLineRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const linkShippedFromBatch = defineLink({
  apiName: "shippedFromBatch",
  one: {
    object: objShipmentOrder,
    metadata: {
      apiName: "shippedOrders",
      displayName: "shippedOrders",
      pluralDisplayName: "shippedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "productionBatch",
      displayName: "productionBatch",
      pluralDisplayName: "productionBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkAuditedByEntry = defineLink({
  apiName: "auditedByEntry",
  one: {
    object: objAssemblyLine,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "assemblyLine",
      displayName: "assemblyLine",
      pluralDisplayName: "assemblyLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create a new production batch record with product type, PTO no-load speed, quantity, and defect rate data.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productType: reqStr(),
    ptoNoLoadSpeed: reqDbl(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a new safety concern of a specified category and severity against the plant operations.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernCategory: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipmentOrder = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment-order",
  displayName: "Dispatch Shipment Order",
  description: "Mark a shipment order as dispatched and record the dispatch timestamp.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    destination: reqStr(),
    estimatedShipDate: reqTs(),
    totalUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateTestBench = defineCreateObjectAction({
  objectType: objTestBenchEquipment,
  apiName: "calibrate-test-bench",
  displayName: "Calibrate Test Bench",
  description: "Update the calibration status of a test bench and record the calibration timestamp.",
  status: "active",
  parameterConfiguration: {
    benchId: reqStr(),
    benchName: reqStr(),
    calibrationStatus: reqStr(),
    lastCalibratedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Append a new immutable entry to the audit ledger capturing a governance or operational event.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    payload: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
