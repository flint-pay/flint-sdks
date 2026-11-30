import { d10166 as c0, d10167 as c2, d10169 as c4, d10170 as c6, d10171 as c7, d10172 as c11 } from '../descriptors/data/475.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c1, d8303 as c8, d8304 as c9, d8302 as c10 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10161 as c3, d10162 as c14 } from '../descriptors/data/474.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c5 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10177 as c12, d10178 as c13 } from '../descriptors/data/476.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8013 as c15 } from '../descriptors/data/341.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8013 as d8013 } from '../descriptors/data/341.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8013;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InlineModifierGroupRequest"]:c0(),["MetadataRequest"]:c1(),["ModifierOverrideRequest"]:c2(),["ModifierRequest"]:c3(),["ModifierSetGroupRequest"]:c4(),["MoneyValue"]:c5(),["SharedCodec1935"]:c6(),["SharedCodec1936"]:c7(),["SharedCodec3192"]:c8(),["SharedCodec3193"]:c9(),["SharedCodec3194"]:c10(),["SharedCodec3255"]:c11(),["SharedCodec486"]:c12(),["SharedCodec487"]:c13(),["TextModifierConfigRequest"]:c14(),["UpdateModifierSetRequest"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateModifierSetRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
