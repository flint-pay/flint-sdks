import { d8912 as c0, d8913 as c1, d8926 as c5 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11911 as c2, d11912 as c3, d11921 as c4 } from '../descriptors/data/576.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11925 as c6 } from '../descriptors/data/577.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11925 as d11925 } from '../descriptors/data/577.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11925;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec262"]:c0(),["SharedCodec263"]:c1(),["SharedCodec3276"]:c2(),["SharedCodec3277"]:c3(),["SubscriptionOfferLineItemRequest"]:c4(),["SubscriptionPlanChangeLineItemRequest"]:c5(),["SubscriptionTermsRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionTermsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
