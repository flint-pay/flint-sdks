import { d8321 as c0, d8322 as c1, d8323 as c2, d8310 as c4, d8312 as c13, d8313 as c14, d8311 as c15 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8984 as c3, d8981 as c30, d8982 as c31, d8983 as c32 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c5 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8548 as c6 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9157 as c7 } from '../descriptors/data/416.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9118 as c8 } from '../descriptors/data/414.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11351 as c9, d11352 as c10, d11353 as c11, d11354 as c12, d11350 as c38 } from '../descriptors/data/545.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8335 as c16 } from '../descriptors/data/370.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8675 as c17 } from '../descriptors/data/390.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11358 as c18, d11359 as c19, d11360 as c20, d11361 as c21 } from '../descriptors/data/546.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9011 as c22, d9012 as c24, d9013 as c27, d9014 as c28, d9015 as c29 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9003 as c23, d9004 as c25, d9005 as c26 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11366 as c33, d11367 as c34, d11368 as c35, d11369 as c36, d11371 as c37, d11374 as c39, d11376 as c41 } from '../descriptors/data/547.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8238 as c40 } from '../descriptors/data/363.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8067 as c42 } from '../descriptors/data/345.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8067 as d8067 } from '../descriptors/data/345.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8067;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImageInputFile"]:c0(),["ImageInputSourceURL"]:c1(),["ImageRequest"]:c2(),["InventoryRoutingSourceRequest"]:c3(),["MetadataRequest"]:c4(),["MoneyValue"]:c5(),["OrderLineItemTaxRequest"]:c6(),["SharedCodec184"]:c7(),["SharedCodec185"]:c8(),["SharedCodec3086"]:c9(),["SharedCodec3087"]:c10(),["SharedCodec3088"]:c11(),["SharedCodec3089"]:c12(),["SharedCodec3192"]:c13(),["SharedCodec3193"]:c14(),["SharedCodec3194"]:c15(),["SharedCodec3196"]:c16(),["SharedCodec3198"]:c17(),["SharedCodec3335"]:c18(),["SharedCodec3336"]:c19(),["SharedCodec3337"]:c20(),["SharedCodec3338"]:c21(),["SharedCodec501"]:c22(),["SharedCodec502"]:c23(),["SharedCodec503"]:c24(),["SharedCodec504"]:c25(),["SharedCodec505"]:c26(),["SharedCodec517"]:c27(),["SharedCodec518"]:c28(),["SharedCodec519"]:c29(),["SharedCodec608"]:c30(),["SharedCodec609"]:c31(),["SharedCodec610"]:c32(),["SharedCodec625"]:c33(),["SharedCodec626"]:c34(),["SharedCodec627"]:c35(),["SharedCodec628"]:c36(),["SubscriptionEndAfterCyclesRequest"]:c37(),["SubscriptionIntervalOptionRequest"]:c38(),["SubscriptionPlanChangeOptionRequest"]:c39(),["TextModifierRequest"]:c40(),["UpdateSubscriptionPlanLineItemRequest"]:c41(),["UpdateSubscriptionPlanRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
