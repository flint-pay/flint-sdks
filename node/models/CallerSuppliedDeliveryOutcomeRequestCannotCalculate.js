import { d154 as c0 } from '../descriptors/data/8.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9467 as c1, d9458 as c3, d9459 as c4 } from '../descriptors/data/430.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9450 as c2 } from '../descriptors/data/429.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d154 as d154 } from '../descriptors/data/8.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d154;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryOutcomeRequestCannotCalculate"]:c0(),["SharedCodec229"]:c1(),["SharedCodec230"]:c2(),["SharedCodec238"]:c3(),["SharedCodec239"]:c4()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryOutcomeRequestCannotCalculate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
