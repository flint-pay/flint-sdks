import { d734 as c0, d735 as c1 } from '../descriptors/data/41.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d741 as c2, d742 as c3 } from '../descriptors/data/42.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c4 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d2194 as c5, d2195 as c6, d2196 as c7, d2197 as c8, d2198 as c9, d2199 as c10 } from '../descriptors/data/108.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9438 as c11, d9440 as c12, d9441 as c13 } from '../descriptors/data/428.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9444 as c14 } from '../descriptors/data/429.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d741 as d741 } from '../descriptors/data/42.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d741;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationMethodOutcome"]:c0(),["DeliveryRateEvaluationOutcome"]:c1(),["DeliveryRateEvaluationResponse"]:c2(),["DeliveryRateEvaluationWindow"]:c3(),["MoneyValue"]:c4(),["SharedCodec1158"]:c5(),["SharedCodec1159"]:c6(),["SharedCodec1160"]:c7(),["SharedCodec1161"]:c8(),["SharedCodec1162"]:c9(),["SharedCodec1163"]:c10(),["SharedCodec231"]:c11(),["SharedCodec233"]:c12(),["SharedCodec234"]:c13(),["SharedCodec237"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationResponse(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
