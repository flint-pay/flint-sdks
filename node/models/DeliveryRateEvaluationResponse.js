import { d726 as c0, d727 as c1 } from '../descriptors/data/41.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d733 as c2, d734 as c3 } from '../descriptors/data/42.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c4 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d2141 as c5, d2143 as c6, d2144 as c7, d2145 as c8, d2146 as c9, d2147 as c10 } from '../descriptors/data/105.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9389 as c11 } from '../descriptors/data/426.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9391 as c12, d9392 as c13, d9395 as c14 } from '../descriptors/data/427.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d733 as d733 } from '../descriptors/data/42.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d733;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationMethodOutcome"]:c0(),["DeliveryRateEvaluationOutcome"]:c1(),["DeliveryRateEvaluationResponse"]:c2(),["DeliveryRateEvaluationWindow"]:c3(),["MoneyValue"]:c4(),["SharedCodec1129"]:c5(),["SharedCodec1130"]:c6(),["SharedCodec1131"]:c7(),["SharedCodec1132"]:c8(),["SharedCodec1133"]:c9(),["SharedCodec1134"]:c10(),["SharedCodec213"]:c11(),["SharedCodec215"]:c12(),["SharedCodec216"]:c13(),["SharedCodec219"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationResponse(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
