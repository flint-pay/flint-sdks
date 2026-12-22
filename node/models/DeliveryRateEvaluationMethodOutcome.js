import { d734 as c0, d735 as c1 } from '../descriptors/data/41.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d742 as c2 } from '../descriptors/data/42.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d2192 as c4, d2193 as c5 } from '../descriptors/data/107.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d2194 as c6, d2195 as c7, d2196 as c8, d2197 as c9 } from '../descriptors/data/108.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9438 as c10, d9440 as c11, d9441 as c12 } from '../descriptors/data/428.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9444 as c13 } from '../descriptors/data/429.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d734 as d734 } from '../descriptors/data/41.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d734;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationMethodOutcome"]:c0(),["DeliveryRateEvaluationOutcome"]:c1(),["DeliveryRateEvaluationWindow"]:c2(),["MoneyValue"]:c3(),["SharedCodec1156"]:c4(),["SharedCodec1157"]:c5(),["SharedCodec1158"]:c6(),["SharedCodec1159"]:c7(),["SharedCodec1160"]:c8(),["SharedCodec1161"]:c9(),["SharedCodec230"]:c10(),["SharedCodec232"]:c11(),["SharedCodec233"]:c12(),["SharedCodec236"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationMethodOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
