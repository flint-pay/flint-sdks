import { d9380 as c0, d9381 as c1, d9385 as c2, d9386 as c5, d9387 as c6, d9388 as c7, d9389 as c8, d9390 as c9 } from '../descriptors/data/426.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c3 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9403 as c4, d9391 as c10, d9392 as c11, d9393 as c12, d9394 as c13, d9395 as c14 } from '../descriptors/data/427.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9380 as d9380 } from '../descriptors/data/426.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9380;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["DeliveryWindowRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec209"]:c4(),["SharedCodec210"]:c5(),["SharedCodec211"]:c6(),["SharedCodec212"]:c7(),["SharedCodec213"]:c8(),["SharedCodec214"]:c9(),["SharedCodec215"]:c10(),["SharedCodec216"]:c11(),["SharedCodec217"]:c12(),["SharedCodec218"]:c13(),["SharedCodec219"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryMethodResultRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
