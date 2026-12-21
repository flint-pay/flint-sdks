import { d8552 as c0 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8939 as c1 } from '../descriptors/data/401.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11106 as c2 } from '../descriptors/data/526.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8922 as c3 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11123 as c4, d11128 as c5, d11129 as c6 } from '../descriptors/data/528.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11132 as c7, d11133 as c8, d11134 as c9, d11135 as c10, d11136 as c11 } from '../descriptors/data/529.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11141 as c12, d11142 as c13, d11143 as c14 } from '../descriptors/data/530.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11144 as c15 } from '../descriptors/data/531.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11106 as d11106 } from '../descriptors/data/526.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11106;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderLineItemTaxRequest"]:c1(),["PaymentLinkLineItemRequest"]:c2(),["PlatformFeeMoney"]:c3(),["SharedCodec2421"]:c4(),["SharedCodec2426"]:c5(),["SharedCodec2427"]:c6(),["SharedCodec2446"]:c7(),["SharedCodec2447"]:c8(),["SharedCodec2448"]:c9(),["SharedCodec2449"]:c10(),["SharedCodec2450"]:c11(),["SharedCodec2457"]:c12(),["SharedCodec2458"]:c13(),["SharedCodec2459"]:c14(),["SharedCodec2460"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePaymentLinkLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
