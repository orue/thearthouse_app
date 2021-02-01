<template>
  <div class="d-flex align-items-center">
    <a v-b-modal.modal-social-share href="#" class="btn text-primary"><i class="ti-share" /> Share</a>

    <b-modal
      id="modal-social-share"
      hide-backdrop
      ok-only
      title="Social Media Share"
      content-class="shadow"
      button-size="sm"
    >
      <ShareNetwork
        v-for="network in networks"
        :key="network.network"
        :network="network.network"
        :style="{ backgroundColor: network.color }"
        :url="sharing.url"
        :title="sharing.title"
        :description="sharing.description"
        :quote="sharing.quote"
        :hashtags="sharing.hashtags"
        :twitter-user="sharing.twitterUser"
      >
        <i :class="network.icon" />
        <span>{{ network.name }}</span>
      </ShareNetwork>
    </b-modal>
  </div>
</template>

<script>
export default {
  data() {
    return {
      sharing: {
        url: "https://news.vuejs.org/issues/180",
        title: "Say hi to Vite! A brand new, extremely fast development setup for Vue.",
        description:
          'This week, I’d like to introduce you to "Vite", which means "Fast". It’s a brand new development setup created by Evan You.',
        quote: "The hot reload is so fast it's near instant. - Evan You",
        hashtags: "vuejs,vite,javascript",
        twitterUser: "youyuxi",
      },
      networks: [
        { network: "email", name: "Email", icon: "far fah fa-lg fa-envelope", color: "#333333" },

        { network: "facebook", name: "Facebook", icon: "fab fah fa-lg fa-facebook-f", color: "#1877f2" },

        { network: "linkedin", name: "LinkedIn", icon: "fab fah fa-lg fa-linkedin", color: "#007bb5" },

        { network: "pinterest", name: "Pinterest", icon: "fab fah fa-lg fa-pinterest", color: "#bd081c" },

        { network: "sms", name: "SMS", icon: "far fah fa-lg fa-comment-dots", color: "#333333" },

        { network: "telegram", name: "Telegram", icon: "fab fah fa-lg fa-telegram-plane", color: "#0088cc" },

        { network: "twitter", name: "Twitter", icon: "fab fah fa-lg fa-twitter", color: "#1da1f2" },

        { network: "whatsapp", name: "Whatsapp", icon: "fab fah fa-lg fa-whatsapp", color: "#25d366" },
      ],
    }
  },
}
</script>

<style lang="scss" scoped></style>
