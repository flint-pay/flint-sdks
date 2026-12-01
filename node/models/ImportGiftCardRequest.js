import { d9377 as c0, d9361 as c18, d9362 as c19, d9363 as c20, d9364 as c21, d9365 as c22, d9366 as c23, d9367 as c24, d9368 as c25 } from '../descriptors/data/430.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9426 as c1, d9427 as c2, d9436 as c4, d9437 as c5 } from '../descriptors/data/433.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c3 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9349 as c6, d9350 as c7, d9351 as c8, d9352 as c9, d9353 as c10, d9354 as c11, d9355 as c12, d9356 as c13, d9357 as c14, d9358 as c15, d9359 as c16, d9360 as c17 } from '../descriptors/data/429.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9427 as d9427 } from '../descriptors/data/433.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9427;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardNotificationRecipient"]:c0(),["ImportGiftCardFunding"]:c1(),["ImportGiftCardRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1479"]:c4(),["SharedCodec1480"]:c5(),["SharedCodec429"]:c6(),["SharedCodec430"]:c7(),["SharedCodec432"]:c8(),["SharedCodec433"]:c9(),["SharedCodec434"]:c10(),["SharedCodec435"]:c11(),["SharedCodec436"]:c12(),["SharedCodec437"]:c13(),["SharedCodec438"]:c14(),["SharedCodec439"]:c15(),["SharedCodec440"]:c16(),["SharedCodec441"]:c17(),["SharedCodec442"]:c18(),["SharedCodec443"]:c19(),["SharedCodec444"]:c20(),["SharedCodec445"]:c21(),["SharedCodec446"]:c22(),["SharedCodec447"]:c23(),["SharedCodec448"]:c24(),["SharedCodec449"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
