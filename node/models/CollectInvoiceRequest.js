import { d245 as c0 } from '../descriptors/data/11.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d245 as d245 } from '../descriptors/data/11.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d245;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CollectInvoiceRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCollectInvoiceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
