import { d687 as c0 } from '../descriptors/data/40.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9355 as c1 } from '../descriptors/data/424.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9359 as c2, d9360 as c3, d9363 as c4, d9364 as c5, d9365 as c6, d9368 as c7, d9369 as c8, d9370 as c9, d9371 as c10, d9372 as c11 } from '../descriptors/data/425.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d687 as d687 } from '../descriptors/data/40.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d687;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputRequired"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1068"]:c2(),["SharedCodec1069"]:c3(),["SharedCodec1072"]:c4(),["SharedCodec1073"]:c5(),["SharedCodec1074"]:c6(),["SharedCodec1085"]:c7(),["SharedCodec1086"]:c8(),["SharedCodec1088"]:c9(),["SharedCodec1089"]:c10(),["SharedCodec1090"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputRequired(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
