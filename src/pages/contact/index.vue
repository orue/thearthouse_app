<template>
  <div>
    <BreadCrumbs :items="[{ text: 'Contact Us', url: '' }]" />
    <section class="contact-area ptb-60">
      <ContactForm
        title="Contact Us"
        description="Thank you for your interest in The Art House Gallery. We are happy to answer any questions you may have about
                upcoming exhibitions, individual instruction through long-distance studio or professional support, or to
                purchase art work."
      />
    </section>
  </div>
</template>
<script>
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import { required, email } from "vuelidate/lib/validators"
import ContactForm from "@/components/frontEnd/ContactForm.vue"

export default {
  name: "Contact",
  components: { ContactForm, BreadCrumbs },
}
</script>
