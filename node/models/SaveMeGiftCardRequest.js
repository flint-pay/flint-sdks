import { d2046 as c0 } from '../descriptors/data/102.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10365 as c1, d10366 as c2 } from '../descriptors/data/484.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10367 as c3, d10368 as c4, d10369 as c5 } from '../descriptors/data/485.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d2046 as d2046 } from '../descriptors/data/102.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2046;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SaveMeGiftCardRequest"]:c0(),["SharedCodec3063"]:c1(),["SharedCodec3064"]:c2(),["SharedCodec3065"]:c3(),["SharedCodec3066"]:c4(),["SharedCodec3067"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSaveMeGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
