import { d9129 as c0 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10102 as c1, d10110 as c2, d10111 as c3, d10112 as c4, d10113 as c5 } from '../descriptors/data/465.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10114 as c6, d10115 as c7, d10116 as c8 } from '../descriptors/data/466.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8952 as c9, d8953 as c10 } from '../descriptors/data/401.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8954 as c11, d8955 as c12 } from '../descriptors/data/402.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10102 as d10102 } from '../descriptors/data/465.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10102;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["OrderTaxExemptionRequest"]:c1(),["SharedCodec2246"]:c2(),["SharedCodec2247"]:c3(),["SharedCodec2248"]:c4(),["SharedCodec2249"]:c5(),["SharedCodec2253"]:c6(),["SharedCodec2254"]:c7(),["SharedCodec2255"]:c8(),["SharedCodec804"]:c9(),["SharedCodec805"]:c10(),["SharedCodec806"]:c11(),["SharedCodec807"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxExemptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
