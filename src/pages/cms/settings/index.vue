<template>
  <div>
    <h1>CMS - Settings</h1>
    <b-tabs :lazy="true">
      <b-tab active>
        <template slot="title">Contact Info</template>
        <InputControl v-model="GalleryContactInfo.Name" :title="'Gallery Name'" />
        <InputControl v-model="GalleryContactInfo.Owner" :title="'Gallery Owner'" />
        <TextControl v-model="GalleryContactInfo.Address" :title="'Gallery Address'" />
        <InputControl v-model="GalleryContactInfo.Email" :title="'Gallery Email Address'" />
        <InputControl v-model="GalleryContactInfo.PhoneNumber" :title="'Gallery Phone Number'" />
      </b-tab>

      <b-tab>
        <template slot="title"> Front Page Images</template>
        <ArtworksImageUploader
          v-model="frontPageImageUrls"
          :title="'Upload Additional Images'"
          :target-folder="resourceImageFolder"
        />
      </b-tab>

      <b-tab>
        <template slot="title"> <i class="ti-pencil-alt" />About</template>
        <CKEditor v-model="aboutContent" :body="aboutContent" :image-folder="resourceImageFolder" />
      </b-tab>

      <b-tab>
        <template slot="title">DropDowns</template>
        <DraggableList v-model="pressCategories" :title="'Press Categories'" />
        <DraggableList v-model="artworkMedium" :title="'Artwork Medium'" />
      </b-tab>
    </b-tabs>
  </div>
</template>

<script>
import DraggableList from "./DraggableList"
import InputControl from "@/components/UI/InputControl"
import TextControl from "@/components/UI/TextControl"
import CKEditor from "@/components/UI/CKEditor"

import ArtworksImageUploader from "@/components/cms/artworks/ArtworksImageUploader"

export default {
  layout: "dashboard",
  components: { DraggableList, InputControl, TextControl, CKEditor, ArtworksImageUploader },
  data() {
    return {
      pressCategories: [],
      artworkMedium: [],
      GalleryContactInfo: {},
      aboutContent: "",
      resourceImageFolder: "/resources",
      frontPageImageUrls: [],
    }
  },
  created() {
    this.pressCategories = this.createObjectArray(this.$store.getters["resources/pressCategories"])
    this.artworkMedium = this.createObjectArray(this.$store.getters["resources/medium"])
  },
  methods: {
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
