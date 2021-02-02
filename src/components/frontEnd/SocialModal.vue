<template>
  <div>
    <a v-b-modal.modal-social-share href="#" class="btn text-primary p-2"><i class="ti-share" /> Share</a>

    <b-modal
      id="modal-social-share"
      hide-backdrop
      hide-footer="true"
      title="Share on Social Media"
      content-class="shadow"
      button-size="sm"
    >
      <ShareNetwork
        v-for="network in networks"
        :key="network.network"
        :network="network.network"
        :style="{ color: network.color }"
        :url="sharing.url"
        :title="sharing.title"
      >
        <div class="my-3 pl-4 social">
          <i :class="network.icon" />
          <span>{{ network.name }}</span>
        </div>
      </ShareNetwork>
    </b-modal>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      sharing: {
        url: process.env.rootUrl + this.$route.fullPath,
        title: `The Art House Gallery - ${this.title}`,
      },
      networks: [
        { network: "facebook", name: "Facebook", icon: "fab fah fa-lg fa-facebook-f", color: "#1877f2" },
        { network: "twitter", name: "Twitter", icon: "fab fah fa-lg fa-twitter", color: "#1da1f2" },
        { network: "linkedin", name: "LinkedIn", icon: "fab fah fa-lg fa-linkedin", color: "#007bb5" },
        { network: "email", name: "Email", icon: "far fah fa-lg fa-envelope", color: "#333333" },
        { network: "buffer", name: "Buffer", icon: "fab fah fa-lg fa-buffer", color: "#323b43" },
        { network: "pinterest", name: "Pinterest", icon: "fab fah fa-lg fa-pinterest", color: "#bd081c" },
        { network: "pocket", name: "Pocket", icon: "fab fah fa-lg fa-get-pocket", color: "#ef4056" },
        { network: "sms", name: "SMS", icon: "far fah fa-lg fa-comment-dots", color: "#333333" },
        { network: "skype", name: "Skype", icon: "fab fah fa-lg fa-skype", color: "#00aff0" },
        { network: "telegram", name: "Telegram", icon: "fab fah fa-lg fa-telegram-plane", color: "#0088cc" },
        { network: "whatsapp", name: "Whatsapp", icon: "fab fah fa-lg fa-whatsapp", color: "#25d366" },
        { network: "yammer", name: "Yammer", icon: "fab fah fa-lg fa-yammer", color: "#0072c6" },
      ],
    }
  },
}
</script>

<style lang="scss" scoped>
.social {
  text-decoration: none;
  display: inline-block;
}
</style>
