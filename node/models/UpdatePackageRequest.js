import { d8697 as c0 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8816 as c1 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10951 as c2, d10952 as c3, d10953 as c4, d10954 as c5 } from '../descriptors/data/518.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8395 as c6 } from '../descriptors/data/357.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8395 as d8395 } from '../descriptors/data/357.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8395;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3359"]:c0(),["SharedCodec3362"]:c1(),["SharedCodec3433"]:c2(),["SharedCodec3434"]:c3(),["SharedCodec3435"]:c4(),["SharedCodec3436"]:c5(),["UpdatePackageRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePackageRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
