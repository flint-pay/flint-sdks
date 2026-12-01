import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10430 as c1 } from '../descriptors/data/490.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10454 as c2, d10455 as c3, d10456 as c4, d10457 as c5, d10458 as c6, d10459 as c7, d10460 as c8, d10461 as c9, d10462 as c10, d10463 as c11, d10464 as c12, d10465 as c13 } from '../descriptors/data/491.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8019 as c14 } from '../descriptors/data/341.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8019 as d8019 } from '../descriptors/data/341.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8019;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3268"]:c2(),["SharedCodec3269"]:c3(),["SharedCodec3270"]:c4(),["SharedCodec3271"]:c5(),["SharedCodec3272"]:c6(),["SharedCodec3273"]:c7(),["SharedCodec3274"]:c8(),["SharedCodec3275"]:c9(),["SharedCodec3276"]:c10(),["SharedCodec3277"]:c11(),["SharedCodec3278"]:c12(),["SharedCodec3279"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
