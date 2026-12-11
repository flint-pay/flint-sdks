import { d8635 as c0 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8875 as c2 } from '../descriptors/data/398.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9493 as c3 } from '../descriptors/data/432.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9452 as c4 } from '../descriptors/data/430.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11794 as c5, d11795 as c6, d11796 as c7, d11797 as c8, d11798 as c9, d11799 as c10, d11800 as c11 } from '../descriptors/data/569.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9344 as c12, d9345 as c14, d9346 as c17, d9347 as c18, d9348 as c19 } from '../descriptors/data/424.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9336 as c13, d9337 as c15, d9338 as c16 } from '../descriptors/data/423.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11818 as c20 } from '../descriptors/data/571.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8563 as c21 } from '../descriptors/data/378.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11818 as d11818 } from '../descriptors/data/571.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11818;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MetadataRequest"]:c0(),["MoneyValue"]:c1(),["OrderLineItemTaxRequest"]:c2(),["SharedCodec202"]:c3(),["SharedCodec203"]:c4(),["SharedCodec3200"]:c5(),["SharedCodec3201"]:c6(),["SharedCodec3202"]:c7(),["SharedCodec3203"]:c8(),["SharedCodec3205"]:c9(),["SharedCodec3206"]:c10(),["SharedCodec3207"]:c11(),["SharedCodec525"]:c12(),["SharedCodec526"]:c13(),["SharedCodec527"]:c14(),["SharedCodec528"]:c15(),["SharedCodec529"]:c16(),["SharedCodec541"]:c17(),["SharedCodec542"]:c18(),["SharedCodec543"]:c19(),["SubscriptionPlanLineItemRequest"]:c20(),["TextModifierRequest"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionPlanLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
