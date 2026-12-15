import { d8897 as c0, d8895 as c9, d8896 as c10 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d267 as c1 } from '../descriptors/data/12.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8724 as c2, d8725 as c3, d8726 as c4, d8727 as c5, d8728 as c6, d8729 as c7, d8730 as c8, d8731 as c11, d8732 as c12, d8733 as c13, d8735 as c14, d8736 as c15, d8737 as c16, d8738 as c17 } from '../descriptors/data/389.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d267 as d267 } from '../descriptors/data/12.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d267;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionInvoice"]:c1(),["SharedCodec379"]:c2(),["SharedCodec380"]:c3(),["SharedCodec381"]:c4(),["SharedCodec382"]:c5(),["SharedCodec383"]:c6(),["SharedCodec384"]:c7(),["SharedCodec385"]:c8(),["SharedCodec386"]:c9(),["SharedCodec387"]:c10(),["SharedCodec388"]:c11(),["SharedCodec389"]:c12(),["SharedCodec390"]:c13(),["SharedCodec391"]:c14(),["SharedCodec392"]:c15(),["SharedCodec393"]:c16(),["SharedCodec394"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionInvoice(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
