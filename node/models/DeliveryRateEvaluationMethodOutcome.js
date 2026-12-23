import { d734 as c0, d735 as c1 } from '../descriptors/data/41.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d742 as c2 } from '../descriptors/data/42.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d2194 as c4, d2195 as c5, d2196 as c6, d2197 as c7, d2198 as c8, d2199 as c9 } from '../descriptors/data/108.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9438 as c10, d9440 as c11, d9441 as c12 } from '../descriptors/data/428.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9444 as c13 } from '../descriptors/data/429.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d734 as d734 } from '../descriptors/data/41.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d734;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationMethodOutcome"]:c0(),["DeliveryRateEvaluationOutcome"]:c1(),["DeliveryRateEvaluationWindow"]:c2(),["MoneyValue"]:c3(),["SharedCodec1158"]:c4(),["SharedCodec1159"]:c5(),["SharedCodec1160"]:c6(),["SharedCodec1161"]:c7(),["SharedCodec1162"]:c8(),["SharedCodec1163"]:c9(),["SharedCodec231"]:c10(),["SharedCodec233"]:c11(),["SharedCodec234"]:c12(),["SharedCodec237"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationMethodOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
