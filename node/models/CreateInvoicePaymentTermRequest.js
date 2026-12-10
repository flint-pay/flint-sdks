import { d339 as c0 } from '../descriptors/data/18.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9955 as c1 } from '../descriptors/data/458.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9957 as c2 } from '../descriptors/data/459.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c3 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8932 as c4, d8933 as c5, d8934 as c6, d8935 as c7, d8936 as c8, d8937 as c9, d8938 as c10, d8939 as c11, d8940 as c12, d8941 as c13, d8942 as c14 } from '../descriptors/data/401.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8943 as c15, d8944 as c16, d8945 as c17, d8946 as c18 } from '../descriptors/data/402.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d339 as d339 } from '../descriptors/data/18.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d339;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInvoicePaymentTermRequest"]:c0(),["InvoiceLateFeePolicyRequest"]:c1(),["InvoicePaymentTermCalculationRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec125"]:c4(),["SharedCodec126"]:c5(),["SharedCodec127"]:c6(),["SharedCodec128"]:c7(),["SharedCodec1765"]:c8(),["SharedCodec1766"]:c9(),["SharedCodec1767"]:c10(),["SharedCodec1768"]:c11(),["SharedCodec1769"]:c12(),["SharedCodec1770"]:c13(),["SharedCodec1771"]:c14(),["SharedCodec1772"]:c15(),["SharedCodec1773"]:c16(),["SharedCodec1774"]:c17(),["SharedCodec1775"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
