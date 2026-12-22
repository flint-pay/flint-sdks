import { d2054 as c0 } from '../descriptors/data/103.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10375 as c1, d10376 as c2, d10377 as c3, d10378 as c4, d10379 as c5 } from '../descriptors/data/485.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d2054 as d2054 } from '../descriptors/data/103.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2054;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SaveMeGiftCardRequest"]:c0(),["SharedCodec3094"]:c1(),["SharedCodec3095"]:c2(),["SharedCodec3096"]:c3(),["SharedCodec3097"]:c4(),["SharedCodec3098"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSaveMeGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
