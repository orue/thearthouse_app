<template>
  <div>
    <a v-b-modal.modal-social-share href="#" class="btn text-primary"><i class="ti-share" /> Share</a>

    <b-modal
      id="modal-social-share"
      hide-backdrop
      hide-footer="true"
      title="Share on Social Media"
      content-class="shadow"
      button-size="sm"
      centered="true"
    >
      <ShareNetwork
        v-for="network in networks"
        :key="network.network"
        :network="network.network"
        :style="{ color: network.color }"
        :url="sharing.url"
        :title="sharing.title"
      >
        <div class="h4 my-3 ml-2 pl-4 social">
          <i :class="network.icon" />
          <span>{{ network.name }}</span>
        </div>
      </ShareNetwork>
    </b-modal>
  </div>
</template>

<script>
export default {
  data() {
    return {
      sharing: {
        url: "https://thearthouse.us/",
        title: "The Art House Gallery",
      },
      networks: [
        { network: "email", name: "Email", icon: "far fah fa-lg fa-envelope", color: "#333333" },
        { network: "facebook", name: "Facebook", icon: "fab fah fa-lg fa-facebook-f", color: "#1877f2" },
        { network: "twitter", name: "Twitter", icon: "fab fah fa-lg fa-twitter", color: "#1da1f2" },
        { network: "linkedin", name: "LinkedIn", icon: "fab fah fa-lg fa-linkedin", color: "#007bb5" },
        { network: "pinterest", name: "Pinterest", icon: "fab fah fa-lg fa-pinterest", color: "#bd081c" },
        { network: "sms", name: "SMS", icon: "far fah fa-lg fa-comment-dots", color: "#333333" },
        { network: "telegram", name: "Telegram", icon: "fab fah fa-lg fa-telegram-plane", color: "#0088cc" },
        { network: "whatsapp", name: "Whatsapp", icon: "fab fah fa-lg fa-whatsapp", color: "#25d366" },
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
