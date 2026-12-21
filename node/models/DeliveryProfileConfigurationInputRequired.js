import { d697 as c0 } from '../descriptors/data/40.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9427 as c1 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9431 as c2, d9432 as c3, d9435 as c4, d9436 as c5, d9437 as c6, d9440 as c7, d9441 as c8, d9442 as c9, d9443 as c10, d9444 as c11 } from '../descriptors/data/429.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d697 as d697 } from '../descriptors/data/40.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d697;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputRequired"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1097"]:c2(),["SharedCodec1098"]:c3(),["SharedCodec1101"]:c4(),["SharedCodec1102"]:c5(),["SharedCodec1103"]:c6(),["SharedCodec1114"]:c7(),["SharedCodec1115"]:c8(),["SharedCodec1117"]:c9(),["SharedCodec1118"]:c10(),["SharedCodec1119"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputRequired(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
