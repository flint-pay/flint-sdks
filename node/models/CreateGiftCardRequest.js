import { d307 as c0 } from '../descriptors/data/16.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9377 as c1, d9361 as c17, d9362 as c18, d9363 as c19, d9364 as c20, d9365 as c21, d9366 as c22, d9367 as c23, d9368 as c24 } from '../descriptors/data/430.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c2 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9330 as c3 } from '../descriptors/data/428.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9349 as c4, d9350 as c5, d9345 as c6, d9351 as c7, d9352 as c8, d9353 as c9, d9354 as c10, d9355 as c11, d9356 as c12, d9357 as c13, d9358 as c14, d9359 as c15, d9360 as c16, d9346 as c25, d9347 as c26, d9348 as c27 } from '../descriptors/data/429.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9414 as c28, d9415 as c29 } from '../descriptors/data/432.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d307 as d307 } from '../descriptors/data/16.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d307;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["MoneyValue"]:c2(),["SharedCodec211"]:c3(),["SharedCodec429"]:c4(),["SharedCodec430"]:c5(),["SharedCodec431"]:c6(),["SharedCodec432"]:c7(),["SharedCodec433"]:c8(),["SharedCodec434"]:c9(),["SharedCodec435"]:c10(),["SharedCodec436"]:c11(),["SharedCodec437"]:c12(),["SharedCodec438"]:c13(),["SharedCodec439"]:c14(),["SharedCodec440"]:c15(),["SharedCodec441"]:c16(),["SharedCodec442"]:c17(),["SharedCodec443"]:c18(),["SharedCodec444"]:c19(),["SharedCodec445"]:c20(),["SharedCodec446"]:c21(),["SharedCodec447"]:c22(),["SharedCodec448"]:c23(),["SharedCodec449"]:c24(),["SharedCodec450"]:c25(),["SharedCodec451"]:c26(),["SharedCodec452"]:c27(),["SharedCodec456"]:c28(),["SharedCodec457"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
