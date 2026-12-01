import { d432 as c0 } from '../descriptors/data/26.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8321 as c1, d8322 as c2, d8323 as c3, d8310 as c5 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8984 as c4, d8981 as c25, d8982 as c26, d8983 as c27 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c6 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8548 as c7 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9157 as c8 } from '../descriptors/data/416.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9118 as c9 } from '../descriptors/data/414.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11351 as c10, d11352 as c11, d11353 as c12, d11354 as c13, d11355 as c14, d11356 as c15, d11350 as c33 } from '../descriptors/data/545.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11357 as c16 } from '../descriptors/data/546.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9011 as c17, d9012 as c19, d9013 as c22, d9014 as c23, d9015 as c24 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9003 as c18, d9004 as c20, d9005 as c21 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11366 as c28, d11367 as c29, d11368 as c30, d11369 as c31, d11371 as c32, d11374 as c34, d11375 as c35 } from '../descriptors/data/547.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8238 as c36 } from '../descriptors/data/363.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d432 as d432 } from '../descriptors/data/26.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d432;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSubscriptionPlanRequest"]:c0(),["ImageInputFile"]:c1(),["ImageInputSourceURL"]:c2(),["ImageRequest"]:c3(),["InventoryRoutingSourceRequest"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["OrderLineItemTaxRequest"]:c7(),["SharedCodec184"]:c8(),["SharedCodec185"]:c9(),["SharedCodec3086"]:c10(),["SharedCodec3087"]:c11(),["SharedCodec3088"]:c12(),["SharedCodec3089"]:c13(),["SharedCodec3091"]:c14(),["SharedCodec3092"]:c15(),["SharedCodec3093"]:c16(),["SharedCodec501"]:c17(),["SharedCodec502"]:c18(),["SharedCodec503"]:c19(),["SharedCodec504"]:c20(),["SharedCodec505"]:c21(),["SharedCodec517"]:c22(),["SharedCodec518"]:c23(),["SharedCodec519"]:c24(),["SharedCodec608"]:c25(),["SharedCodec609"]:c26(),["SharedCodec610"]:c27(),["SharedCodec625"]:c28(),["SharedCodec626"]:c29(),["SharedCodec627"]:c30(),["SharedCodec628"]:c31(),["SubscriptionEndAfterCyclesRequest"]:c32(),["SubscriptionIntervalOptionRequest"]:c33(),["SubscriptionPlanChangeOptionRequest"]:c34(),["SubscriptionPlanLineItemRequest"]:c35(),["TextModifierRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
