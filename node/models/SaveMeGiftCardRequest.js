import { d2054 as c0 } from '../descriptors/data/103.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10374 as c1, d10375 as c2, d10376 as c3, d10377 as c4, d10378 as c5 } from '../descriptors/data/484.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d2054 as d2054 } from '../descriptors/data/103.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2054;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SaveMeGiftCardRequest"]:c0(),["SharedCodec3093"]:c1(),["SharedCodec3094"]:c2(),["SharedCodec3095"]:c3(),["SharedCodec3096"]:c4(),["SharedCodec3097"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSaveMeGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
