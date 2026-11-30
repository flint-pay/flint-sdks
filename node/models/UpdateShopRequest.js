import { d10620 as c0 } from '../descriptors/data/503.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8538 as c1 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8312 as c2, d8313 as c3, d8302 as c7 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c4 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11289 as c5, d11290 as c6 } from '../descriptors/data/542.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8409 as c8 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10635 as c9 } from '../descriptors/data/504.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11293 as c10, d11294 as c11, d11295 as c12, d11307 as c13, d11308 as c14, d11309 as c22, d11310 as c23 } from '../descriptors/data/543.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10111 as c15, d10112 as c16 } from '../descriptors/data/472.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11233 as c17, d11234 as c18 } from '../descriptors/data/539.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8972 as c19, d8973 as c20, d8974 as c21 } from '../descriptors/data/406.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11311 as c24, d11312 as c25, d11313 as c26, d11314 as c27, d11315 as c28, d11316 as c29, d11317 as c30, d11318 as c31, d11319 as c32, d11320 as c33, d11323 as c34 } from '../descriptors/data/544.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8052 as c35 } from '../descriptors/data/344.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8052 as d8052 } from '../descriptors/data/344.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8052;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["MoneyValue"]:c4(),["SharedCodec2955"]:c5(),["SharedCodec2956"]:c6(),["SharedCodec3194"]:c7(),["SharedCodec3197"]:c8(),["SharedCodec3282"]:c9(),["SharedCodec3332"]:c10(),["SharedCodec3333"]:c11(),["SharedCodec3334"]:c12(),["SharedCodec602"]:c13(),["SharedCodec603"]:c14(),["SharedCodec604"]:c15(),["SharedCodec605"]:c16(),["SharedCodec606"]:c17(),["SharedCodec607"]:c18(),["SharedCodec608"]:c19(),["SharedCodec609"]:c20(),["SharedCodec610"]:c21(),["SharedCodec611"]:c22(),["SharedCodec612"]:c23(),["SharedCodec613"]:c24(),["SharedCodec614"]:c25(),["SharedCodec615"]:c26(),["SharedCodec616"]:c27(),["SharedCodec617"]:c28(),["SharedCodec618"]:c29(),["SharedCodec619"]:c30(),["SharedCodec620"]:c31(),["SharedCodec621"]:c32(),["SharedCodec622"]:c33(),["ShopListingPatchRequest"]:c34(),["UpdateShopRequest"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
