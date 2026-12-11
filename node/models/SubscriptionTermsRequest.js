import { d8864 as c0, d8865 as c1, d8878 as c5 } from '../descriptors/data/398.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11845 as c2, d11846 as c3, d11855 as c4 } from '../descriptors/data/573.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11859 as c6 } from '../descriptors/data/574.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11859 as d11859 } from '../descriptors/data/574.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11859;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec245"]:c0(),["SharedCodec246"]:c1(),["SharedCodec3226"]:c2(),["SharedCodec3227"]:c3(),["SubscriptionOfferLineItemRequest"]:c4(),["SubscriptionPlanChangeLineItemRequest"]:c5(),["SubscriptionTermsRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionTermsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
