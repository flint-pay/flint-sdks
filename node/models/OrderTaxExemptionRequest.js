import { d9080 as c0 } from '../descriptors/data/409.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10060 as c1, d10068 as c2, d10069 as c3, d10070 as c4, d10071 as c5, d10072 as c6, d10073 as c7, d10074 as c8 } from '../descriptors/data/464.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8904 as c9, d8905 as c10 } from '../descriptors/data/399.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8906 as c11, d8907 as c12 } from '../descriptors/data/400.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10060 as d10060 } from '../descriptors/data/464.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10060;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["OrderTaxExemptionRequest"]:c1(),["SharedCodec2200"]:c2(),["SharedCodec2201"]:c3(),["SharedCodec2202"]:c4(),["SharedCodec2203"]:c5(),["SharedCodec2207"]:c6(),["SharedCodec2208"]:c7(),["SharedCodec2209"]:c8(),["SharedCodec774"]:c9(),["SharedCodec775"]:c10(),["SharedCodec776"]:c11(),["SharedCodec777"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxExemptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
