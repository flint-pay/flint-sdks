import { d10137 as c0 } from '../descriptors/data/466.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11766 as c1 } from '../descriptors/data/565.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1222 as c2 } from '../descriptors/data/62.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11705 as c4, d11706 as c5, d11707 as c6, d11708 as c7, d11709 as c8, d11710 as c9 } from '../descriptors/data/563.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9120 as c10, d9121 as c11 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8794 as c12, d8795 as c13 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1222 as d1222 } from '../descriptors/data/62.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1222;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentOptionLimitRequest"]:c0(),["InvoiceReminderRule"]:c1(),["InvoiceSettingsPatch"]:c2(),["MoneyValue"]:c3(),["SharedCodec1870"]:c4(),["SharedCodec1871"]:c5(),["SharedCodec1872"]:c6(),["SharedCodec1873"]:c7(),["SharedCodec1874"]:c8(),["SharedCodec1875"]:c9(),["SharedCodec1876"]:c10(),["SharedCodec1877"]:c11(),["SharedCodec2"]:c12(),["SharedCodec3"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceSettingsPatch(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
