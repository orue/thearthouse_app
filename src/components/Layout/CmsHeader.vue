<template>
  <div>
    <h3>Header</h3>
  </div>
</template>

<script>
export default {
  name: 'CmsHeader',
  methods: {
    toggleSidebar: () => {
      document.querySelector('body').classList.toggle('sidebar-icon-only')
    },
    toggleMobileSidebar: () => {
      document.querySelector('#sidebar').classList.toggle('active')
    },
    togglesettingsPannel: () => {
      document.querySelector('#right-sidebar').classList.toggle('open')
    }
  }
}
</script>

<style scoped></style>
