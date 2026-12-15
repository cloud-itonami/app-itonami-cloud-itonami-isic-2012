import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2012 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single production run of a fertilizer or nitrogen compound, tracking product grade, weight, and N-P-K nutrient content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productGrade: str(),
    batchWeightKg: dbl(),
    nitrogenContentPct: dbl(),
    phosphorusContentPct: dbl(),
    potassiumContentPct: dbl(),
    productionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSynthesisLine = defineObject({
  apiName: "SynthesisLine",
  displayName: "Synthesis / Granulation Line",
  pluralDisplayName: "Synthesis / Granulation Lines",
  description: "An ammonia-synthesis or granulation/prilling production line within the plant, with maintenance scheduling and operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineName: str(),
    operationalStatus: str(),
    lastMaintenanceDate: ts(),
    nextScheduledMaintenance: ts(),
    hazardClassification: str(),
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
  description: "A flagged safety issue or hazard observation on the plant floor, requiring investigation and resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: str(),
    reportedTimestamp: ts(),
    isResolved: bool(),
    resolutionTimestamp: ts(),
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
  description: "An outbound fertilizer or nitrogen-compound shipment coordination record, linking production batches to delivery destinations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationRegion: str(),
    orderedWeightKg: dbl(),
    shippingTimestamp: ts(),
    isDelivered: bool(),
    carrierName: str(),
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
  description: "An append-only record in the FertAdvisor Governor's audit ledger, capturing governance decisions and operational events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCategory: str(),
    governorDecision: str(),
    recordedTimestamp: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNutrientFormulation = defineObject({
  apiName: "NutrientFormulation",
  displayName: "Nutrient Formulation",
  pluralDisplayName: "Nutrient Formulations",
  description: "A defined N-P-K nutrient formulation recipe used in fertilizer production, specifying ratios and compound types.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formulationCode: str(),
    compoundType: str(),
    nitrogenRatio: dbl(),
    phosphorusRatio: dbl(),
    potassiumRatio: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedOnLine = defineLink({
  apiName: "batchProducedOnLine",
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
    object: objSynthesisLine,
    metadata: {
      apiName: "sourceLine",
      displayName: "sourceLine",
      pluralDisplayName: "sourceLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernOnLine = defineLink({
  apiName: "safetyConcernOnLine",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "relatedConcerns",
      displayName: "relatedConcerns",
      pluralDisplayName: "relatedConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSynthesisLine,
    metadata: {
      apiName: "affectedLine",
      displayName: "affectedLine",
      pluralDisplayName: "affectedLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentContainsBatch = defineLink({
  apiName: "shipmentContainsBatch",
  one: {
    object: objShipmentOrder,
    metadata: {
      apiName: "shippedBatches",
      displayName: "shippedBatches",
      pluralDisplayName: "shippedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "sourceShipment",
      displayName: "sourceShipment",
      pluralDisplayName: "sourceShipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryForConcern = defineLink({
  apiName: "auditEntryForConcern",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "auditedConcern",
      displayName: "auditedConcern",
      pluralDisplayName: "auditedConcern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormulationUsedInBatch = defineLink({
  apiName: "formulationUsedInBatch",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "producedBatchesViaFormulationUsedInBatch",
      displayName: "producedBatchesViaFormulationUsedInBatch",
      pluralDisplayName: "producedBatchesViaFormulationUsedInBatch",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNutrientFormulation,
    metadata: {
      apiName: "appliedFormulation",
      displayName: "appliedFormulation",
      pluralDisplayName: "appliedFormulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCertifyProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "certify-production-batch",
  displayName: "Certify Production Batch",
  description: "Marks a production batch as quality-certified after N-P-K nutrient content verification against the applied formulation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productGrade: reqStr(),
    batchWeightKg: reqDbl(),
    nitrogenContentPct: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleLineMaintenance = defineCreateObjectAction({
  objectType: objSynthesisLine,
  apiName: "schedule-line-maintenance",
  displayName: "Schedule Line Maintenance",
  description: "Sets or updates the next scheduled maintenance date for a synthesis or granulation line.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lineName: reqStr(),
    operationalStatus: reqStr(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Marks a safety concern as resolved and records the resolution timestamp, triggering an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqStr(),
    reportedTimestamp: reqTs(),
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
  description: "Dispatches a shipment order, recording the shipping timestamp and carrier assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destinationRegion: reqStr(),
    orderedWeightKg: reqDbl(),
    shippingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the FertAdvisor Governor's audit ledger for a governance or operational event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCategory: reqStr(),
    governorDecision: reqStr(),
    recordedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
