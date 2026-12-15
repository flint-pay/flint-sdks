import { d8696 as c0 } from '../descriptors/data/387.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8904 as c1, d8899 as c2, d8900 as c3, d8911 as c6, d8912 as c7, d8913 as c8 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8661 as c4 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8780 as c5 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8323 as c9 } from '../descriptors/data/352.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8323 as d8323 } from '../descriptors/data/352.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8323;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSessionBuyerContactRequest"]:c0(),["CheckoutSubscriptionTermsRequest"]:c1(),["SharedCodec245"]:c2(),["SharedCodec246"]:c3(),["SharedCodec3326"]:c4(),["SharedCodec3329"]:c5(),["SharedCodec342"]:c6(),["SharedCodec343"]:c7(),["SubscriptionPlanChangeLineItemRequest"]:c8(),["UpdateCheckoutSessionRequest"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCheckoutSessionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
