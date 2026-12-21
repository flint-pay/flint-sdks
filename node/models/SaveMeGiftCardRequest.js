import { d2058 as c0 } from '../descriptors/data/103.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10403 as c1, d10404 as c2, d10405 as c3, d10406 as c4, d10407 as c5 } from '../descriptors/data/487.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d2058 as d2058 } from '../descriptors/data/103.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2058;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SaveMeGiftCardRequest"]:c0(),["SharedCodec3096"]:c1(),["SharedCodec3097"]:c2(),["SharedCodec3098"]:c3(),["SharedCodec3099"]:c4(),["SharedCodec3100"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSaveMeGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
