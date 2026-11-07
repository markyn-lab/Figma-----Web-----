import { officialAreas, officialMountains, officialSources } from './entities.ts'
import { manualRevisions } from './revisions.ts'
import { manualChecks } from './checks.ts'
import { validateManualDataset } from '../../lib/validateManualRecords.ts'
export const manualInput = { areas: officialAreas, mountains: officialMountains, sources: officialSources, revisions: manualRevisions, checks: manualChecks }
export const manualValidationErrors = validateManualDataset(manualInput)
