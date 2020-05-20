import Vue from "vue"
import Vue2Editor from "vue2-editor"
import { Quill } from "vue2-editor"
import { ImageDrop } from "quill-image-drop-module"
import ImageResize from "quill-image-resize-module"

Quill.register("modules/imageDrop", ImageDrop)
// Quill.register("modules/imageResize", ImageResize).default

Vue.use(Vue2Editor)
