import { d9957 as c0 } from '../descriptors/data/459.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8936 as c1, d8937 as c2, d8938 as c3, d8939 as c4, d8940 as c5, d8941 as c6, d8942 as c7 } from '../descriptors/data/401.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8943 as c8, d8944 as c9, d8945 as c10, d8946 as c11 } from '../descriptors/data/402.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9957 as d9957 } from '../descriptors/data/459.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9957;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1765"]:c1(),["SharedCodec1766"]:c2(),["SharedCodec1767"]:c3(),["SharedCodec1768"]:c4(),["SharedCodec1769"]:c5(),["SharedCodec1770"]:c6(),["SharedCodec1771"]:c7(),["SharedCodec1772"]:c8(),["SharedCodec1773"]:c9(),["SharedCodec1774"]:c10(),["SharedCodec1775"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
