import { d387 as c0 } from '../descriptors/data/22.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8635 as c1 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c2 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10953 as c3, d10954 as c4 } from '../descriptors/data/516.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10838 as c5 } from '../descriptors/data/509.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8857 as c6 } from '../descriptors/data/397.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8866 as c7 } from '../descriptors/data/398.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9658 as c8 } from '../descriptors/data/443.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10995 as c9, d10996 as c10, d10997 as c11, d10998 as c12, d10999 as c13, d11000 as c14, d11001 as c15, d11002 as c16, d11003 as c17, d11004 as c18, d11005 as c19, d11006 as c20, d11007 as c21, d11008 as c22, d11009 as c23, d11010 as c24 } from '../descriptors/data/519.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d387 as d387 } from '../descriptors/data/22.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d387;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePaymentIntentRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["OrderPaymentSourceCardSelection"]:c3(),["OrderPaymentSourceSelection"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeMoney"]:c6(),["PlatformFeeRequest"]:c7(),["SharedCodec229"]:c8(),["SharedCodec557"]:c9(),["SharedCodec558"]:c10(),["SharedCodec559"]:c11(),["SharedCodec560"]:c12(),["SharedCodec561"]:c13(),["SharedCodec562"]:c14(),["SharedCodec563"]:c15(),["SharedCodec564"]:c16(),["SharedCodec565"]:c17(),["SharedCodec566"]:c18(),["SharedCodec567"]:c19(),["SharedCodec568"]:c20(),["SharedCodec569"]:c21(),["SharedCodec570"]:c22(),["SharedCodec571"]:c23(),["SharedCodec572"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
