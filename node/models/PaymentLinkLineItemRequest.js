import { d8530 as c0 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8910 as c1 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11072 as c2 } from '../descriptors/data/524.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8893 as c3 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11088 as c4 } from '../descriptors/data/525.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11093 as c5, d11094 as c6, d11097 as c7, d11098 as c8, d11099 as c9, d11100 as c10, d11101 as c11 } from '../descriptors/data/526.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11106 as c12 } from '../descriptors/data/527.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11107 as c13, d11108 as c14, d11109 as c15 } from '../descriptors/data/528.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11072 as d11072 } from '../descriptors/data/524.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11072;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderLineItemTaxRequest"]:c1(),["PaymentLinkLineItemRequest"]:c2(),["PlatformFeeMoney"]:c3(),["SharedCodec2388"]:c4(),["SharedCodec2393"]:c5(),["SharedCodec2394"]:c6(),["SharedCodec2413"]:c7(),["SharedCodec2414"]:c8(),["SharedCodec2415"]:c9(),["SharedCodec2416"]:c10(),["SharedCodec2417"]:c11(),["SharedCodec2424"]:c12(),["SharedCodec2425"]:c13(),["SharedCodec2426"]:c14(),["SharedCodec2427"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePaymentLinkLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
