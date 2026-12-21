import { d8554 as c0 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10973 as c1 } from '../descriptors/data/518.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10997 as c2, d10998 as c3, d10999 as c4, d11000 as c5, d11001 as c6, d11002 as c7, d11003 as c8, d11004 as c9, d11005 as c10, d11006 as c11, d11007 as c12, d11008 as c13 } from '../descriptors/data/520.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8396 as c14 } from '../descriptors/data/357.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8396 as d8396 } from '../descriptors/data/357.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8396;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3437"]:c2(),["SharedCodec3438"]:c3(),["SharedCodec3439"]:c4(),["SharedCodec3440"]:c5(),["SharedCodec3441"]:c6(),["SharedCodec3442"]:c7(),["SharedCodec3443"]:c8(),["SharedCodec3444"]:c9(),["SharedCodec3445"]:c10(),["SharedCodec3446"]:c11(),["SharedCodec3447"]:c12(),["SharedCodec3448"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
