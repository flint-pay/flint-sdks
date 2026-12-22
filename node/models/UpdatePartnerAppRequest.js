import { d8537 as c0 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10955 as c1 } from '../descriptors/data/517.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10979 as c2, d10980 as c3, d10981 as c4, d10982 as c5, d10983 as c6, d10984 as c7, d10985 as c8, d10986 as c9, d10987 as c10, d10988 as c11, d10989 as c12, d10990 as c13 } from '../descriptors/data/518.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8377 as c14 } from '../descriptors/data/356.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8377 as d8377 } from '../descriptors/data/356.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8377;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3436"]:c2(),["SharedCodec3437"]:c3(),["SharedCodec3438"]:c4(),["SharedCodec3439"]:c5(),["SharedCodec3440"]:c6(),["SharedCodec3441"]:c7(),["SharedCodec3442"]:c8(),["SharedCodec3443"]:c9(),["SharedCodec3444"]:c10(),["SharedCodec3445"]:c11(),["SharedCodec3446"]:c12(),["SharedCodec3447"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
