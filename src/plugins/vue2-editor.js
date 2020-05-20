import Vue from "vue"
import Vue2Editor from "vue2-editor"
import { Quill } from "vue2-editor"
import { ImageDrop } from "quill-image-drop-module"

Quill.register("modules/imageDrop", ImageDrop)

Vue.use(Vue2Editor)
