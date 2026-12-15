import { d10660 as c0, d10661 as c2, d10663 as c4, d10664 as c6, d10665 as c7, d10666 as c11, d10656 as c14 } from '../descriptors/data/501.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c1, d8662 as c8, d8663 as c9, d8661 as c10 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10655 as c3 } from '../descriptors/data/500.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c5 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10671 as c12, d10672 as c13 } from '../descriptors/data/502.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8358 as c15 } from '../descriptors/data/355.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8358 as d8358 } from '../descriptors/data/355.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8358;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InlineModifierGroupRequest"]:c0(),["MetadataRequest"]:c1(),["ModifierOverrideRequest"]:c2(),["ModifierRequest"]:c3(),["ModifierSetGroupRequest"]:c4(),["MoneyValue"]:c5(),["SharedCodec2077"]:c6(),["SharedCodec2078"]:c7(),["SharedCodec3324"]:c8(),["SharedCodec3325"]:c9(),["SharedCodec3326"]:c10(),["SharedCodec3390"]:c11(),["SharedCodec519"]:c12(),["SharedCodec520"]:c13(),["TextModifierConfigRequest"]:c14(),["UpdateModifierSetRequest"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateModifierSetRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
