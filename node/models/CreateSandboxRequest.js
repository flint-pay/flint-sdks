import { d447 as c0 } from '../descriptors/data/27.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8617 as c1, d8618 as c4, d8619 as c5 } from '../descriptors/data/381.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8587 as c2 } from '../descriptors/data/379.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11692 as c3, d11693 as c6, d11694 as c7 } from '../descriptors/data/562.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d447 as d447 } from '../descriptors/data/27.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d447;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSandboxRequest"]:c0(),["SharedCodec387"]:c1(),["SharedCodec5"]:c2(),["SharedCodec647"]:c3(),["SharedCodec648"]:c4(),["SharedCodec649"]:c5(),["SharedCodec650"]:c6(),["SharedCodec651"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSandboxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
