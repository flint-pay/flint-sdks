import { d10011 as c0 } from '../descriptors/data/460.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10137 as c1 } from '../descriptors/data/466.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10018 as c2, d10023 as c6, d10024 as c7, d10025 as c8, d10026 as c9, d10027 as c10, d10028 as c11 } from '../descriptors/data/461.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9005 as c4, d9006 as c5 } from '../descriptors/data/405.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10029 as c12 } from '../descriptors/data/462.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10011 as d10011 } from '../descriptors/data/460.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10011;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceCollectionRequest"]:c0(),["InvoicePaymentOptionLimitRequest"]:c1(),["InvoicePaymentPolicyRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1656"]:c4(),["SharedCodec1657"]:c5(),["SharedCodec1678"]:c6(),["SharedCodec1679"]:c7(),["SharedCodec1680"]:c8(),["SharedCodec1683"]:c9(),["SharedCodec1684"]:c10(),["SharedCodec1685"]:c11(),["SharedCodec1686"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceCollectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
