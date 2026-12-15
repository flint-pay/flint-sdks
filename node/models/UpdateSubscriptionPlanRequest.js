import { d8671 as c0, d8672 as c1, d8673 as c2, d8660 as c4, d8662 as c13, d8663 as c14, d8661 as c15 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9352 as c3, d9349 as c30, d9350 as c31, d9351 as c32 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c5 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8910 as c6 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9528 as c7 } from '../descriptors/data/434.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9487 as c8 } from '../descriptors/data/432.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11846 as c9, d11847 as c10, d11848 as c11, d11849 as c12, d11845 as c38 } from '../descriptors/data/572.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8685 as c16 } from '../descriptors/data/386.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9037 as c17 } from '../descriptors/data/407.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11853 as c18, d11854 as c19, d11855 as c20, d11856 as c21 } from '../descriptors/data/573.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9379 as c22, d9380 as c24, d9381 as c27, d9382 as c28, d9383 as c29 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9371 as c23, d9372 as c25, d9373 as c26 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11861 as c33, d11862 as c34, d11863 as c35, d11864 as c36, d11866 as c37, d11869 as c39 } from '../descriptors/data/574.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8588 as c40 } from '../descriptors/data/379.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11871 as c41 } from '../descriptors/data/575.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8403 as c42 } from '../descriptors/data/359.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8403 as d8403 } from '../descriptors/data/359.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8403;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImageInputFile"]:c0(),["ImageInputSourceURL"]:c1(),["ImageRequest"]:c2(),["InventoryRoutingSourceRequest"]:c3(),["MetadataRequest"]:c4(),["MoneyValue"]:c5(),["OrderLineItemTaxRequest"]:c6(),["SharedCodec202"]:c7(),["SharedCodec203"]:c8(),["SharedCodec3218"]:c9(),["SharedCodec3219"]:c10(),["SharedCodec3220"]:c11(),["SharedCodec3221"]:c12(),["SharedCodec3324"]:c13(),["SharedCodec3325"]:c14(),["SharedCodec3326"]:c15(),["SharedCodec3328"]:c16(),["SharedCodec3330"]:c17(),["SharedCodec3474"]:c18(),["SharedCodec3475"]:c19(),["SharedCodec3476"]:c20(),["SharedCodec3477"]:c21(),["SharedCodec534"]:c22(),["SharedCodec535"]:c23(),["SharedCodec536"]:c24(),["SharedCodec537"]:c25(),["SharedCodec538"]:c26(),["SharedCodec550"]:c27(),["SharedCodec551"]:c28(),["SharedCodec552"]:c29(),["SharedCodec644"]:c30(),["SharedCodec645"]:c31(),["SharedCodec646"]:c32(),["SharedCodec661"]:c33(),["SharedCodec662"]:c34(),["SharedCodec663"]:c35(),["SharedCodec664"]:c36(),["SubscriptionEndAfterCyclesRequest"]:c37(),["SubscriptionIntervalOptionRequest"]:c38(),["SubscriptionPlanChangeOptionRequest"]:c39(),["TextModifierRequest"]:c40(),["UpdateSubscriptionPlanLineItemRequest"]:c41(),["UpdateSubscriptionPlanRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
