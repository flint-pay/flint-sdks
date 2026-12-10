import { d314 as c0 } from '../descriptors/data/16.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9748 as c1, d9752 as c3, d9754 as c4 } from '../descriptors/data/448.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9705 as c2, d9693 as c25, d9694 as c26, d9695 as c27, d9696 as c28 } from '../descriptors/data/446.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9755 as c5, d9766 as c7, d9767 as c8 } from '../descriptors/data/449.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c6 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9677 as c9, d9678 as c10, d9679 as c11, d9680 as c12, d9681 as c13, d9682 as c14, d9683 as c15, d9684 as c16, d9685 as c17, d9686 as c18, d9687 as c19, d9688 as c20, d9689 as c21, d9690 as c22, d9691 as c23, d9692 as c24 } from '../descriptors/data/445.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d314 as d314 } from '../descriptors/data/16.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d314;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardImportEntriesRequest"]:c0(),["GiftCardImportEntryRequest"]:c1(),["GiftCardNotificationRecipient"]:c2(),["ImportEntryRejection"]:c3(),["ImportGiftCardFunding"]:c4(),["ImportGiftCardRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec1508"]:c7(),["SharedCodec1509"]:c8(),["SharedCodec452"]:c9(),["SharedCodec453"]:c10(),["SharedCodec455"]:c11(),["SharedCodec456"]:c12(),["SharedCodec457"]:c13(),["SharedCodec458"]:c14(),["SharedCodec459"]:c15(),["SharedCodec460"]:c16(),["SharedCodec461"]:c17(),["SharedCodec462"]:c18(),["SharedCodec463"]:c19(),["SharedCodec464"]:c20(),["SharedCodec465"]:c21(),["SharedCodec466"]:c22(),["SharedCodec467"]:c23(),["SharedCodec468"]:c24(),["SharedCodec469"]:c25(),["SharedCodec470"]:c26(),["SharedCodec471"]:c27(),["SharedCodec472"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
