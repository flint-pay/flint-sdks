import { d293 as c0 } from '../descriptors/data/15.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9352 as c1, d9355 as c2 } from '../descriptors/data/424.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8635 as c3 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9359 as c4, d9360 as c5, d9361 as c6, d9362 as c7, d9363 as c8, d9364 as c9, d9365 as c10, d9366 as c11, d9367 as c12, d9368 as c13, d9369 as c14, d9370 as c15, d9371 as c16, d9372 as c17 } from '../descriptors/data/425.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d293 as d293 } from '../descriptors/data/15.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d293;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateDeliveryProfileRequest"]:c0(),["DeliveryProfileConfigurationRequest"]:c1(),["DeliveryProfileOriginPolicyRequest"]:c2(),["MetadataRequest"]:c3(),["SharedCodec1068"]:c4(),["SharedCodec1069"]:c5(),["SharedCodec1070"]:c6(),["SharedCodec1071"]:c7(),["SharedCodec1072"]:c8(),["SharedCodec1073"]:c9(),["SharedCodec1074"]:c10(),["SharedCodec1081"]:c11(),["SharedCodec1082"]:c12(),["SharedCodec1085"]:c13(),["SharedCodec1086"]:c14(),["SharedCodec1088"]:c15(),["SharedCodec1089"]:c16(),["SharedCodec1090"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
