import { d8485 as c0 } from '../descriptors/data/380.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8547 as c1 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d424 as c2 } from '../descriptors/data/25.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8321 as c3, d8322 as c4, d8310 as c5 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c6 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11302 as c7, d11303 as c8, d11316 as c9, d11317 as c10, d11318 as c11, d11319 as c12, d11320 as c20, d11321 as c21 } from '../descriptors/data/543.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10121 as c13, d10122 as c14 } from '../descriptors/data/472.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11244 as c15, d11245 as c16 } from '../descriptors/data/539.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8981 as c17, d8982 as c18, d8983 as c19 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11322 as c22, d11323 as c23, d11324 as c24, d11325 as c25, d11326 as c26, d11327 as c27, d11328 as c28, d11329 as c29, d11330 as c30, d11331 as c31, d11335 as c32 } from '../descriptors/data/544.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d424 as d424 } from '../descriptors/data/25.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d424;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptIn"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["CreateShopRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec2957"]:c7(),["SharedCodec2958"]:c8(),["SharedCodec600"]:c9(),["SharedCodec601"]:c10(),["SharedCodec602"]:c11(),["SharedCodec603"]:c12(),["SharedCodec604"]:c13(),["SharedCodec605"]:c14(),["SharedCodec606"]:c15(),["SharedCodec607"]:c16(),["SharedCodec608"]:c17(),["SharedCodec609"]:c18(),["SharedCodec610"]:c19(),["SharedCodec611"]:c20(),["SharedCodec612"]:c21(),["SharedCodec613"]:c22(),["SharedCodec614"]:c23(),["SharedCodec615"]:c24(),["SharedCodec616"]:c25(),["SharedCodec617"]:c26(),["SharedCodec618"]:c27(),["SharedCodec619"]:c28(),["SharedCodec620"]:c29(),["SharedCodec621"]:c30(),["SharedCodec622"]:c31(),["ShopListingRequest"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
