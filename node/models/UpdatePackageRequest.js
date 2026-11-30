import { d8302 as c0 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8409 as c1 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10402 as c2, d10403 as c3, d10404 as c4, d10405 as c5 } from '../descriptors/data/488.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8018 as c6 } from '../descriptors/data/341.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8018 as d8018 } from '../descriptors/data/341.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8018;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3194"]:c0(),["SharedCodec3197"]:c1(),["SharedCodec3264"]:c2(),["SharedCodec3265"]:c3(),["SharedCodec3266"]:c4(),["SharedCodec3267"]:c5(),["UpdatePackageRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePackageRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
