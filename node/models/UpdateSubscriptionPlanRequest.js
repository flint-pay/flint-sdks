import { d8312 as c0, d8313 as c1, d8314 as c2, d8301 as c4, d8303 as c13, d8304 as c14, d8302 as c15 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8975 as c3, d8972 as c30, d8973 as c31, d8974 as c32 } from '../descriptors/data/406.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c5 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8539 as c6 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9148 as c7 } from '../descriptors/data/416.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9109 as c8 } from '../descriptors/data/414.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11340 as c9, d11341 as c10, d11342 as c11, d11343 as c12, d11339 as c38 } from '../descriptors/data/545.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8326 as c16 } from '../descriptors/data/370.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8666 as c17 } from '../descriptors/data/390.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11347 as c18, d11348 as c19, d11349 as c20, d11350 as c21 } from '../descriptors/data/546.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9002 as c22, d9003 as c24, d9004 as c27, d9005 as c28, d9006 as c29 } from '../descriptors/data/408.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8994 as c23, d8995 as c25, d8996 as c26 } from '../descriptors/data/407.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11355 as c33, d11356 as c34, d11357 as c35, d11358 as c36, d11360 as c37, d11363 as c39, d11365 as c41 } from '../descriptors/data/547.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8229 as c40 } from '../descriptors/data/363.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8058 as c42 } from '../descriptors/data/345.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8058 as d8058 } from '../descriptors/data/345.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8058;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImageInputFile"]:c0(),["ImageInputSourceURL"]:c1(),["ImageRequest"]:c2(),["InventoryRoutingSourceRequest"]:c3(),["MetadataRequest"]:c4(),["MoneyValue"]:c5(),["OrderLineItemTaxRequest"]:c6(),["SharedCodec184"]:c7(),["SharedCodec185"]:c8(),["SharedCodec3086"]:c9(),["SharedCodec3087"]:c10(),["SharedCodec3088"]:c11(),["SharedCodec3089"]:c12(),["SharedCodec3192"]:c13(),["SharedCodec3193"]:c14(),["SharedCodec3194"]:c15(),["SharedCodec3196"]:c16(),["SharedCodec3198"]:c17(),["SharedCodec3335"]:c18(),["SharedCodec3336"]:c19(),["SharedCodec3337"]:c20(),["SharedCodec3338"]:c21(),["SharedCodec501"]:c22(),["SharedCodec502"]:c23(),["SharedCodec503"]:c24(),["SharedCodec504"]:c25(),["SharedCodec505"]:c26(),["SharedCodec517"]:c27(),["SharedCodec518"]:c28(),["SharedCodec519"]:c29(),["SharedCodec608"]:c30(),["SharedCodec609"]:c31(),["SharedCodec610"]:c32(),["SharedCodec625"]:c33(),["SharedCodec626"]:c34(),["SharedCodec627"]:c35(),["SharedCodec628"]:c36(),["SubscriptionEndAfterCyclesRequest"]:c37(),["SubscriptionIntervalOptionRequest"]:c38(),["SubscriptionPlanChangeOptionRequest"]:c39(),["TextModifierRequest"]:c40(),["UpdateSubscriptionPlanLineItemRequest"]:c41(),["UpdateSubscriptionPlanRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
