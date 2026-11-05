import { officialAreas, officialMountains, officialSources } from './entities'
import { manualRevisions } from './revisions'
import { manualChecks } from './checks'
import { validateManualDataset } from '../../lib/validateManualRecords'
export const manualInput = { areas: officialAreas, mountains: officialMountains, sources: officialSources, revisions: manualRevisions, checks: manualChecks }
export const manualValidationErrors = validateManualDataset(manualInput)
