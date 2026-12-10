import { d9957 as c0, d9958 as c17, d9959 as c18 } from '../descriptors/data/459.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8932 as c2, d8933 as c3, d8934 as c4, d8935 as c5, d8936 as c6, d8937 as c7, d8938 as c8, d8939 as c9, d8940 as c10, d8941 as c11, d8942 as c12 } from '../descriptors/data/401.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8943 as c13, d8944 as c14, d8945 as c15, d8946 as c16 } from '../descriptors/data/402.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8319 as c19 } from '../descriptors/data/351.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8319 as d8319 } from '../descriptors/data/351.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8319;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec125"]:c2(),["SharedCodec126"]:c3(),["SharedCodec127"]:c4(),["SharedCodec128"]:c5(),["SharedCodec1765"]:c6(),["SharedCodec1766"]:c7(),["SharedCodec1767"]:c8(),["SharedCodec1768"]:c9(),["SharedCodec1769"]:c10(),["SharedCodec1770"]:c11(),["SharedCodec1771"]:c12(),["SharedCodec1772"]:c13(),["SharedCodec1773"]:c14(),["SharedCodec1774"]:c15(),["SharedCodec1775"]:c16(),["SharedCodec3340"]:c17(),["SharedCodec3341"]:c18(),["UpdateInvoicePaymentTermRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
