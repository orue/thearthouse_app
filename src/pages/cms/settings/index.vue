<template>
  <section class="form">
    <div class="row">
      <div class="col-12 grid-margin">
        <div class="card">
          <div class="card-body">
            <h2 class="card-title">CMS - Settings</h2>

            <div class="d-lg-flex justify-content-start">
              <div class="mt-3 mt-lg-0">
                <b-img thumbnail rounded="0" src="@/static/weblogo.jpg" class="cms-logo" />
              </div>
              <div class="cms-artits-title">
                <h3 class="mt-3 mt-lg-0">Gallery Settings</h3>
              </div>
            </div>
            <hr />

            <b-form @submit.prevent="onSave">
              <b-tabs content-class="mt-3" :lazy="true">
                <b-tab active>
                  <template slot="title"><i class="ti-eye" />General</template>
                  <div class="from-group row">
                    <div class="col-sm-3">
                      <h6>Gallery Contact</h6>
                    </div>
                    <div class="col-sm-6">
                      <b-form-group>
                        <InputControl v-model="editedContactInfo.name" :title="'Gallery Name'" />
                        <TextControl v-model="editedContactInfo.address" :title="'Gallery Address'" />
                        <InputControl v-model="editedContactInfo.email" :title="'Gallery Email Address'" />
                        <InputControl v-model="editedContactInfo.secondaryEmail" :title="'Secondary Email Address'" />
                      </b-form-group>
                      <hr />
                      <InputControl v-model="editedContactInfo.owner" :title="'Gallery Owner'" />
                      <InputControl v-model="editedContactInfo.phone" :title="'Gallery Phone Number'" />
                    </div>
                  </div>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-pencil-alt" />About Us</template>
                  <CKEditor v-model="aboutContent" :body="aboutContent" :image-folder="resourceImageFolder" />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-pencil-alt" />Submissions</template>
                  Submissions welcome page text:
                  <CKEditor v-model="submissionsText" :body="submissionsText" :image-folder="resourceImageFolder" />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-pencil-alt" />Policies</template>
                  <b-tabs content-class="mt-3" :lazy="true">
                    <b-tab>
                      <template slot="title"> <i class="ti-pencil-alt" />Cookie Policy</template>
                      <CKEditor v-model="cookiePolicy" :body="cookiePolicy" :image-folder="resourceImageFolder" />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-pencil-alt" />Privacy Policy</template>
                      <CKEditor v-model="privacyPolicy" :body="privacyPolicy" :image-folder="resourceImageFolder" />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-pencil-alt" />Terms of Use</template>
                      <CKEditor v-model="termsOfUse" :body="termsOfUse" :image-folder="resourceImageFolder" />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-pencil-alt" />Return Policy</template>
                      <CKEditor v-model="returnPolicy" :body="returnPolicy" :image-folder="resourceImageFolder" />
                    </b-tab>
                  </b-tabs>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-email" />Email Templates</template>
                  <b-tabs content-class="mt-3" :lazy="true">
                    <b-tab>
                      <template slot="title"> <i class="ti-shopping-cart" />Checkout Receipt</template>
                      <div class="row">
                        <CKEditor
                          v-model="checkoutEmailTemplate"
                          :body="checkoutEmailTemplate"
                          :image-folder="resourceImageFolder"
                          class="col-9"
                        />
                        <div class="col-3">
                          <div class="text-primary">
                            Place any of these available options in
                            <span class="text-muted" v-pre>
                              {{ double brackets }}
                            </span>
                            for dynamic content:
                          </div>
                          <ul>
                            <li>order.id</li>
                            <li>order.artwork.title</li>
                            <li>order.artwork.artistName</li>
                            <li>order.artwork.url</li>
                            <li>order.artworkPrice</li>
                            <li>order.shippingMethod</li>
                            <li>order.shippingPrice</li>
                            <li>order.totalPrice</li>
                            <li>order.userId</li>
                            <li>order.statusDescription</li>
                            <li>order.shippingAddress.address1</li>
                            <li>order.shippingAddress.address2</li>
                            <li>order.shippingAddress.city</li>
                            <li>order.shippingAddress.selectedCountry</li>
                            <li>order.shippingAddress.stateProvinceRegion</li>
                            <li>order.shippingAddress.postalCode</li>
                            <li>order.billingAddress.address1</li>
                            <li>order.billingAddress.address2</li>
                            <li>order.billingAddress.city</li>
                            <li>order.billingAddress.selectedCountry</li>
                            <li>order.billingAddress.stateProvinceRegion</li>
                            <li>order.billingAddress.postalCode</li>
                            <li>order.billingAddress.phone</li>
                            <li>order.billingAddress.email</li>
                          </ul>
                        </div>
                      </div>
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-shopping-cart" />Auction Won</template>
                      <CKEditor
                        v-model="auctionWonTemplate"
                        :body="auctionWonTemplate"
                        :image-folder="resourceImageFolder"
                      />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-shopping-cart" />Auction Ended</template>
                      <CKEditor
                        v-model="auctionEndedTemplate"
                        :body="auctionEndedTemplate"
                        :image-folder="resourceImageFolder"
                      />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-gallery" />Submission Receipt</template>
                      <CKEditor
                        v-model="submissionEmailTemplate"
                        :body="submissionEmailTemplate"
                        :image-folder="resourceImageFolder"
                      />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-gallery" />Submission Accepted</template>
                      <CKEditor
                        v-model="submissionAcceptedTemplate"
                        :body="submissionAcceptedTemplate"
                        :image-folder="resourceImageFolder"
                      />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-gallery" />Submission Rejected</template>
                      <CKEditor
                        v-model="submissionRejectedTemplate"
                        :body="submissionRejectedTemplate"
                        :image-folder="resourceImageFolder"
                      />
                    </b-tab>
                  </b-tabs>
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-gallery" />Home Page Images</template>
                  <b-tabs :lazy="true">
                    <b-tab>
                      <template slot="title"> Banner</template>

                      <ArtworksImageUploader
                        v-model="bannerImages"
                        :title="'Banner Image'"
                        :target-folder="resourceImageFolder"
                        :dispatch-action="'resources/addHomePageImage'"
                      />
                      <DraggableList
                        v-model="bannerImages"
                        :image-field-name="'cmsThumbUrl'"
                        :label-field-name="'title'"
                        :title="'Home Page Banner Image Order'"
                        :show-add-more-button="false"
                        :allow-edit-label="false"
                      />
                    </b-tab>
                    <b-tab>
                      <template slot="title"> Tiles</template>

                      <DraggableList
                        v-model="homePageTiles"
                        :image-field-name="'imageUrl'"
                        :label-field-name="'title'"
                        :title="'Home Page Tile Order'"
                        :show-add-more-button="false"
                        :allow-edit-label="false"
                        :show-edit-modal-button="true"
                      />
                    </b-tab>
                  </b-tabs>
                </b-tab>

                <b-tab>
                  <template slot="title"><i class="ti-check-box" />Lists</template>
                  <b-tabs lazy>
                    <b-tab>
                      <template slot="title">Press</template>
                      <b-tabs lazy>
                        <b-tab>
                          <template slot="title">Categories</template>
                          <DraggableList
                            v-model="press.categories"
                            title="Categories"
                            label-field-name="text"
                            image-field-name=""
                            :show-add-more-button="true"
                            :allow-edit-label="true"
                            @updateText="updateText"
                          />
                        </b-tab>
                      </b-tabs>
                    </b-tab>
                    <b-tab>
                      <template slot="title">Artworks</template>
                      <b-tabs lazy>
                        <b-tab>
                          <template slot="title">Medium</template>
                          <DraggableList
                            v-model="artworks.medium"
                            title="Medium"
                            label-field-name="text"
                            image-field-name=""
                            :show-add-more-button="true"
                            :allow-edit-label="true"
                            @updateText="updateText"
                          />
                        </b-tab>
                        <b-tab>
                          <template slot="title">Categories</template>
                          <DraggableList
                            v-model="artworks.categories"
                            title="Categories"
                            label-field-name="text"
                            image-field-name=""
                            :show-add-more-button="true"
                            :allow-edit-label="true"
                            @updateText="updateText"
                          />
                        </b-tab>
                      </b-tabs>
                    </b-tab>
                    <b-tab>
                      <template slot="title">Artists</template>
                      <b-tabs lazy>
                        <b-tab>
                          <template slot="title">Gender</template>
                          <DraggableList
                            v-model="artists.gender"
                            title="Gender"
                            label-field-name="text"
                            image-field-name=""
                            :show-add-more-button="true"
                            :allow-edit-label="true"
                            @updateText="updateText"
                          />
                        </b-tab>
                      </b-tabs>
                    </b-tab>
                  </b-tabs>
                </b-tab>
                <hr />
                <b-btn variant="success" :disabled="saving" class="mr-2" type="submit"> Save </b-btn>
                <b-btn variant="light" @click="onCancel"> Cancel </b-btn>
              </b-tabs>
            </b-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import DraggableList from "@/components/UI/DraggableList"
