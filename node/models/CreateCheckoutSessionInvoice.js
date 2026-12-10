import { d8862 as c0, d8859 as c2, d8860 as c3, d8861 as c4 } from '../descriptors/data/397.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d267 as c1 } from '../descriptors/data/12.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8695 as c5, d8696 as c6, d8697 as c7, d8698 as c8 } from '../descriptors/data/387.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8699 as c9, d8700 as c10, d8701 as c11 } from '../descriptors/data/388.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d267 as d267 } from '../descriptors/data/12.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d267;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionInvoice"]:c1(),["SharedCodec377"]:c2(),["SharedCodec378"]:c3(),["SharedCodec379"]:c4(),["SharedCodec380"]:c5(),["SharedCodec381"]:c6(),["SharedCodec382"]:c7(),["SharedCodec383"]:c8(),["SharedCodec384"]:c9(),["SharedCodec385"]:c10(),["SharedCodec386"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionInvoice(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
