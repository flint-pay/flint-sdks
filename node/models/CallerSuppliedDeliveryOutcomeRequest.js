import { d9416 as c0, d9420 as c1, d9421 as c4, d9422 as c5, d9423 as c6, d9424 as c7, d9425 as c8, d9426 as c9, d9427 as c10 } from '../descriptors/data/428.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c2 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9438 as c3, d9428 as c11, d9429 as c12, d9430 as c13 } from '../descriptors/data/429.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9416 as d9416 } from '../descriptors/data/428.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9416;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryOutcomeRequest"]:c0(),["DeliveryWindowRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec209"]:c3(),["SharedCodec210"]:c4(),["SharedCodec211"]:c5(),["SharedCodec212"]:c6(),["SharedCodec213"]:c7(),["SharedCodec214"]:c8(),["SharedCodec215"]:c9(),["SharedCodec216"]:c10(),["SharedCodec217"]:c11(),["SharedCodec218"]:c12(),["SharedCodec219"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryOutcomeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
