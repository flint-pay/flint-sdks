import { d8603 as c0, d8604 as c1 } from '../descriptors/data/380.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8617 as c2, d8618 as c4, d8619 as c5 } from '../descriptors/data/381.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8587 as c3 } from '../descriptors/data/379.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8333 as c6 } from '../descriptors/data/353.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8333 as d8333 } from '../descriptors/data/353.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8333;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3353"]:c0(),["SharedCodec3354"]:c1(),["SharedCodec387"]:c2(),["SharedCodec5"]:c3(),["SharedCodec648"]:c4(),["SharedCodec649"]:c5(),["UpdateAPIKeyRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateAPIKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
