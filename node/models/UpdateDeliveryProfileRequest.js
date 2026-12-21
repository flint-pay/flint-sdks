import { d9424 as c0, d9427 as c1 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9431 as c2, d9432 as c3, d9433 as c4, d9434 as c5, d9435 as c6, d9436 as c7, d9437 as c8, d9438 as c9, d9439 as c10, d9440 as c11, d9441 as c12, d9442 as c13, d9443 as c14, d9444 as c15 } from '../descriptors/data/429.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8697 as c16 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8816 as c17 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9171 as c18 } from '../descriptors/data/414.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8363 as c19 } from '../descriptors/data/354.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8363 as d8363 } from '../descriptors/data/354.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8363;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationRequest"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1097"]:c2(),["SharedCodec1098"]:c3(),["SharedCodec1099"]:c4(),["SharedCodec1100"]:c5(),["SharedCodec1101"]:c6(),["SharedCodec1102"]:c7(),["SharedCodec1103"]:c8(),["SharedCodec1110"]:c9(),["SharedCodec1111"]:c10(),["SharedCodec1114"]:c11(),["SharedCodec1115"]:c12(),["SharedCodec1117"]:c13(),["SharedCodec1118"]:c14(),["SharedCodec1119"]:c15(),["SharedCodec3359"]:c16(),["SharedCodec3362"]:c17(),["SharedCodec3370"]:c18(),["UpdateDeliveryProfileRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
