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
        <div class="col-lg-12 col-md-12 artist-name mb-3">
          <h3>
            My Account:
            <span class="text-primary">{{ fullName }} </span>
          </h3>
        </div>

        <b-tabs content-class="mt-4" class="tab-minimal tab-minimal-success" justified>
          <b-tab>
            <template slot="title">Account</template>
            <h4 class="pb-3">Account Information</h4>
            <div class="row">
              <div class="col-md-6">
                <h6>Contact Information</h6>
                <p>{{ fullName }}</p>
                <p>
                  {{ email }}
                  <a v-b-modal.modal-prevent-closing Class="text-primary py-1">Change Email</a>
                  <a v-b-modal.modal-prevent-closing Class="text-primary py-1">Reset Password</a>
                </p>
              </div>
              <div class="col-md-6">
                <h6>Shipping Address</h6>
                <ul v-show="editedUser.addresses">
                  <li v-for="(address, idx) in editedUser.addresses" :key="idx">
                    <div class="col-md-8 pb-3">
                      <p class="text-muted">{{ address.firstName }} {{ address.lastName }}</p>
                      <p class="text-muted">{{ address.address1 }}</p>
                      <p v-show="address.address2" class="text-muted">{{ address.address2 }}</p>
                      <p class="text-muted">{{ address.city }} {{ address.stateProvinceRegion }} {{ address.postalCode }}</p>
                      <p class="text-muted">{{ address.selectedCountry }}</p>
                    </div>
                  </li>
                </ul>
                <ul v-show="!editedUser.addresses">
                  <li>Any saved addresses from previous orders will appear here.</li>
                </ul>
              </div>
            </div>
            <hr />
            <b-form>
              <b-form-group label="First Name">
                <input id="firstName" v-model="editedUser.firstName" class="form-control" name="firstName" />
              </b-form-group>
              <b-form-group label="Last Name">
                <input id="lastName" v-model="editedUser.lastName" class="form-control" name="lastName" />
              </b-form-group>

              <span>
                {{ `Email address: ${email}` }}
                <b-button v-b-modal.modal-prevent-closing>Change Email</b-button>
              </span>
              <ChangeEmailModal :email="editedUser.email" @updateEmail="updateEmail" />

              <b-form-group v-show="user && user.emailVerified" label="Email has been verified" />
              <b-form-group v-show="user && !user.emailVerified" label="No -- verify your email" @click="verifyEmail" />

              <button type="button" class="btn btn-success" @click.prevent="updatePreferences">
                Update Preferences
              </button>
              <b-button class="btn btn-error" @click.prevent="deleteAccount">
                <span>Delete Account</span>
              </b-button>
            </b-form>
          </b-tab>
          <b-tab active>
            <template slot="title">Follows</template>
            <div>
              <h4 class="text-primary pb-2">Following Artists</h4>
              <div class="row">
                <div
                  v-for="artist in editedUser.savedArtists"
                  :key="artist.id"
                  class="col-lg-3 col-md-3 d-flex align-items-stretch"
                >
                  <div class="single-blog-post">
                    <div class="blog-image">
                      <nuxt-link :to="artist.url">
                        <img :src="artist.coverImageUrl" :alt="artist.name" />
                      </nuxt-link>
                    </div>
                    <div class="blog-post-content">
                      <h3 class="post-title">
                        <nuxt-link :to="artist.url">
                          {{ artist.name }}
                        </nuxt-link>
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div v-show="!editedUser.savedArtists">
              <p>All Artists that you favorite will appear here</p>
            </div>
            <hr />

            <div>
              <h4 class="text-primary py-2">Following Artworks</h4>
              <div class="row">
                <div
                  v-for="artwork in editedUser.savedArtworks"
                  :key="artwork.id"
                  class="col-lg-3 col-md-3 d-flex align-items-stretch"
                >
                  <div class="single-blog-post">
                    <div class="blog-image">
                      <nuxt-link :to="artwork.url">
                        <img :src="artwork.coverImageUrl" :alt="artwork.title" />
                      </nuxt-link>
                    </div>
                    <div class="blog-post-content">
                      <h5>
                        <nuxt-link :to="artwork.url">
                          {{ artwork.title }}
                        </nuxt-link>
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div v-show="!editedUser.savedArtworks">
              <p>All artworks that you favorite will appear here.</p>
            </div>
          </b-tab>

          <b-tab>
            <template slot="title">My Orders</template>
            <div v-show="orders">
              <OrdersTable :orders="orders" @SelectedRow="SelectOrder" />
              <OrderDetail v-show="selectedOrder.id" :order="selectedOrder" />
            </div>
            <ul v-show="!orders">
              <li>All of your completed orders will appear here.</li>
            </ul>
          </b-tab>
          <b-tab>
            <template slot="title">Notifications</template>
          </b-tab>
        </b-tabs>
      </div>
    </section>
  </div>
</template>
<script>
import { mapGetters, mapState } from "vuex"
import ChangeEmailModal from "@/components/user/ChangeEmailModal.vue"
import OrdersTable from "@/components/frontEnd/orders/OrdersTable.vue"
import OrderDetail from "@/components/frontEnd/orders/OrderDetail.vue"

export default {
  name: "Profile",
  components: { ChangeEmailModal, OrdersTable, OrderDetail },
  data() {
    return {
      editedUser: { savedArtists: [], savedArtworks: [], orders: [] },
      selectedOrder: {},
    }
  },
  computed: {
    ...mapState({
      user: (state) => {
        return { ...state.user.user, emailVerified: state.auth.user && state.auth.user.emailVerified }
      },
    }),
    // TODO: Create a Full Name
    fullName() {
      return this.user.firstName + " " + this.user.lastName
    },
    orders() {
      return this.user.orders || []
    },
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
      try {
        await this.$store.dispatch("user/updateUser", this.editedUser)
        this.$snotify.success("Preferences saved!", { duration: 3000 })
      } catch (error) {
        console.error(error)
        this.$snotify.error(error, { duration: 3000 })
      }
    },
    SelectOrder(order) {
      this.selectedOrder = order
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
<style lang="scss" scoped></style>
