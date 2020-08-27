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

            <b-form-group label="Email Address">
              <input id="displayName" v-model="editedUser.email" class="form-control" name="displayName" />
            </b-form-group>

            <b-form-group label="Email Verified?">
              <span v-show="user && user.emailVerified"> Email has been verified. </span>
              <span v-show="user && !user.emailVerified" @click="verifyEmail"> No -- verify your email </span>
            </b-form-group>

            <b-form-group label="Following Artists">
              <ul v-for="artist in editedUser.followingArtists" :key="artist">
                {{
                  artist
                }}
              </ul>
            </b-form-group>

            <b-form-group label="Favorite Artworks">
              <ul v-for="artwork in editedUser.favoriteArtworks" :key="artwork">
                {{
                  artwork
                }}
              </ul>
            </b-form-group>

            <button type="button" class="btn btn-success" @click.prevent="updatePreferences">
              Update Preferences
            </button>
            <b-button class="btn btn-error" @click.prevent="deleteAccount">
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
      editedUser: { followingArtists: [], favoriteArtworks: [] },
    }
  },
  computed: {
    ...mapState({
      user: (state) => {
        return state.auth.user
      },
    }),
  },
  watch: {
    user() {
      this.editedUser = { ...this.user }
    },
  },
  created() {
    this.editedUser = { ...this.user }
  },
  methods: {
    async updatePreferences() {
      this.$snotify.success("Preferences saved!", { duration: 3000 })
    },
    async verifyEmail() {
      this.$store.dispatch("auth/verifyEmail").then(() => {
        this.$snotify.success("Please check your email for a link to verify your account.", {
          duration: 3000,
        })
      })
    },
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
