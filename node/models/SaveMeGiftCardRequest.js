import { d2060 as c0 } from '../descriptors/data/103.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10396 as c1, d10397 as c2, d10398 as c3, d10399 as c4, d10400 as c5 } from '../descriptors/data/486.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d2060 as d2060 } from '../descriptors/data/103.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2060;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SaveMeGiftCardRequest"]:c0(),["SharedCodec3098"]:c1(),["SharedCodec3099"]:c2(),["SharedCodec3100"]:c3(),["SharedCodec3101"]:c4(),["SharedCodec3102"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSaveMeGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
