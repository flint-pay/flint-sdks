import { d9058 as c0, d9062 as c1, d9063 as c3, d9064 as c4, d9065 as c5, d9066 as c6, d9067 as c7, d9068 as c8 } from '../descriptors/data/411.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c2 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9069 as c9, d9070 as c10, d9071 as c11, d9072 as c12, d9073 as c13 } from '../descriptors/data/412.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9058 as d9058 } from '../descriptors/data/411.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9058;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryOutcomeRequest"]:c0(),["DeliveryWindowRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec191"]:c3(),["SharedCodec192"]:c4(),["SharedCodec193"]:c5(),["SharedCodec194"]:c6(),["SharedCodec195"]:c7(),["SharedCodec196"]:c8(),["SharedCodec197"]:c9(),["SharedCodec198"]:c10(),["SharedCodec199"]:c11(),["SharedCodec200"]:c12(),["SharedCodec201"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryOutcomeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
