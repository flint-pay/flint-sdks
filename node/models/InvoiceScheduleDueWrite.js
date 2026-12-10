import { d9978 as c0 } from '../descriptors/data/460.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9997 as c1, d9998 as c2, d9999 as c3, d10000 as c4, d10001 as c5 } from '../descriptors/data/461.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9978 as d9978 } from '../descriptors/data/460.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9978;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleDueWrite"]:c0(),["SharedCodec1817"]:c1(),["SharedCodec1818"]:c2(),["SharedCodec1819"]:c3(),["SharedCodec1820"]:c4(),["SharedCodec1821"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleDueWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
