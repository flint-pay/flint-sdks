import { d300 as c0 } from '../descriptors/data/15.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9420 as c1 } from '../descriptors/data/432.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9377 as c2, d9361 as c21, d9362 as c22, d9363 as c23, d9364 as c24, d9365 as c25, d9366 as c26, d9367 as c27, d9368 as c28 } from '../descriptors/data/430.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9424 as c3, d9426 as c4, d9427 as c5, d9436 as c7, d9437 as c8 } from '../descriptors/data/433.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c6 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9349 as c9, d9350 as c10, d9351 as c11, d9352 as c12, d9353 as c13, d9354 as c14, d9355 as c15, d9356 as c16, d9357 as c17, d9358 as c18, d9359 as c19, d9360 as c20 } from '../descriptors/data/429.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d300 as d300 } from '../descriptors/data/15.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d300;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardImportEntriesRequest"]:c0(),["GiftCardImportEntryRequest"]:c1(),["GiftCardNotificationRecipient"]:c2(),["ImportEntryRejection"]:c3(),["ImportGiftCardFunding"]:c4(),["ImportGiftCardRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec1479"]:c7(),["SharedCodec1480"]:c8(),["SharedCodec429"]:c9(),["SharedCodec430"]:c10(),["SharedCodec432"]:c11(),["SharedCodec433"]:c12(),["SharedCodec434"]:c13(),["SharedCodec435"]:c14(),["SharedCodec436"]:c15(),["SharedCodec437"]:c16(),["SharedCodec438"]:c17(),["SharedCodec439"]:c18(),["SharedCodec440"]:c19(),["SharedCodec441"]:c20(),["SharedCodec442"]:c21(),["SharedCodec443"]:c22(),["SharedCodec444"]:c23(),["SharedCodec445"]:c24(),["SharedCodec446"]:c25(),["SharedCodec447"]:c26(),["SharedCodec448"]:c27(),["SharedCodec449"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
