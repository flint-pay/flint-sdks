import { d249 as c0 } from '../descriptors/data/11.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10837 as c1, d10839 as c2, d10840 as c3, d10841 as c4 } from '../descriptors/data/509.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10842 as c5, d10843 as c6, d10844 as c11, d10845 as c13, d10846 as c14, d10847 as c15 } from '../descriptors/data/510.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10972 as c7, d10973 as c8, d10976 as c9, d10978 as c10, d10979 as c12 } from '../descriptors/data/518.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d249 as d249 } from '../descriptors/data/11.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d249;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConfirmPaymentIntentRequest"]:c0(),["PaymentSourceCredential"]:c1(),["ReaderPaymentSourceTip"]:c2(),["SharedCodec2478"]:c3(),["SharedCodec2479"]:c4(),["SharedCodec2480"]:c5(),["SharedCodec2481"]:c6(),["SharedCodec354"]:c7(),["SharedCodec355"]:c8(),["SharedCodec356"]:c9(),["SharedCodec357"]:c10(),["SharedCodec358"]:c11(),["SharedCodec359"]:c12(),["SharedCodec360"]:c13(),["SharedCodec361"]:c14(),["SharedCodec362"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConfirmPaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
