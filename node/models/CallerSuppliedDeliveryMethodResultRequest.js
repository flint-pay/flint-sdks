import { d9429 as c0 } from '../descriptors/data/427.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9430 as c1, d9434 as c2, d9435 as c5, d9436 as c6, d9437 as c7, d9438 as c8, d9439 as c9, d9440 as c10, d9441 as c11, d9442 as c12 } from '../descriptors/data/428.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9452 as c4, d9443 as c13, d9444 as c14 } from '../descriptors/data/429.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9429 as d9429 } from '../descriptors/data/427.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9429;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["DeliveryWindowRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec227"]:c4(),["SharedCodec228"]:c5(),["SharedCodec229"]:c6(),["SharedCodec230"]:c7(),["SharedCodec231"]:c8(),["SharedCodec232"]:c9(),["SharedCodec233"]:c10(),["SharedCodec234"]:c11(),["SharedCodec235"]:c12(),["SharedCodec236"]:c13(),["SharedCodec237"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryMethodResultRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
