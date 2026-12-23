import { d8675 as c0, d8676 as c1, d8674 as c2 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8335 as c3 } from '../descriptors/data/353.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8335 as d8335 } from '../descriptors/data/353.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8335;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3355"]:c0(),["SharedCodec3356"]:c1(),["SharedCodec3357"]:c2(),["UpdateCategoryRequest"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCategoryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
