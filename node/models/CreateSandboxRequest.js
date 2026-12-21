import { d449 as c0 } from '../descriptors/data/27.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8640 as c1, d8641 as c4, d8642 as c5 } from '../descriptors/data/383.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8610 as c2 } from '../descriptors/data/381.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11724 as c3, d11725 as c6, d11726 as c7 } from '../descriptors/data/567.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d449 as d449 } from '../descriptors/data/27.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d449;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSandboxRequest"]:c0(),["SharedCodec388"]:c1(),["SharedCodec5"]:c2(),["SharedCodec647"]:c3(),["SharedCodec648"]:c4(),["SharedCodec649"]:c5(),["SharedCodec650"]:c6(),["SharedCodec651"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSandboxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
