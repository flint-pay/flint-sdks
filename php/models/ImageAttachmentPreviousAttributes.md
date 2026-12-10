[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImageAttachmentPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `alt` | Optional | string or null | Alternative text describing the image for accessibility. `alt`: [declared alternatives](../models/ImagePreviousAttributes.md#imagepreviousattributesalt). |
| `file_id` | Optional | string or null | Identifier of the file attached as this image. `file_id`: [declared alternatives](../models/ImageAttachmentPreviousAttributes.md#imageattachmentpreviousattributesfile_id). |
| `height` | Optional | integer or null | Image height in pixels, when known. `height`: [declared alternatives](../models/ImagePreviousAttributes.md#imagepreviousattributesheight). |
| `source_reference` | Optional | string or null | Caller-owned reference identifying this attachment within its gallery. `source_reference`: [declared alternatives](../models/ImageAttachmentPreviousAttributes.md#imageattachmentpreviousattributessource_reference). |
| `url` | Optional | string or null | URL of the image. `url`: [declared alternatives](../models/ImagePreviousAttributes.md#imagepreviousattributesurl). |
| `width` | Optional | integer or null | Image width in pixels, when known. `width`: [declared alternatives](../models/ImagePreviousAttributes.md#imagepreviousattributeswidth). |

### ImageAttachmentPreviousAttributes.alt

Declared alternatives: [ImagePreviousAttributes.alt](../models/ImagePreviousAttributes.md#imagepreviousattributesalt).

### ImageAttachmentPreviousAttributes.file_id

### ImageAttachmentPreviousAttributes.file_id variant 1

anyOf variant 1: Identifier of the file attached as this image..

- Value shape: string. Identifier of the file attached as this image. 

### ImageAttachmentPreviousAttributes.file_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the file attached as this image. 

### ImageAttachmentPreviousAttributes.height

Declared alternatives: [ImagePreviousAttributes.height](../models/ImagePreviousAttributes.md#imagepreviousattributesheight).

### ImageAttachmentPreviousAttributes.source_reference

### ImageAttachmentPreviousAttributes.source_reference variant 1

anyOf variant 1: Caller-owned reference identifying this attachment within its gallery..

- Value shape: string. Caller-owned reference identifying this attachment within its gallery. Caller-owned reference identifying this attachment within its gallery. minLength: `1`. maxLength: `255`. 

### ImageAttachmentPreviousAttributes.source_reference variant 2

anyOf variant 2.

- Value shape: null. Caller-owned reference identifying this attachment within its gallery. 

### ImageAttachmentPreviousAttributes.url

Declared alternatives: [ImagePreviousAttributes.url](../models/ImagePreviousAttributes.md#imagepreviousattributesurl).

### ImageAttachmentPreviousAttributes.width

Declared alternatives: [ImagePreviousAttributes.width](../models/ImagePreviousAttributes.md#imagepreviousattributeswidth).

