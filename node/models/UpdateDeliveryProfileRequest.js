import { d9352 as c0, d9355 as c1 } from '../descriptors/data/424.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9359 as c2, d9360 as c3, d9361 as c4, d9362 as c5, d9363 as c6, d9364 as c7, d9365 as c8, d9366 as c9, d9367 as c10, d9368 as c11, d9369 as c12, d9370 as c13, d9371 as c14, d9372 as c15 } from '../descriptors/data/425.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8636 as c16 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8744 as c17 } from '../descriptors/data/391.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9099 as c18 } from '../descriptors/data/410.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8306 as c19 } from '../descriptors/data/350.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8306 as d8306 } from '../descriptors/data/350.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8306;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationRequest"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1068"]:c2(),["SharedCodec1069"]:c3(),["SharedCodec1070"]:c4(),["SharedCodec1071"]:c5(),["SharedCodec1072"]:c6(),["SharedCodec1073"]:c7(),["SharedCodec1074"]:c8(),["SharedCodec1081"]:c9(),["SharedCodec1082"]:c10(),["SharedCodec1085"]:c11(),["SharedCodec1086"]:c12(),["SharedCodec1088"]:c13(),["SharedCodec1089"]:c14(),["SharedCodec1090"]:c15(),["SharedCodec3308"]:c16(),["SharedCodec3311"]:c17(),["SharedCodec3319"]:c18(),["UpdateDeliveryProfileRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
