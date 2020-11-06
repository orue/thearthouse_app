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
        <div class="row">
          <div class="col-12">
            <div class="row">
              <div class="col-lg-4">
                <div class="py-4">
                  <div>
                    <h4 class="mt-3 mt-lg-0">My Account</h4>
                  </div>
                  </div>
                  <b-form>
                    <b-input-group size="sm" prepend="First Name">
                      <b-form-input id="firstName" v-model="editedUser.firstName" class="form-control" name="firstName" />
                    </b-input-group>
                    <b-input-group size="sm" prepend="Last Name" class="mt-3">
                      <input id="lastName" v-model="editedUser.lastName" class="form-control" name="lastName" />
                    </b-input-group>
                  </b-form>
                </div>
              </div>
              <div class="col-lg-8">
                <div class="d-lg-flex justify-content-between">
                  <div>
                    <h4 class="mt-3 mt-lg-0">My Account</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
</div>
    </section>
  </div>
</template>
<script>
import { mapGetters, mapState } from "vuex"
import ChangeEmailModal from "@/components/user/ChangeEmailModal.vue"

export default {
  name: "Profile",
  components: { ChangeEmailModal },
  data() {
    return {
      editedUser: { savedArtists: [], savedArtworks: [] },
    }
  },
  computed: {
    ...mapState({
      user: (state) => {
        return { ...state.user.user, emailVerified: state.auth.user && state.auth.user.emailVerified }
      },
    }),
    email() {
      if (this.user && this.user.email) {
        return this.user.email
      } else return ""
    },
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
      await this.$store.dispatch("user/updateUser", this.editedUser)
      this.$snotify.success("Preferences saved!", { duration: 3000 })
    },
    async verifyEmail() {
      this.$store.dispatch("auth/verifyEmail").then(() => {
        this.$snotify.success("Please check your email for a link to verify your account.", {
          duration: 3000,
        })
      })
    },
    async updateEmail(newEmail) {
      this.editedUser.email = newEmail
      await this.$store.dispatch("auth/updateEmail", newEmail)
      await this.verifyEmail()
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
  head() {
    return {
      title: "Profile - The Art House Gallery",
    }
  },
}
</script>
