import { d8537 as c0 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8923 as c1 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11086 as c2 } from '../descriptors/data/523.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11103 as c3, d11108 as c4, d11109 as c5 } from '../descriptors/data/525.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11112 as c6, d11113 as c7, d11114 as c8, d11115 as c9, d11116 as c10 } from '../descriptors/data/526.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11121 as c11, d11122 as c12, d11123 as c13, d11124 as c14 } from '../descriptors/data/527.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8906 as c15 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11086 as d11086 } from '../descriptors/data/523.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11086;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderLineItemTaxRequest"]:c1(),["PaymentLinkLineItemRequest"]:c2(),["SharedCodec2418"]:c3(),["SharedCodec2423"]:c4(),["SharedCodec2424"]:c5(),["SharedCodec2443"]:c6(),["SharedCodec2444"]:c7(),["SharedCodec2445"]:c8(),["SharedCodec2446"]:c9(),["SharedCodec2447"]:c10(),["SharedCodec2454"]:c11(),["SharedCodec2455"]:c12(),["SharedCodec2456"]:c13(),["SharedCodec2457"]:c14(),["SharedCodec247"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePaymentLinkLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
