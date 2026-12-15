import { d453 as c0 } from '../descriptors/data/28.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8671 as c1, d8672 as c2, d8673 as c3, d8660 as c5 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9352 as c4, d9349 as c25, d9350 as c26, d9351 as c27 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c6 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8910 as c7 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9528 as c8 } from '../descriptors/data/434.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9487 as c9 } from '../descriptors/data/432.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11846 as c10, d11847 as c11, d11848 as c12, d11849 as c13, d11845 as c33 } from '../descriptors/data/572.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11850 as c14, d11851 as c15, d11852 as c16 } from '../descriptors/data/573.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9379 as c17, d9380 as c19, d9381 as c22, d9382 as c23, d9383 as c24 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9371 as c18, d9372 as c20, d9373 as c21 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11861 as c28, d11862 as c29, d11863 as c30, d11864 as c31, d11866 as c32, d11869 as c34, d11870 as c35 } from '../descriptors/data/574.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8588 as c36 } from '../descriptors/data/379.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d453 as d453 } from '../descriptors/data/28.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d453;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSubscriptionPlanRequest"]:c0(),["ImageInputFile"]:c1(),["ImageInputSourceURL"]:c2(),["ImageRequest"]:c3(),["InventoryRoutingSourceRequest"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["OrderLineItemTaxRequest"]:c7(),["SharedCodec202"]:c8(),["SharedCodec203"]:c9(),["SharedCodec3218"]:c10(),["SharedCodec3219"]:c11(),["SharedCodec3220"]:c12(),["SharedCodec3221"]:c13(),["SharedCodec3223"]:c14(),["SharedCodec3224"]:c15(),["SharedCodec3225"]:c16(),["SharedCodec534"]:c17(),["SharedCodec535"]:c18(),["SharedCodec536"]:c19(),["SharedCodec537"]:c20(),["SharedCodec538"]:c21(),["SharedCodec550"]:c22(),["SharedCodec551"]:c23(),["SharedCodec552"]:c24(),["SharedCodec644"]:c25(),["SharedCodec645"]:c26(),["SharedCodec646"]:c27(),["SharedCodec661"]:c28(),["SharedCodec662"]:c29(),["SharedCodec663"]:c30(),["SharedCodec664"]:c31(),["SubscriptionEndAfterCyclesRequest"]:c32(),["SubscriptionIntervalOptionRequest"]:c33(),["SubscriptionPlanChangeOptionRequest"]:c34(),["SubscriptionPlanLineItemRequest"]:c35(),["TextModifierRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
