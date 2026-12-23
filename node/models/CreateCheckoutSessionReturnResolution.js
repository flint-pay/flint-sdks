import { d8910 as c0, d8908 as c9, d8909 as c10 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d280 as c1 } from '../descriptors/data/13.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8738 as c2, d8739 as c3, d8740 as c4, d8741 as c5, d8742 as c6, d8743 as c7, d8750 as c8, d8751 as c11, d8752 as c12, d8753 as c13 } from '../descriptors/data/389.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8756 as c14, d8757 as c15 } from '../descriptors/data/390.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8768 as c16, d8769 as c17 } from '../descriptors/data/391.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d280 as d280 } from '../descriptors/data/13.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d280;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionReturnResolution"]:c1(),["SharedCodec397"]:c2(),["SharedCodec398"]:c3(),["SharedCodec399"]:c4(),["SharedCodec400"]:c5(),["SharedCodec401"]:c6(),["SharedCodec402"]:c7(),["SharedCodec403"]:c8(),["SharedCodec404"]:c9(),["SharedCodec405"]:c10(),["SharedCodec406"]:c11(),["SharedCodec407"]:c12(),["SharedCodec408"]:c13(),["SharedCodec411"]:c14(),["SharedCodec412"]:c15(),["SharedCodec423"]:c16(),["SharedCodec424"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionReturnResolution(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
