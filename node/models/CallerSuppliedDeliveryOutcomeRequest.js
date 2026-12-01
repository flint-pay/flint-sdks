import { d9039 as c0, d9043 as c1, d9044 as c3, d9045 as c4, d9046 as c5, d9047 as c6, d9048 as c7, d9049 as c8 } from '../descriptors/data/410.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c2 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9050 as c9, d9051 as c10, d9052 as c11, d9053 as c12, d9054 as c13 } from '../descriptors/data/411.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9039 as d9039 } from '../descriptors/data/410.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9039;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryOutcomeRequest"]:c0(),["DeliveryWindowRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec191"]:c3(),["SharedCodec192"]:c4(),["SharedCodec193"]:c5(),["SharedCodec194"]:c6(),["SharedCodec195"]:c7(),["SharedCodec196"]:c8(),["SharedCodec197"]:c9(),["SharedCodec198"]:c10(),["SharedCodec199"]:c11(),["SharedCodec200"]:c12(),["SharedCodec201"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryOutcomeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
