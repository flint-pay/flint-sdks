import { d8537 as c0 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10954 as c1 } from '../descriptors/data/516.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10978 as c2, d10979 as c3, d10980 as c4, d10981 as c5, d10982 as c6, d10983 as c7, d10984 as c8, d10985 as c9, d10986 as c10, d10987 as c11, d10988 as c12, d10989 as c13 } from '../descriptors/data/517.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8377 as c14 } from '../descriptors/data/356.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8377 as d8377 } from '../descriptors/data/356.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8377;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3435"]:c2(),["SharedCodec3436"]:c3(),["SharedCodec3437"]:c4(),["SharedCodec3438"]:c5(),["SharedCodec3439"]:c6(),["SharedCodec3440"]:c7(),["SharedCodec3441"]:c8(),["SharedCodec3442"]:c9(),["SharedCodec3443"]:c10(),["SharedCodec3444"]:c11(),["SharedCodec3445"]:c12(),["SharedCodec3446"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
