import { d301 as c0 } from '../descriptors/data/15.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c1 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9330 as c2 } from '../descriptors/data/428.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9349 as c3, d9350 as c4, d9345 as c5, d9351 as c6, d9352 as c7, d9353 as c8, d9354 as c9, d9355 as c10, d9356 as c11, d9357 as c12, d9358 as c13, d9359 as c14, d9360 as c15, d9346 as c24, d9347 as c25, d9348 as c26 } from '../descriptors/data/429.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9361 as c16, d9362 as c17, d9363 as c18, d9364 as c19, d9365 as c20, d9366 as c21, d9367 as c22, d9368 as c23 } from '../descriptors/data/430.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d301 as d301 } from '../descriptors/data/15.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d301;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardLoadRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec211"]:c2(),["SharedCodec429"]:c3(),["SharedCodec430"]:c4(),["SharedCodec431"]:c5(),["SharedCodec432"]:c6(),["SharedCodec433"]:c7(),["SharedCodec434"]:c8(),["SharedCodec435"]:c9(),["SharedCodec436"]:c10(),["SharedCodec437"]:c11(),["SharedCodec438"]:c12(),["SharedCodec439"]:c13(),["SharedCodec440"]:c14(),["SharedCodec441"]:c15(),["SharedCodec442"]:c16(),["SharedCodec443"]:c17(),["SharedCodec444"]:c18(),["SharedCodec445"]:c19(),["SharedCodec446"]:c20(),["SharedCodec447"]:c21(),["SharedCodec448"]:c22(),["SharedCodec449"]:c23(),["SharedCodec450"]:c24(),["SharedCodec451"]:c25(),["SharedCodec452"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardLoadRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
