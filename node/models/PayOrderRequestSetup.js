import { d9358 as c0, d9359 as c12 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1587 as c2 } from '../descriptors/data/79.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10485 as c3 } from '../descriptors/data/490.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10813 as c4, d10814 as c5, d10815 as c6, d10816 as c7, d10817 as c8, d10833 as c9 } from '../descriptors/data/509.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10834 as c10, d10835 as c11 } from '../descriptors/data/510.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1587 as d1587 } from '../descriptors/data/79.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1587;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["PayOrderRequestSetup"]:c2(),["PaymentSourceCredentialStripePaymentMethod"]:c3(),["SharedCodec2546"]:c4(),["SharedCodec2547"]:c5(),["SharedCodec2548"]:c6(),["SharedCodec2549"]:c7(),["SharedCodec2550"]:c8(),["SharedCodec2566"]:c9(),["SharedCodec2567"]:c10(),["SharedCodec2568"]:c11(),["SharedCodec859"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestSetup(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
