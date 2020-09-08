<template>
  <div>
    <h1>CMS - Settings</h1>
    <b-form @submit.prevent="onSave">
      <b-tabs :lazy="true">
        <b-tab active>
          <template slot="title">Contact Info</template>
          <InputControl v-model="editedContactInfo.owner" :title="'Gallery Owner'" />
          <InputControl v-model="editedContactInfo.name" :title="'Gallery Name'" />
          <InputControl v-model="editedContactInfo.phone" :title="'Gallery Phone Number'" />
          <InputControl v-model="editedContactInfo.email" :title="'Gallery Email Address'" />
          <TextControl v-model="editedContactInfo.address" :title="'Gallery Address'" />
        </b-tab>

        <b-tab>
          <template slot="title"> Home Page Images</template>
          <b-tabs :lazy="true">
            <b-tab>
              <template slot="title"> Banner</template>

              <ArtworksImageUploader
                v-model="bannerImages"
                :title="'Banner Image'"
                :target-folder="resourceImageFolder"
                :dispatch-action="'resources/addHomePageImage'"
              />
              <OrderedList
                v-model="bannerImages"
                :image-field-name="'cmsThumbUrl'"
                :label-field-name="'title'"
                :title="'Home Page Banner Image Order'"
              />
            </b-tab>
            <b-tab>
              <template slot="title"> Tiles</template>

              <OrderedList
                v-model="homePageTiles"
                :image-field-name="'imageUrl'"
                :label-field-name="'title'"
                :title="'Home Page Tile Order'"
              />
            </b-tab>
          </b-tabs>
        </b-tab>

        <b-tab>
          <template slot="title"> <i class="ti-pencil-alt" />About</template>
          <CKEditor v-model="aboutContent" :body="aboutContent" :image-folder="resourceImageFolder" />
        </b-tab>

        <b-tab>
          <template slot="title">DropDowns</template>
          <b-tabs :lazy="true">
            <b-tab>
              <template slot="title">Press Categories</template>
              <DraggableList v-model="pressCategories" :title="'Press Categories'" />
            </b-tab>
            <b-tab>
              <template slot="title">Artwork Medium</template>
              <DraggableList v-model="artworkMedium" :title="'Artwork Medium'" />
            </b-tab>
          </b-tabs>
        </b-tab>
      </b-tabs>
      <b-btn variant="success" :disabled="saving" class="mr-2" type="submit">
        Save
      </b-btn>
      <b-btn variant="light" @click="onCancel">
        Cancel
      </b-btn>
    </b-form>
    <client-only>
      <vue-snotify />
    </client-only>
  </div>
</template>

<script>
import DraggableList from "./DraggableList"
import InputControl from "@/components/UI/InputControl"
import TextControl from "@/components/UI/TextControl"
import CKEditor from "@/components/UI/CKEditor"

import ArtworksImageUploader from "@/components/cms/artworks/ArtworksImageUploader"
import OrderedList from "@/components/UI/OrderedList/OrderedList"

import { mapGetters } from "vuex"

export default {
  layout: "dashboard",
  components: { DraggableList, InputControl, TextControl, CKEditor, ArtworksImageUploader, OrderedList },
  data() {
    return {
      pressCategories: [],
      artworkMedium: [],
      editedContactInfo: {},
      aboutContent: "",
      resourceImageFolder: "resources",
      bannerImages: [],
      homePageTiles: [],
      saving: false,
    }
  },
  async created() {
    await this.$store.dispatch("cms/settings/fetchAll")
    this.aboutContent = this.$store.getters["cms/settings/about"]
    this.pressCategories = this.createObjectArray(this.$store.getters["resources/pressCategories"])
    this.artworkMedium = this.createObjectArray(this.$store.getters["resources/medium"])
    this.editedContactInfo = { ...this.$store.getters["cms/settings/galleryContactInfo"] }
    this.bannerImages = this.$store.getters["cms/settings/bannerImages"]
    this.homePageTiles = this.$store.getters["cms/settings/homePageTiles"]
  },
  methods: {
    onSave() {
      this.saving = true
      this.$store
        .dispatch("cms/settings/updateAll", {
          bannerImages: this.bannerImages,
          homePageTiles: this.homePageTiles,
          about: this.aboutContent,
          galleryContactInfo: this.editedContactInfo,
        })
        .then(() => {
          this.$snotify.success("Succesfully updated!", {
            timeout: 2000,
            showProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
          })
        })
        .catch((error) => {
          this.$snotify.error(error.message, { duration: 3000 })
        })
        .finally(() => {
          this.saving = false
        })
    },
    onCancel() {
      this.$router.push("/cms")
    },
    createObjectArray(list) {
      const objectArray = []
      let i = 0
      list.forEach((listItem) => {
        objectArray.push({ orderId: i, label: listItem })
        i += 1
      })
      return objectArray
    },
  },
}
</script>
