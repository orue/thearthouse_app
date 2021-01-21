<template>
  <div class="col-md-6 item pt-1">
    <b-button block class="btn btn-warning rounded-0 text-white" @click="showModal">
      <span>Contact Artist</span>
    </b-button>
    <b-modal id="contact-artist" size="lg" hide-backdrop content-class="shadow" title="Contact Artist" hide-footer>
      <div>
        <ContactForm title="Contact this Artist" description="" :artist-id="'7'" />
      </div>
    </b-modal>
  </div>
</template>

<script>
import ContactForm from "@/components/frontEnd/ContactForm.vue"

export default {
  name: "AddObjects",
  components: { ContactForm },
  data() {
    return {}
  },
  methods: {
    showModal() {
      this.$bvModal.show("contact-artist")
    },
    closeModal() {
      this.$emit("closeModal")
    },
  },
}
</script>
