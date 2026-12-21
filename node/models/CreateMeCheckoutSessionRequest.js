import { d8926 as c0, d8924 as c2, d8925 as c3 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d362 as c1 } from '../descriptors/data/19.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10480 as c4, d10481 as c5, d10482 as c6, d10483 as c7, d10484 as c8, d10485 as c9 } from '../descriptors/data/490.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d362 as d362 } from '../descriptors/data/19.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d362;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateMeCheckoutSessionRequest"]:c1(),["SharedCodec405"]:c2(),["SharedCodec406"]:c3(),["SharedCodec526"]:c4(),["SharedCodec527"]:c5(),["SharedCodec528"]:c6(),["SharedCodec529"]:c7(),["SharedCodec530"]:c8(),["SharedCodec531"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateMeCheckoutSessionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
