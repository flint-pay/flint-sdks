import { d8936 as c0, d8937 as c1, d8950 as c5 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11942 as c2, d11943 as c3 } from '../descriptors/data/579.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11952 as c4, d11956 as c6 } from '../descriptors/data/580.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11956 as d11956 } from '../descriptors/data/580.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11956;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec264"]:c0(),["SharedCodec265"]:c1(),["SharedCodec3277"]:c2(),["SharedCodec3278"]:c3(),["SubscriptionOfferLineItemRequest"]:c4(),["SubscriptionPlanChangeLineItemRequest"]:c5(),["SubscriptionTermsRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionTermsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
