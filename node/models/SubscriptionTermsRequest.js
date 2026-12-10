import { d8864 as c0, d8865 as c1, d8878 as c5 } from '../descriptors/data/398.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11845 as c2, d11846 as c3, d11855 as c4 } from '../descriptors/data/573.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11859 as c6 } from '../descriptors/data/574.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11859 as d11859 } from '../descriptors/data/574.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11859;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec245"]:c0(),["SharedCodec246"]:c1(),["SharedCodec3226"]:c2(),["SharedCodec3227"]:c3(),["SubscriptionOfferLineItemRequest"]:c4(),["SubscriptionPlanChangeLineItemRequest"]:c5(),["SubscriptionTermsRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionTermsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
