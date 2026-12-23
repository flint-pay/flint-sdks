import { d1476 as c0 } from '../descriptors/data/74.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9452 as c1 } from '../descriptors/data/429.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1476 as d1476 } from '../descriptors/data/74.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1476;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OrderHandoverInputPickup"]:c0(),["SharedCodec227"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderHandoverInputPickup(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
