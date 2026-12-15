import { d9415 as c0, d9416 as c1, d9420 as c2, d9421 as c5, d9422 as c6, d9423 as c7, d9424 as c8, d9425 as c9, d9426 as c10, d9427 as c11 } from '../descriptors/data/428.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c3 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9438 as c4, d9428 as c12, d9429 as c13, d9430 as c14 } from '../descriptors/data/429.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9415 as d9415 } from '../descriptors/data/428.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9415;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["DeliveryWindowRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec209"]:c4(),["SharedCodec210"]:c5(),["SharedCodec211"]:c6(),["SharedCodec212"]:c7(),["SharedCodec213"]:c8(),["SharedCodec214"]:c9(),["SharedCodec215"]:c10(),["SharedCodec216"]:c11(),["SharedCodec217"]:c12(),["SharedCodec218"]:c13(),["SharedCodec219"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryMethodResultRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
