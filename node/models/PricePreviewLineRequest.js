import { d10539 as c0 } from '../descriptors/data/492.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10539 as d10539 } from '../descriptors/data/492.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10539;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PricePreviewLineRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePricePreviewLineRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
