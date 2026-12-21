import { d8626 as c0, d8627 as c1 } from '../descriptors/data/382.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8640 as c2, d8641 as c4, d8642 as c5 } from '../descriptors/data/383.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8610 as c3 } from '../descriptors/data/381.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8352 as c6 } from '../descriptors/data/353.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8352 as d8352 } from '../descriptors/data/353.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8352;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3355"]:c0(),["SharedCodec3356"]:c1(),["SharedCodec388"]:c2(),["SharedCodec5"]:c3(),["SharedCodec648"]:c4(),["SharedCodec649"]:c5(),["UpdateAPIKeyRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateAPIKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
