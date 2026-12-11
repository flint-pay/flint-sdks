import { d451 as c0 } from '../descriptors/data/28.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8646 as c1, d8647 as c2, d8648 as c3 } from '../descriptors/data/384.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9317 as c4, d9314 as c25, d9315 as c26, d9316 as c27 } from '../descriptors/data/422.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8635 as c5 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c6 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8875 as c7 } from '../descriptors/data/398.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9493 as c8 } from '../descriptors/data/432.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9452 as c9 } from '../descriptors/data/430.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11794 as c10, d11795 as c11, d11796 as c12, d11797 as c13, d11798 as c14, d11799 as c15, d11800 as c16, d11793 as c33 } from '../descriptors/data/569.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9344 as c17, d9345 as c19, d9346 as c22, d9347 as c23, d9348 as c24 } from '../descriptors/data/424.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9336 as c18, d9337 as c20, d9338 as c21 } from '../descriptors/data/423.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11809 as c28, d11810 as c29, d11811 as c30, d11812 as c31, d11814 as c32, d11817 as c34, d11818 as c35 } from '../descriptors/data/571.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8563 as c36 } from '../descriptors/data/378.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d451 as d451 } from '../descriptors/data/28.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d451;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSubscriptionPlanRequest"]:c0(),["ImageInputFile"]:c1(),["ImageInputSourceURL"]:c2(),["ImageRequest"]:c3(),["InventoryRoutingSourceRequest"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["OrderLineItemTaxRequest"]:c7(),["SharedCodec202"]:c8(),["SharedCodec203"]:c9(),["SharedCodec3200"]:c10(),["SharedCodec3201"]:c11(),["SharedCodec3202"]:c12(),["SharedCodec3203"]:c13(),["SharedCodec3205"]:c14(),["SharedCodec3206"]:c15(),["SharedCodec3207"]:c16(),["SharedCodec525"]:c17(),["SharedCodec526"]:c18(),["SharedCodec527"]:c19(),["SharedCodec528"]:c20(),["SharedCodec529"]:c21(),["SharedCodec541"]:c22(),["SharedCodec542"]:c23(),["SharedCodec543"]:c24(),["SharedCodec632"]:c25(),["SharedCodec633"]:c26(),["SharedCodec634"]:c27(),["SharedCodec649"]:c28(),["SharedCodec650"]:c29(),["SharedCodec651"]:c30(),["SharedCodec652"]:c31(),["SubscriptionEndAfterCyclesRequest"]:c32(),["SubscriptionIntervalOptionRequest"]:c33(),["SubscriptionPlanChangeOptionRequest"]:c34(),["SubscriptionPlanLineItemRequest"]:c35(),["TextModifierRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
