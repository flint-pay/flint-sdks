import { d397 as c0 } from '../descriptors/data/22.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c1 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11029 as c3, d11030 as c4 } from '../descriptors/data/521.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10913 as c5 } from '../descriptors/data/513.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8922 as c6 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8930 as c7 } from '../descriptors/data/401.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8678 as c8 } from '../descriptors/data/385.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11075 as c9, d11076 as c10, d11077 as c11, d11078 as c12, d11079 as c13, d11080 as c14, d11081 as c15, d11082 as c16, d11083 as c17, d11084 as c18, d11085 as c19, d11086 as c20, d11087 as c21, d11088 as c22, d11089 as c23, d11090 as c24 } from '../descriptors/data/524.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d397 as d397 } from '../descriptors/data/22.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d397;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePaymentIntentRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["OrderPaymentSourceCardSelection"]:c3(),["OrderPaymentSourceSelection"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeMoney"]:c6(),["PlatformFeeRequest"]:c7(),["SharedCodec47"]:c8(),["SharedCodec584"]:c9(),["SharedCodec585"]:c10(),["SharedCodec586"]:c11(),["SharedCodec587"]:c12(),["SharedCodec588"]:c13(),["SharedCodec589"]:c14(),["SharedCodec590"]:c15(),["SharedCodec591"]:c16(),["SharedCodec592"]:c17(),["SharedCodec593"]:c18(),["SharedCodec594"]:c19(),["SharedCodec595"]:c20(),["SharedCodec596"]:c21(),["SharedCodec597"]:c22(),["SharedCodec598"]:c23(),["SharedCodec599"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