import InputControl from "@/components/UI/InputControl"
import TextControl from "@/components/UI/TextControl"
import CKEditor from "@/components/UI/CKEditor"

import ArtworksImageUploader from "@/components/cms/artworks/ArtworksImageUploader"

import { mapState } from "vuex"

export default {
  layout: "dashboard",
  components: { DraggableList, InputControl, TextControl, CKEditor, ArtworksImageUploader },
  data() {
    return {
      press: {},
      artworks: {},
      artists: {},
      editedContactInfo: {},
      aboutContent: "",
      submissionsText: "",
      cookiePolicy: "",
      privacyPolicy: "",
      returnPolicy: "",
      checkoutEmailTemplate: "",
      submissionEmailTemplate: "",
      submissionAcceptedTemplate: "",
      submissionRejectedTemplate: "",
      auctionEndedTemplate: "",
      auctionWonTemplate: "",
      termsOfUse: "",
      resourceImageFolder: "resources",
      bannerImages: [],
      homePageTiles: [],
      saving: false,
    }
  },
  async created() {
    await this.$store.dispatch("cms/settings/fetchAll")
    // home page banner and tiles
    this.bannerImages = this.$store.getters["cms/settings/bannerImages"]
    this.homePageTiles = this.$store.getters["cms/settings/homePageTiles"]

    this.editedContactInfo = { ...this.$store.getters["cms/settings/galleryContactInfo"] }
    this.aboutContent = this.$store.getters["cms/settings/about"]
    this.submissionsText = this.$store.getters["cms/settings/submissionsText"]
    this.cookiePolicy = this.$store.getters["cms/settings/cookiePolicy"]
    this.privacyPolicy = this.$store.getters["cms/settings/privacyPolicy"]
    this.termsOfUse = this.$store.getters["cms/settings/termsOfUse"]
    this.returnPolicy = this.$store.getters["cms/settings/returnPolicy"]
    this.checkoutEmailTemplate = this.$store.getters["cms/settings/checkoutEmailTemplate"]
    this.submissionEmailTemplate = this.$store.getters["cms/settings/submissionEmailTemplate"]
    this.submissionAcceptedTemplate = this.$store.getters["cms/settings/submissionAcceptedTemplate"]
    this.submissionRejectedTemplate = this.$store.getters["cms/settings/submissionRejectedTemplate"]
    this.auctionEndedTemplate = this.$store.getters["cms/settings/auctionEndedTemplate"]
    this.auctionWonTemplate = this.$store.getters["cms/settings/auctionWonTemplate"]

    this.press = this.cloneLists(this.$store.getters["resources/press"])
    this.artworks = this.cloneLists(this.$store.getters["resources/artworks"])
    this.artists = this.cloneLists(this.$store.getters["resources/artists"])
  },
  methods: {
    async onSave() {
      try {
        this.saving = true
        await this.$store.dispatch("cms/settings/updateAll", {
          bannerImages: this.bannerImages,
          homePageTiles: this.homePageTiles,
          about: this.aboutContent,
          submissionsText: this.submissionsText,
          cookiePolicy: this.cookiePolicy,
          privacyPolicy: this.privacyPolicy,
          termsOfUse: this.termsOfUse,
          returnPolicy: this.returnPolicy,
          checkoutEmailTemplate: this.checkoutEmailTemplate,
          submissionEmailTemplate: this.submissionEmailTemplate,
          submissionAcceptedTemplate: this.submissionAcceptedTemplate,
          submissionRejectedTemplate: this.submissionRejectedTemplate,
          auctionWonTemplate: this.auctionWonTemplate,
          auctionEndedTemplate: this.auctionEndedTemplate,
          galleryContactInfo: this.editedContactInfo,
        })
        await this.patchLists("press", this.press)
        await this.patchLists("artworks", this.artworks)
        await this.patchLists("artists", this.artists)

        this.$snotify.success("Succesfully updated!", {
          timeout: 2000,
          showProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
        })
      } catch (error) {
        this.$snotify.error(error.message, { duration: 3000 })
      }

      this.saving = false
    },
    onCancel() {
      this.$router.push("/cms")
    },
    cloneLists(obj) {
      const clone = { ...obj }
      return clone
    },
    updateText({ obj }) {
      console.log("updateText")
      // this.$store.commit("resources/editText", { pageName, listName, oldText, newText })
    },
    async patchLists(pageName, obj) {
      const promises = []
      Object.keys(obj).forEach((key) => {
        promises.push(this.patchList(pageName, key, obj[key]))
      })
      await Promise.all(promises)
      return true
    },
    async patchList(pageName, listName, list) {
      const result = await this.$store.dispatch("resources/patchList", { pageName, listName, list })
    },
  },
}
</script>
<style lang="scss" scoped>
.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 500px;
}

.cms-logo {
  width: 50%;
}
.cms-artits-title {
  padding: 1rem;
}
</style>
