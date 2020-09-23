<template>
  <div class="columns is-mobile">
    <img
      id="draggable-container"
      ref="draggableContainer"
      :src="src"
      :style="{ top: y + 'px', left: x + 'px', height: height + 'px', width: width + 'px' }"
      @mousedown="dragMouseDown"
    />
  </div>
</template>

<script>
export default {
  name: "DraggableImage",

  props: {
    src: { type: String, required: true },
    x: {
      type: Number,
      required: false,
      default() {
        return 1
      },
    },

    y: {
      type: Number,
      required: false,
      default() {
        return 1
      },
    },
    height: { type: Number, required: true },
    width: { type: Number, required: true },
    boundaryX: { type: Number, required: true },
    boundaryY: { type: Number, required: true },
  },

  data: function () {
    return {
      positions: {
        clientX: undefined,
        clientY: undefined,
        movementX: 0,
        movementY: 0,
        top: 0,
        left: 0,
      },
      originalHeight: this.height,
      originalWidth: this.width,
    }
  },

  methods: {
    dragMouseDown: function (event) {
      event.preventDefault()

      // get the mouse cursor position at startup:
      this.positions.clientX = event.clientX
      this.positions.clientY = event.clientY
      document.onmousemove = this.elementDrag
      document.onmouseup = this.closeDragElement
    },

    elementDrag: function (event) {
      event.preventDefault()

      this.positions.movementX = this.positions.clientX - event.clientX
      this.positions.movementY = this.positions.clientY - event.clientY
      this.positions.clientX = event.clientX
      this.positions.clientY = event.clientY
      this.top = this.$refs.draggableContainer.offsetTop - this.positions.movementY
      this.left = this.$refs.draggableContainer.offsetLeft - this.positions.movementX

      // set the element's new position:
      this.$refs.draggableContainer.style.top = this.top + "px"
      this.$refs.draggableContainer.style.left = this.left + "px"
      this.emitImageMoved()
    },

    emitImageMoved() {
      const topOverflow = this.top < 0 ? 0 - this.top : 0
      const leftOverflow = this.left < 0 ? 0 - this.left : 0

      const right = this.left + this.width
      const rightOverflow = right > this.boundaryX ? this.boundaryX - this.left : this.width

      const bottom = this.top + this.height
      const bottomOverflow = bottom > this.boundaryY ? this.boundaryY - this.top : this.height

      this.$refs.draggableContainer.style.clip = `rect(${topOverflow}px, ${rightOverflow}px, ${bottomOverflow}px, ${leftOverflow}px)`

      this.$emit("imageMoved", {
        left: this.left,
        top: this.top,
        clip: { left: leftOverflow, top: topOverflow, right: rightOverflow, bottom: bottomOverflow },
      })
    },

    closeDragElement() {
      document.onmouseup = null
      document.onmousemove = null
    },
  },
}
</script>

<style>
#draggable-container {
  position: absolute;
  z-index: 9;
  cursor: pointer;
}
</style>
