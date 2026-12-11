import { d9748 as c0, d9752 as c2, d9754 as c3 } from '../descriptors/data/448.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9705 as c1, d9693 as c24, d9694 as c25, d9695 as c26, d9696 as c27 } from '../descriptors/data/446.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9755 as c4, d9766 as c6, d9767 as c7 } from '../descriptors/data/449.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c5 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9677 as c8, d9678 as c9, d9679 as c10, d9680 as c11, d9681 as c12, d9682 as c13, d9683 as c14, d9684 as c15, d9685 as c16, d9686 as c17, d9687 as c18, d9688 as c19, d9689 as c20, d9690 as c21, d9691 as c22, d9692 as c23 } from '../descriptors/data/445.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9748 as d9748 } from '../descriptors/data/448.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9748;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardImportEntryRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["ImportEntryRejection"]:c2(),["ImportGiftCardFunding"]:c3(),["ImportGiftCardRequest"]:c4(),["MoneyValue"]:c5(),["SharedCodec1508"]:c6(),["SharedCodec1509"]:c7(),["SharedCodec452"]:c8(),["SharedCodec453"]:c9(),["SharedCodec455"]:c10(),["SharedCodec456"]:c11(),["SharedCodec457"]:c12(),["SharedCodec458"]:c13(),["SharedCodec459"]:c14(),["SharedCodec460"]:c15(),["SharedCodec461"]:c16(),["SharedCodec462"]:c17(),["SharedCodec463"]:c18(),["SharedCodec464"]:c19(),["SharedCodec465"]:c20(),["SharedCodec466"]:c21(),["SharedCodec467"]:c22(),["SharedCodec468"]:c23(),["SharedCodec469"]:c24(),["SharedCodec470"]:c25(),["SharedCodec471"]:c26(),["SharedCodec472"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
