import { d8675 as c0, d8676 as c1, d8674 as c2 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8347 as c3 } from '../descriptors/data/354.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8347 as d8347 } from '../descriptors/data/354.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8347;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3355"]:c0(),["SharedCodec3356"]:c1(),["SharedCodec3357"]:c2(),["UpdateDeviceRequest"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateDeviceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
