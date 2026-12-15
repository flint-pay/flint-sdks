import { d8897 as c0, d8895 as c9, d8896 as c10 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d274 as c1 } from '../descriptors/data/13.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8724 as c2, d8725 as c3, d8726 as c4, d8727 as c5, d8728 as c6, d8729 as c7, d8730 as c8, d8731 as c11, d8732 as c12, d8733 as c13, d8737 as c14, d8738 as c15 } from '../descriptors/data/389.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8755 as c16, d8756 as c17 } from '../descriptors/data/391.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d274 as d274 } from '../descriptors/data/13.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d274;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionReturnResolution"]:c1(),["SharedCodec379"]:c2(),["SharedCodec380"]:c3(),["SharedCodec381"]:c4(),["SharedCodec382"]:c5(),["SharedCodec383"]:c6(),["SharedCodec384"]:c7(),["SharedCodec385"]:c8(),["SharedCodec386"]:c9(),["SharedCodec387"]:c10(),["SharedCodec388"]:c11(),["SharedCodec389"]:c12(),["SharedCodec390"]:c13(),["SharedCodec393"]:c14(),["SharedCodec394"]:c15(),["SharedCodec405"]:c16(),["SharedCodec406"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionReturnResolution(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
