import { d2060 as c0 } from '../descriptors/data/103.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10397 as c1, d10398 as c2, d10399 as c3, d10400 as c4, d10401 as c5 } from '../descriptors/data/486.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d2060 as d2060 } from '../descriptors/data/103.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2060;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SaveMeGiftCardRequest"]:c0(),["SharedCodec3100"]:c1(),["SharedCodec3101"]:c2(),["SharedCodec3102"]:c3(),["SharedCodec3103"]:c4(),["SharedCodec3104"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSaveMeGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
