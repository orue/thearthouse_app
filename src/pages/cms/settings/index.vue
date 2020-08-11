<template>
  <div>
    <h1>CMS - Settings</h1>
    <b-form @submit.prevent="onSave">
      <b-tabs :lazy="true">
        <b-tab active>
          <template slot="title">Contact Info</template>
          <InputControl v-model="galleryContactInfo.name" :title="'Gallery Name'" />
          <InputControl v-model="galleryContactInfo.owner" :title="'Gallery Owner'" />
          <TextControl v-model="galleryContactInfo.address" :title="'Gallery Address'" />
          <InputControl v-model="galleryContactInfo.email" :title="'Gallery Email Address'" />
          <InputControl v-model="galleryContactInfo.phone" :title="'Gallery Phone Number'" />
        </b-tab>

        <b-tab>
          <template slot="title"> Front Page Images</template>
          <ArtworksImageUploader
            v-model="frontPageImages"
            :title="'Upload Additional Images'"
            :target-folder="resourceImageFolder"
          />
          <DraggableArtworks v-model="frontPageImages" :title="'Front Page Image Order'" />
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
import DraggableArtworks from "@/components/cms/artists/DraggableArtworks"

import { mapGetters } from "vuex"

export default {
  layout: "dashboard",
  components: { DraggableList, InputControl, TextControl, CKEditor, ArtworksImageUploader, DraggableArtworks },
  data() {
    return {
      pressCategories: [],
      artworkMedium: [],
      galleryContactInfo: {},
      aboutContent: "",
      resourceImageFolder: "/resources",
      frontPageImages: [],
      saving: false,
    }
  },
  async created() {
    await this.$store.dispatch("cms/settings/fetchAll")
    this.aboutContent = this.$store.getters["cms/settings/about"]
    this.pressCategories = this.createObjectArray(this.$store.getters["resources/pressCategories"])
    this.artworkMedium = this.createObjectArray(this.$store.getters["resources/medium"])
    this.galleryContactInfo = this.$store.getters["cms/settings/galleryContactInfo"]
    this.frontPageImages = this.$store.getters["cms/settings/frontPageImages"].map((i) => {
      return { ...i, cmsThumbUrl: i.imageUrl }
    })
  },
  methods: {
    onSave() {
      this.saving = true
      this.$store
        .dispatch("cms/settings/updateAll", {
          about: this.aboutContent,
          frontPageImages: this.frontPageImages,
          galleryContactInfo: this.galleryContactInfo,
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
    removeAt(idx) {
      console.log(`removeAt ${idx}`)
    },
  },
}
</script>
