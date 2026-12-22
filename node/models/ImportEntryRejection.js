import { d9796 as c0 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9796 as d9796 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9796;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImportEntryRejection"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportEntryRejection(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
