import { d11389 as c0, d11390 as c1, d11404 as c2 } from '../descriptors/data/549.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11404 as d11404 } from '../descriptors/data/549.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11404;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3110"]:c0(),["SharedCodec3111"]:c1(),["SubscriptionTaxRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
