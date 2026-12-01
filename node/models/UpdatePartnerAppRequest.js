import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10440 as c1 } from '../descriptors/data/490.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10464 as c2, d10465 as c3, d10466 as c4, d10467 as c5, d10468 as c6, d10469 as c7, d10470 as c8, d10471 as c9, d10472 as c10, d10473 as c11, d10474 as c12, d10475 as c13 } from '../descriptors/data/491.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8028 as c14 } from '../descriptors/data/341.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8028 as d8028 } from '../descriptors/data/341.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8028;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3268"]:c2(),["SharedCodec3269"]:c3(),["SharedCodec3270"]:c4(),["SharedCodec3271"]:c5(),["SharedCodec3272"]:c6(),["SharedCodec3273"]:c7(),["SharedCodec3274"]:c8(),["SharedCodec3275"]:c9(),["SharedCodec3276"]:c10(),["SharedCodec3277"]:c11(),["SharedCodec3278"]:c12(),["SharedCodec3279"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
