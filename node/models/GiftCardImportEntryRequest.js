import { d9420 as c0 } from '../descriptors/data/432.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9377 as c1, d9361 as c20, d9362 as c21, d9363 as c22, d9364 as c23, d9365 as c24, d9366 as c25, d9367 as c26, d9368 as c27 } from '../descriptors/data/430.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9424 as c2, d9426 as c3, d9427 as c4, d9436 as c6, d9437 as c7 } from '../descriptors/data/433.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c5 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9349 as c8, d9350 as c9, d9351 as c10, d9352 as c11, d9353 as c12, d9354 as c13, d9355 as c14, d9356 as c15, d9357 as c16, d9358 as c17, d9359 as c18, d9360 as c19 } from '../descriptors/data/429.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9420 as d9420 } from '../descriptors/data/432.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9420;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardImportEntryRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["ImportEntryRejection"]:c2(),["ImportGiftCardFunding"]:c3(),["ImportGiftCardRequest"]:c4(),["MoneyValue"]:c5(),["SharedCodec1479"]:c6(),["SharedCodec1480"]:c7(),["SharedCodec429"]:c8(),["SharedCodec430"]:c9(),["SharedCodec432"]:c10(),["SharedCodec433"]:c11(),["SharedCodec434"]:c12(),["SharedCodec435"]:c13(),["SharedCodec436"]:c14(),["SharedCodec437"]:c15(),["SharedCodec438"]:c16(),["SharedCodec439"]:c17(),["SharedCodec440"]:c18(),["SharedCodec441"]:c19(),["SharedCodec442"]:c20(),["SharedCodec443"]:c21(),["SharedCodec444"]:c22(),["SharedCodec445"]:c23(),["SharedCodec446"]:c24(),["SharedCodec447"]:c25(),["SharedCodec448"]:c26(),["SharedCodec449"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
