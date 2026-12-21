import { d8552 as c0 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10972 as c1 } from '../descriptors/data/518.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10996 as c2, d10997 as c3, d10998 as c4, d10999 as c5, d11000 as c6, d11001 as c7, d11002 as c8, d11003 as c9, d11004 as c10, d11005 as c11, d11006 as c12, d11007 as c13 } from '../descriptors/data/520.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8394 as c14 } from '../descriptors/data/357.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8394 as d8394 } from '../descriptors/data/357.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8394;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3439"]:c2(),["SharedCodec3440"]:c3(),["SharedCodec3441"]:c4(),["SharedCodec3442"]:c5(),["SharedCodec3443"]:c6(),["SharedCodec3444"]:c7(),["SharedCodec3445"]:c8(),["SharedCodec3446"]:c9(),["SharedCodec3447"]:c10(),["SharedCodec3448"]:c11(),["SharedCodec3449"]:c12(),["SharedCodec3450"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
