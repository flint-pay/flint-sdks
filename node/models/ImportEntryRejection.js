import { d9818 as c0 } from '../descriptors/data/451.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9818 as d9818 } from '../descriptors/data/451.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9818;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImportEntryRejection"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportEntryRejection(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
