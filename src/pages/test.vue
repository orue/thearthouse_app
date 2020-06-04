<template>
  <div>
    <client-only>
      <ckeditor v-model="editorData" type="classic" />
    </client-only>
  </div>
</template>

<script>
export default {
  data() {
    return {
      editorData: "<p>Content of the editor.</p>",
    }
  },
}
</script>
