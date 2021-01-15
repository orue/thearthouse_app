<template>
  <section class="form">
    <div class="row">
      <div class="col-12 grid-margin">
        <div class="card">
          <div class="card-body">
            <div class="d-lg-flex justify-content-start">
              <div class="cms-artits-title">
                <h3 class="mt-3 mt-lg-0">SEO Settings</h3>
              </div>
            </div>
            <hr />
            <b-form @submit.prevent="onSave">
              <b-tabs class="mt-3" :lazy="true">
                <b-tab active>
                  <template slot="title"><i class="ti-eye" />Home Page</template>
                  <TextControl v-model="editedSeoData.homePage" />
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />Artists</template>

                  <b-tabs>
                    <b-tab v-for="artist in artists" :key="artist.slug">
                      <template slot="title"><i class="ti-eye" />{{ artist.name }}</template>
                      <TextControl v-model="editedArtistsData[artist.slug]" />
                    </b-tab>
                  </b-tabs>
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />Exhibitions</template>
                  <TextControl v-model="editedSeoData.exhibitions" />
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />Auctions</template>
                  <TextControl v-model="editedSeoData.auctions" />
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />Press</template>
                  <TextControl v-model="editedSeoData.press" />
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />Submissions</template>
                  <TextControl v-model="editedSeoData.submissions" />
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />About</template>
                  <TextControl v-model="editedSeoData.about" />
                </b-tab>
                <hr />
                <b-btn variant="success" :disabled="saving" class="mr-2" type="submit">
                  Save
                </b-btn>
                <b-btn variant="light" @click="onCancel">
                  Cancel
                </b-btn>
              </b-tabs>
            </b-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import TextControl from "@/components/UI/TextControl"
import { mapGetters } from "vuex"
const artists = require("@/assets/artists.json")

export default {
  name: "CmsSettings",
  layout: "dashboard",
  components: { TextControl },
  data() {
    return {
      editedSeoData: {},
      editedArtistsData: {},
      saving: false,
      artists: artists,
    }
  },
  async middleware({ store, redirect, params }) {
    await store.dispatch("cms/settings/fetchAll")
  },
  computed: {
    ...mapGetters("cms/settings", ["seoData"]),
  },
  mounted() {
    console.log(this.seoData)
    this.editedSeoData = { ...this.seoData }
    this.editedArtistsData = { ...this.seoData.artists }
  },
  methods: {
    async onSave() {
      try {
        this.saving = true
        await this.$store.dispatch("cms/settings/updateAll", {
          seoData: { ...this.editedSeoData, artists: this.editedArtistsData },
        })

        this.$snotify.success("Succesfully updated!", {})
      } catch (error) {
        this.$snotify.error(error.message, { duration: 3000 })
      }

      this.saving = false
    },
    onCancel() {
      this.$router.push("/cms")
    },
  },
}
</script>

<style lang="scss" scoped></style>
