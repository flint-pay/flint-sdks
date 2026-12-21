import { d11327 as c0 } from '../descriptors/data/542.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10557 as c1, d10558 as c2, d10559 as c3, d10560 as c4, d10561 as c5 } from '../descriptors/data/495.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11327 as d11327 } from '../descriptors/data/542.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11327;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PromotionRecurrenceRequest"]:c0(),["SharedCodec2704"]:c1(),["SharedCodec2705"]:c2(),["SharedCodec2706"]:c3(),["SharedCodec2707"]:c4(),["SharedCodec2708"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionRecurrenceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
