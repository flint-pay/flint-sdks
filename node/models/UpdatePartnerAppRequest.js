import { d8552 as c0 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10973 as c1 } from '../descriptors/data/518.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10997 as c2, d10998 as c3, d10999 as c4, d11000 as c5, d11001 as c6, d11002 as c7, d11003 as c8, d11004 as c9, d11005 as c10, d11006 as c11, d11007 as c12, d11008 as c13 } from '../descriptors/data/520.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8394 as c14 } from '../descriptors/data/357.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8394 as d8394 } from '../descriptors/data/357.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8394;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3441"]:c2(),["SharedCodec3442"]:c3(),["SharedCodec3443"]:c4(),["SharedCodec3444"]:c5(),["SharedCodec3445"]:c6(),["SharedCodec3446"]:c7(),["SharedCodec3447"]:c8(),["SharedCodec3448"]:c9(),["SharedCodec3449"]:c10(),["SharedCodec3450"]:c11(),["SharedCodec3451"]:c12(),["SharedCodec3452"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
