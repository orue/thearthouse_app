<template>
  <div ref="top">
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Home
            </nuxt-link>
          </li>
          <li>User Profile</li>
        </ul>
      </div>
    </div>
    <section class="login-area ptb-60">
      <div class="container">
        <div class="signup-content">
          <div class="section-title">
            <h2><span class="dot" /> Welcome back!</h2>
          </div>

          <b-form class="login-form">
            <b-form-group label="Display Name">
              <input id="displayName" v-model="editedUser.name" class="form-control" name="displayName" />
            </b-form-group>

            <b-button class="btn btn-error rounded-0 text-white" @click.prevent="deleteAccount">
              <span>Delete Account</span>
            </b-button>
          </b-form>
          <client-only>
            <vue-snotify />
          </client-only>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex"

export default {
  name: "Profile",
  data() {
    return {
      editedUser: {},
    }
  },
  computed: {
    ...mapState({
      user: (state) => {
        return state.auth.user
      },
    }),
  },
  created() {
    this.editedUser = { ...this.user }
  },
  methods: {
    async deleteAccount() {
      try {
        const value = await this.$bvModal.msgBoxConfirm(
          "Are you sure you want to delete your account?  This action cannot be undone.",
          {
            title: "Delete Confirmation",
            size: "md",
            buttonSize: "sm",
            okVariant: "danger",
            okTitle: "YES",
            cancelTitle: "NO",
            headerBgVariant: "danger",
            headerTextVariant: "light",
            noCloseOnBackdrop: true,
            hideBackdrop: true,
            contentClass: "shadow",
          }
        )

        if (value) {
          this.$store.dispatch("auth/deleteUser").then(() => {
            this.$router.push("/")
          })
        }
      } catch (error) {
        console.error(error)
        this.$snotify.error("Something went wrong there. Try again.", { duration: 3000 })
      }
    },
  },
}
</script>
