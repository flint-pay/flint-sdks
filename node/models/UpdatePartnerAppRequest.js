import { d8530 as c0 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10938 as c1 } from '../descriptors/data/517.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10962 as c2, d10963 as c3, d10964 as c4, d10965 as c5, d10966 as c6, d10967 as c7, d10968 as c8, d10969 as c9, d10970 as c10, d10971 as c11, d10972 as c12, d10973 as c13 } from '../descriptors/data/518.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8364 as c14 } from '../descriptors/data/355.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8364 as d8364 } from '../descriptors/data/355.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8364;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3404"]:c2(),["SharedCodec3405"]:c3(),["SharedCodec3406"]:c4(),["SharedCodec3407"]:c5(),["SharedCodec3408"]:c6(),["SharedCodec3409"]:c7(),["SharedCodec3410"]:c8(),["SharedCodec3411"]:c9(),["SharedCodec3412"]:c10(),["SharedCodec3413"]:c11(),["SharedCodec3414"]:c12(),["SharedCodec3415"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
