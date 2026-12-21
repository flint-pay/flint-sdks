import { d257 as c0 } from '../descriptors/data/11.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10912 as c1, d10914 as c2, d10915 as c3 } from '../descriptors/data/513.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10916 as c4, d10917 as c5, d10918 as c6, d10919 as c11, d10920 as c13, d10921 as c14, d10922 as c15 } from '../descriptors/data/514.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11056 as c7, d11057 as c8, d11058 as c9, d11059 as c10, d11063 as c12 } from '../descriptors/data/523.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d257 as d257 } from '../descriptors/data/11.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d257;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConfirmPaymentIntentRequest"]:c0(),["PaymentSourceCredential"]:c1(),["ReaderPaymentSourceTip"]:c2(),["SharedCodec2528"]:c3(),["SharedCodec2529"]:c4(),["SharedCodec2530"]:c5(),["SharedCodec2531"]:c6(),["SharedCodec375"]:c7(),["SharedCodec376"]:c8(),["SharedCodec377"]:c9(),["SharedCodec378"]:c10(),["SharedCodec379"]:c11(),["SharedCodec380"]:c12(),["SharedCodec381"]:c13(),["SharedCodec382"]:c14(),["SharedCodec383"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConfirmPaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
