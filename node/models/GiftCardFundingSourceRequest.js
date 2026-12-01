import { d898 as c0 } from '../descriptors/data/49.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9352 as c1, d9353 as c2, d9354 as c3, d9355 as c4, d9356 as c5, d9357 as c6, d9358 as c7, d9359 as c8, d9360 as c9 } from '../descriptors/data/429.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9361 as c10, d9362 as c11, d9363 as c12, d9364 as c13, d9365 as c14, d9366 as c15, d9367 as c16, d9368 as c17 } from '../descriptors/data/430.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d898 as d898 } from '../descriptors/data/49.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d898;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardFundingSourceRequest"]:c0(),["SharedCodec433"]:c1(),["SharedCodec434"]:c2(),["SharedCodec435"]:c3(),["SharedCodec436"]:c4(),["SharedCodec437"]:c5(),["SharedCodec438"]:c6(),["SharedCodec439"]:c7(),["SharedCodec440"]:c8(),["SharedCodec441"]:c9(),["SharedCodec442"]:c10(),["SharedCodec443"]:c11(),["SharedCodec444"]:c12(),["SharedCodec445"]:c13(),["SharedCodec446"]:c14(),["SharedCodec447"]:c15(),["SharedCodec448"]:c16(),["SharedCodec449"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardFundingSourceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
