import { d365 as c0 } from '../descriptors/data/19.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10555 as c1 } from '../descriptors/data/494.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d365 as d365 } from '../descriptors/data/19.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d365;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateMePricePreviewRequest"]:c0(),["PricePreviewLineRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateMePricePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
