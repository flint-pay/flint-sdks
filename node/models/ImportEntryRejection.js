import { d9817 as c0 } from '../descriptors/data/451.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9817 as d9817 } from '../descriptors/data/451.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9817;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImportEntryRejection"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportEntryRejection(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
