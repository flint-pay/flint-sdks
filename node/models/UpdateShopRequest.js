import { d10630 as c0 } from '../descriptors/data/503.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8547 as c1 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8321 as c2, d8322 as c3, d8311 as c7 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c4 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11300 as c5, d11301 as c6 } from '../descriptors/data/542.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8418 as c8 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10645 as c9 } from '../descriptors/data/504.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11304 as c10, d11305 as c11, d11306 as c12, d11318 as c13, d11319 as c14, d11320 as c22, d11321 as c23 } from '../descriptors/data/543.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10121 as c15, d10122 as c16 } from '../descriptors/data/472.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11244 as c17, d11245 as c18 } from '../descriptors/data/539.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8981 as c19, d8982 as c20, d8983 as c21 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11322 as c24, d11323 as c25, d11324 as c26, d11325 as c27, d11326 as c28, d11327 as c29, d11328 as c30, d11329 as c31, d11330 as c32, d11331 as c33, d11334 as c34 } from '../descriptors/data/544.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8061 as c35 } from '../descriptors/data/344.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8061 as d8061 } from '../descriptors/data/344.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8061;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["MoneyValue"]:c4(),["SharedCodec2955"]:c5(),["SharedCodec2956"]:c6(),["SharedCodec3194"]:c7(),["SharedCodec3197"]:c8(),["SharedCodec3282"]:c9(),["SharedCodec3332"]:c10(),["SharedCodec3333"]:c11(),["SharedCodec3334"]:c12(),["SharedCodec602"]:c13(),["SharedCodec603"]:c14(),["SharedCodec604"]:c15(),["SharedCodec605"]:c16(),["SharedCodec606"]:c17(),["SharedCodec607"]:c18(),["SharedCodec608"]:c19(),["SharedCodec609"]:c20(),["SharedCodec610"]:c21(),["SharedCodec611"]:c22(),["SharedCodec612"]:c23(),["SharedCodec613"]:c24(),["SharedCodec614"]:c25(),["SharedCodec615"]:c26(),["SharedCodec616"]:c27(),["SharedCodec617"]:c28(),["SharedCodec618"]:c29(),["SharedCodec619"]:c30(),["SharedCodec620"]:c31(),["SharedCodec621"]:c32(),["SharedCodec622"]:c33(),["ShopListingPatchRequest"]:c34(),["UpdateShopRequest"]:c35()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
