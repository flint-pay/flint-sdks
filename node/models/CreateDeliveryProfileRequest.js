import { d303 as c0 } from '../descriptors/data/15.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9424 as c1, d9427 as c2 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c3 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9431 as c4, d9432 as c5, d9433 as c6, d9434 as c7, d9435 as c8, d9436 as c9, d9437 as c10, d9438 as c11, d9439 as c12, d9440 as c13, d9441 as c14, d9442 as c15, d9443 as c16, d9444 as c17 } from '../descriptors/data/429.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d303 as d303 } from '../descriptors/data/15.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d303;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateDeliveryProfileRequest"]:c0(),["DeliveryProfileConfigurationRequest"]:c1(),["DeliveryProfileOriginPolicyRequest"]:c2(),["MetadataRequest"]:c3(),["SharedCodec1097"]:c4(),["SharedCodec1098"]:c5(),["SharedCodec1099"]:c6(),["SharedCodec1100"]:c7(),["SharedCodec1101"]:c8(),["SharedCodec1102"]:c9(),["SharedCodec1103"]:c10(),["SharedCodec1110"]:c11(),["SharedCodec1111"]:c12(),["SharedCodec1114"]:c13(),["SharedCodec1115"]:c14(),["SharedCodec1117"]:c15(),["SharedCodec1118"]:c16(),["SharedCodec1119"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
