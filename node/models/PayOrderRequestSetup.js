import { d9358 as c0, d9359 as c12 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1587 as c2 } from '../descriptors/data/79.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10484 as c3 } from '../descriptors/data/489.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10812 as c4, d10813 as c5, d10814 as c6, d10815 as c7, d10816 as c8, d10832 as c9 } from '../descriptors/data/508.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10833 as c10, d10834 as c11 } from '../descriptors/data/509.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1587 as d1587 } from '../descriptors/data/79.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1587;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["PayOrderRequestSetup"]:c2(),["PaymentSourceCredentialStripePaymentMethod"]:c3(),["SharedCodec2545"]:c4(),["SharedCodec2546"]:c5(),["SharedCodec2547"]:c6(),["SharedCodec2548"]:c7(),["SharedCodec2549"]:c8(),["SharedCodec2565"]:c9(),["SharedCodec2566"]:c10(),["SharedCodec2567"]:c11(),["SharedCodec861"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestSetup(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
