import { d8660 as c0 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8910 as c2 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9528 as c3 } from '../descriptors/data/434.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9487 as c4 } from '../descriptors/data/432.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11846 as c5, d11847 as c6, d11848 as c7, d11849 as c8 } from '../descriptors/data/572.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11853 as c9, d11854 as c10, d11855 as c11 } from '../descriptors/data/573.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9379 as c12, d9380 as c14, d9381 as c17, d9382 as c18, d9383 as c19 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9371 as c13, d9372 as c15, d9373 as c16 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8588 as c20 } from '../descriptors/data/379.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11871 as c21 } from '../descriptors/data/575.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11871 as d11871 } from '../descriptors/data/575.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11871;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MetadataRequest"]:c0(),["MoneyValue"]:c1(),["OrderLineItemTaxRequest"]:c2(),["SharedCodec202"]:c3(),["SharedCodec203"]:c4(),["SharedCodec3218"]:c5(),["SharedCodec3219"]:c6(),["SharedCodec3220"]:c7(),["SharedCodec3221"]:c8(),["SharedCodec3474"]:c9(),["SharedCodec3475"]:c10(),["SharedCodec3476"]:c11(),["SharedCodec534"]:c12(),["SharedCodec535"]:c13(),["SharedCodec536"]:c14(),["SharedCodec537"]:c15(),["SharedCodec538"]:c16(),["SharedCodec550"]:c17(),["SharedCodec551"]:c18(),["SharedCodec552"]:c19(),["TextModifierRequest"]:c20(),["UpdateSubscriptionPlanLineItemRequest"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
