<template>
  <div ref="top">
    <BreadCrumbs :items="[{ text: 'User Profile', url: '' }]" />
    <section class="login-area ptb-60">
      <div class="container">
        <div class="col-lg-12 col-md-12 artist-name mb-3">
          <h3>
            Account
          </h3>
        </div>

        <b-tabs content-class="mt-4" class="tab-minimal tab-minimal-success" justified>
          <b-tab active>
            <template slot="title">My Account</template>

            <div class="row">
              <div class="col-md-6">
                <h4 class="pb-2">Account Details</h4>

                <div class="my-1 py-2">Name: {{ editedUser.name }}</div>
                <div class="row">
                  <span class="text-muted pl-3">Email Address: {{ email }}</span>
                  <a v-b-modal.modal-prevent-closing Class="text-primary pl-2">Edit</a>
                </div>
                <ChangeEmailModal :email="editedUser.email" @updateEmail="updateEmail" />
                <div class="my-1 py-2">
                  Password Reset:
                  <b-link class="text-primary" @click="forgotPassword">
                    Click Here to reset your password
                  </b-link>
                </div>
              </div>
              <div class="col-md-6">
                <h5 class="pb-2">Shipping Address</h5>

                <div v-if="editedUser.address">
                  <div>
                    <h6 class="my-2 text-muted">{{ editedUser.address.name }}</h6>
                    <p>{{ editedUser.address.address1 }}</p>
                    <p v-show="editedUser.address.address2">{{ editedUser.address.address2 }}</p>
                    <p>
                      {{ editedUser.address.city }} {{ editedUser.address.stateProvinceRegion }}
                      {{ editedUser.address.postalCode }}
                    </p>
                    <p>{{ editedUser.address.selectedCountry }}</p>
                  </div>
                </div>
                <div v-else>
                  <p>Any saved addresses from previous orders will appear here.</p>
                </div>
                <h5 class="pt-4">Phone Number</h5>
                <p>{{ editedUser.phone }}</p>
              </div>
            </div>

            <b-form>
              <b-form-group v-show="user && user.emailVerified" class="text-muted" label="Email has been verified" />
              <b-form-group v-show="user && !user.emailVerified">
                Email Verified?
                <b-link class="text-primary" @click="verifyEmail">No -- verify your email</b-link>
              </b-form-group>
              <verify-email-modal :show-modal="showVerifyEmailModal" @cancelVerify="cancelVerify" />
            </b-form>
            <hr />
            <div class="mt-5">
              <div class="d-flex flex-row-reverse">
                <!-- <b-button class="btn btn-danger mx-1" @click.prevent="deleteAccount">
                    <span>Delete Account</span>
                  </b-button> -->
                <button type="button" class="btn btn-primary mx-1" @click.prevent="updatePreferences">
                  Update Preferences
                </button>
              </div>
            </div>
          </b-tab>
          <b-tab>
            <template slot="title">My Saved Items</template>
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
              <h4 class="text-primary py-2">Saved Artworks</h4>
              <div class="row">
                <div
                  v-for="artwork in editedUser.savedArtworks"
                  :key="artwork.id"
                  class="col-lg-3 col-md-3 d-flex align-items-stretch"
                >
                  <ArtworkCard :artwork="artwork" />
                </div>
              </div>
            </div>
            <div v-show="!editedUser.savedArtworks">
              <p>All artworks that you favorite will appear here.</p>
            </div>

            <hr />
            <div>
              <h4 class="text-primary py-2">Saved Events</h4>
              <div class="row">
                <div
                  v-for="event in editedUser.savedEvents"
                  :key="event.id"
                  class="col-lg-4 col-md-4 d-flex align-items-stretch"
                >
                  <EventCard :event="event" />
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
          <!-- <b-tab>
            <template slot="title">Notifications</template>
          </b-tab> -->
        </b-tabs>
      </div>
    </section>
  </div>
</template>
<script>
import { mapGetters, mapState } from "vuex"

import BreadCrumbs from "@/components/UI/BreadCrumbs"
import ChangeEmailModal from "@/components/user/ChangeEmailModal.vue"
import VerifyEmailModal from "@/components/frontEnd/VerifyEmailModal"
import OrdersTable from "@/components/frontEnd/orders/OrdersTable.vue"
import OrderDetail from "@/components/frontEnd/orders/OrderDetail.vue"
import ArtworkCard from "@/components/user/ArtworkCard.vue"
import EventCard from "@/components/user/EventCard.vue"

export default {
  name: "Profile",
  components: { ChangeEmailModal, OrdersTable, OrderDetail, ArtworkCard, EventCard, BreadCrumbs, VerifyEmailModal },
  data() {
    return {
      editedUser: { savedArtists: [], savedArtworks: [], orders: [] },
      selectedOrder: {},
      showVerifyEmailModal: false,
    }
  },
  computed: {
    ...mapState({
      user: (state) => {
        return { ...state.user.user, emailVerified: state.auth.user && state.auth.user.emailVerified }
      },
    }),
    currentTime() {
      return new Date()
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
      this.$store.dispatch("auth/verifyEmail")
      this.showVerifyEmailModal = true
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
    forgotPassword() {
      if (this.user.email) {
        this.$store
          .dispatch("auth/sendPasswordReset", this.user)
          .then((result) => {
            document.cookie = "__session=; path=/;"
            this.$snotify.success("Email sent!  Please check your email for a link to reset your password.", {
              duration: 3000,
            })
          })
          .catch((err) => {
            this.$snotify.error("Something went wrong there. Try again.", { duration: 3000 })
          })
      } else {
        this.$snotify.error("Please enter a valid email")
      }
    },
    cancelVerify() {
      this.showVerifyEmailModal = false
    },
  },

  head() {
    return {
      title: "Profile - The Art House Gallery",
    }
  },
}
</script>
