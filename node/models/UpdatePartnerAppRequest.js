import { d8560 as c0 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10979 as c1 } from '../descriptors/data/519.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11003 as c2, d11004 as c3, d11005 as c4, d11006 as c5, d11007 as c6, d11008 as c7, d11009 as c8, d11010 as c9, d11011 as c10, d11012 as c11, d11013 as c12, d11014 as c13 } from '../descriptors/data/521.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8396 as c14 } from '../descriptors/data/357.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8396 as d8396 } from '../descriptors/data/357.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8396;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3437"]:c2(),["SharedCodec3438"]:c3(),["SharedCodec3439"]:c4(),["SharedCodec3440"]:c5(),["SharedCodec3441"]:c6(),["SharedCodec3442"]:c7(),["SharedCodec3443"]:c8(),["SharedCodec3444"]:c9(),["SharedCodec3445"]:c10(),["SharedCodec3446"]:c11(),["SharedCodec3447"]:c12(),["SharedCodec3448"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
