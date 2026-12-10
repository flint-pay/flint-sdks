import { d685 as c0 } from '../descriptors/data/40.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9355 as c1 } from '../descriptors/data/424.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9361 as c2, d9362 as c3, d9368 as c4, d9369 as c5, d9370 as c6, d9371 as c7, d9372 as c8 } from '../descriptors/data/425.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d685 as d685 } from '../descriptors/data/40.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d685;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputNone"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1070"]:c2(),["SharedCodec1071"]:c3(),["SharedCodec1085"]:c4(),["SharedCodec1086"]:c5(),["SharedCodec1088"]:c6(),["SharedCodec1089"]:c7(),["SharedCodec1090"]:c8()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputNone(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
