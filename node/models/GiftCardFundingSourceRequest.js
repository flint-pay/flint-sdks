import { d897 as c0 } from '../descriptors/data/49.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9333 as c1, d9334 as c2, d9335 as c3, d9336 as c4, d9337 as c5, d9338 as c6, d9339 as c7, d9340 as c8, d9341 as c9 } from '../descriptors/data/428.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9342 as c10, d9343 as c11, d9344 as c12, d9345 as c13, d9346 as c14, d9347 as c15, d9348 as c16, d9349 as c17 } from '../descriptors/data/429.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d897 as d897 } from '../descriptors/data/49.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d897;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardFundingSourceRequest"]:c0(),["SharedCodec432"]:c1(),["SharedCodec433"]:c2(),["SharedCodec434"]:c3(),["SharedCodec435"]:c4(),["SharedCodec436"]:c5(),["SharedCodec437"]:c6(),["SharedCodec438"]:c7(),["SharedCodec439"]:c8(),["SharedCodec440"]:c9(),["SharedCodec441"]:c10(),["SharedCodec442"]:c11(),["SharedCodec443"]:c12(),["SharedCodec444"]:c13(),["SharedCodec445"]:c14(),["SharedCodec446"]:c15(),["SharedCodec447"]:c16(),["SharedCodec448"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardFundingSourceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
