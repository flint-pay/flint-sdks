import { d9969 as c0 } from '../descriptors/data/459.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10095 as c1 } from '../descriptors/data/465.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9976 as c2, d9981 as c6, d9982 as c7, d9983 as c8, d9984 as c9, d9985 as c10, d9986 as c11, d9987 as c12 } from '../descriptors/data/460.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c3 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8957 as c4, d8958 as c5 } from '../descriptors/data/403.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9969 as d9969 } from '../descriptors/data/459.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9969;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceCollectionRequest"]:c0(),["InvoicePaymentOptionLimitRequest"]:c1(),["InvoicePaymentPolicyRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1627"]:c4(),["SharedCodec1628"]:c5(),["SharedCodec1649"]:c6(),["SharedCodec1650"]:c7(),["SharedCodec1651"]:c8(),["SharedCodec1654"]:c9(),["SharedCodec1655"]:c10(),["SharedCodec1656"]:c11(),["SharedCodec1657"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceCollectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
