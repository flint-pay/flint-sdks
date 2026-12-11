import { d8747 as c0, d8745 as c3, d8746 as c6 } from '../descriptors/data/391.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d356 as c1 } from '../descriptors/data/19.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9495 as c2 } from '../descriptors/data/432.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8864 as c4, d8865 as c5 } from '../descriptors/data/398.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10438 as c7, d10439 as c8, d10440 as c14, d10425 as c17 } from '../descriptors/data/487.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10419 as c9, d10420 as c10, d10421 as c11, d10422 as c12, d10423 as c13 } from '../descriptors/data/486.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10537 as c15, d10539 as c16 } from '../descriptors/data/493.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d356 as d356 } from '../descriptors/data/19.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d356;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateMeSubscriptionPreviewRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["SharedCodec2"]:c3(),["SharedCodec245"]:c4(),["SharedCodec246"]:c5(),["SharedCodec3"]:c6(),["SharedCodec3137"]:c7(),["SharedCodec3138"]:c8(),["SharedCodec505"]:c9(),["SharedCodec506"]:c10(),["SharedCodec507"]:c11(),["SharedCodec508"]:c12(),["SharedCodec509"]:c13(),["SubscriptionDeliveryDestinationRequest"]:c14(),["SubscriptionDeliveryRequest"]:c15(),["SubscriptionQuantityChangeLineItemRequest"]:c16(),["SubscriptionSwapPreviewRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateMeSubscriptionPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
