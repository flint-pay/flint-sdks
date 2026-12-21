import { d9373 as c0, d9374 as c12 } from '../descriptors/data/425.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1591 as c2 } from '../descriptors/data/79.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10505 as c3 } from '../descriptors/data/491.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10827 as c4, d10828 as c5, d10829 as c6, d10830 as c7, d10831 as c8, d10847 as c9 } from '../descriptors/data/510.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10848 as c10, d10849 as c11 } from '../descriptors/data/511.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1591 as d1591 } from '../descriptors/data/79.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1591;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["PayOrderRequestSetup"]:c2(),["PaymentSourceCredentialStripePaymentMethod"]:c3(),["SharedCodec2548"]:c4(),["SharedCodec2549"]:c5(),["SharedCodec2550"]:c6(),["SharedCodec2551"]:c7(),["SharedCodec2552"]:c8(),["SharedCodec2568"]:c9(),["SharedCodec2569"]:c10(),["SharedCodec2570"]:c11(),["SharedCodec861"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestSetup(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
