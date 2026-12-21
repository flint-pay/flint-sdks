import { d257 as c0 } from '../descriptors/data/11.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10911 as c1, d10913 as c2, d10914 as c3 } from '../descriptors/data/513.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10915 as c4, d10916 as c5, d10917 as c6, d10918 as c11, d10919 as c13, d10920 as c14, d10921 as c15 } from '../descriptors/data/514.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11055 as c7, d11056 as c8, d11057 as c9, d11058 as c10, d11063 as c12 } from '../descriptors/data/523.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d257 as d257 } from '../descriptors/data/11.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d257;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConfirmPaymentIntentRequest"]:c0(),["PaymentSourceCredential"]:c1(),["ReaderPaymentSourceTip"]:c2(),["SharedCodec2526"]:c3(),["SharedCodec2527"]:c4(),["SharedCodec2528"]:c5(),["SharedCodec2529"]:c6(),["SharedCodec375"]:c7(),["SharedCodec376"]:c8(),["SharedCodec377"]:c9(),["SharedCodec378"]:c10(),["SharedCodec379"]:c11(),["SharedCodec380"]:c12(),["SharedCodec381"]:c13(),["SharedCodec382"]:c14(),["SharedCodec383"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConfirmPaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
