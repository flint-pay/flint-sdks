import { d9430 as c0, d9434 as c1, d9435 as c4, d9436 as c5, d9437 as c6, d9438 as c7, d9439 as c8, d9440 as c9, d9441 as c10, d9442 as c11 } from '../descriptors/data/428.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9452 as c3, d9443 as c12, d9444 as c13 } from '../descriptors/data/429.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9430 as d9430 } from '../descriptors/data/428.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9430;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryOutcomeRequest"]:c0(),["DeliveryWindowRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec227"]:c3(),["SharedCodec228"]:c4(),["SharedCodec229"]:c5(),["SharedCodec230"]:c6(),["SharedCodec231"]:c7(),["SharedCodec232"]:c8(),["SharedCodec233"]:c9(),["SharedCodec234"]:c10(),["SharedCodec235"]:c11(),["SharedCodec236"]:c12(),["SharedCodec237"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryOutcomeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
