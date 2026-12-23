import { d8910 as c0, d8908 as c2, d8909 as c3 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d360 as c1 } from '../descriptors/data/19.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10459 as c4, d10460 as c5, d10461 as c6, d10462 as c7, d10463 as c8, d10464 as c9 } from '../descriptors/data/488.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d360 as d360 } from '../descriptors/data/19.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d360;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateMeCheckoutSessionRequest"]:c1(),["SharedCodec404"]:c2(),["SharedCodec405"]:c3(),["SharedCodec526"]:c4(),["SharedCodec527"]:c5(),["SharedCodec528"]:c6(),["SharedCodec529"]:c7(),["SharedCodec530"]:c8(),["SharedCodec531"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateMeCheckoutSessionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
