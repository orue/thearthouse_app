<template>
  <section class="forms">
    <div class="row">
      <div class="col-10 grid-margin">
        <div class="card">
          <div class="card-body">
            <h3 class="card-title">
              {{ title }}
            </h3>
            <div class="d-lg-flex justify-content-start">
              <div class="mt-3 mt-lg-0">
                <b-img :key="editedEvent.thumbUrl" :src="editedEvent.thumbUrl" class="exhibition-img-profile" />
              </div>
              <div class="exhibition-title">
                <p class="mt-3 mt-lg-0">Event Dates: {{ eventDates[0] }} - {{ eventDates[1] }}</p>
                <div class="d-flex align-items-center">
                  <h3 class="mb-0 mr-2 text-muted mt-3 mt-lg-0">{{ editedEvent.title }}</h3>
                </div>
              </div>
            </div>
            <hr />
            <b-form @submit.prevent="onSave">
              <b-tabs content-class="mt-3" :lazy="true">
                <b-tab active>
                  <template slot="title"> <i class="ti-eye" />Overview</template>
                  <div class="form-group row">
                    <div class="col-sm-2">
                      <h6>Basics</h6>
                    </div>
                    <div class="col-sm-6">
                      <InputControl v-model="editedEvent.title" :title="'Title'" />
                      <InputControl v-model="editedEvent.subtitle" :title="'Subtitle'" />
                      <InputControl v-model="editedEvent.venue" :title="'Venue'" />
                      <hr />
                      <b-form-group horizontal label="Event Dates">
                        <client-only>
                          <date-picker
                            v-model="eventDates"
                            range
                            value-type="format"
                            placeholder="Select Dates"
                            class="from-control"
                            :format="dateFormat"
                            type="datetime"
                          />
                        </client-only>
                      </b-form-group>
                    </div>
                  </div>
                  <div v-show="eventType === 'exhibitions'" class="form-group row">
                    <div class="col-sm-2">
                      <h6>Submissions</h6>
                    </div>
                    <div class="col-sm-6">
                      <label>Submission Fee</label>
                      <b-form-group>
                        <b-input-group>
                          <b-input-group-text slot="prepend" class="bg-secondary text-white">
                            <span>$</span>
                          </b-input-group-text>
                          <b-form-input
                            v-model="editedEvent.submissionFee"
                            placeholder="Fee"
                            type="number"
                            min="0"
                            step="any"
                          />
                        </b-input-group>
                      </b-form-group>

                      <label>Number of Allowed Artworks Per Submission</label>
                      <b-form-group>
                        <b-input-group>
                          <b-form-input
                            v-model="editedEvent.submissionAllowedArtworks"
                            placeholder="Allowed Artworks"
                            type="number"
                            min="0"
                          />
                        </b-input-group>
                      </b-form-group>

                      <b-form-group horizontal label="Submission Deadline">
                        <client-only>
                          <date-picker
                            v-model="editedEvent.submissionDeadline"
                            value-type="format"
                            placeholder="Select Date"
                            class="from-control"
                            type="datetime"
                          />
                        </client-only>
                      </b-form-group>
                      <b-form-group horizontal label="Notification Date">
                        <client-only>
                          <date-picker
                            v-model="editedEvent.notificationDate"
                            value-type="format"
                            placeholder="Select Date"
                            class="from-control"
                            type="datetime"
                          />
                        </client-only>
                      </b-form-group>
                    </div>
                  </div>
                  <b-form-group horizontal label="Publish">
                    <b-form-checkbox id="switch" v-model="editedEvent.published" variant="success" switch />
                  </b-form-group>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-pencil-alt" />Content</template>
                  <b-tabs content-class="mt-3" :lazy="true">
                    <b-tab>
                      <template slot="title"> <i class="ti-eye" />Live Description</template>

                      <div class="col-md-12">
                        <b-form-group horizontal label="Content">
                          <CKEditor v-model="editedEvent.body" :body="editedEvent.body" :image-folder="imageFolder" />
                        </b-form-group>
                      </div>
                    </b-tab>
                    <b-tab>
                      <template slot="title"> <i class="ti-eye" />Upcoming Description</template>
                      <div class="col-md-12">
                        <b-form-group horizontal label="Content">
                          <CKEditor
                            v-model="editedEvent.upcomingDescription"
                            :body="editedEvent.upcomingDescription"
                            :image-folder="imageFolder"
                          />
                        </b-form-group>
                      </div>
                    </b-tab>
                  </b-tabs>
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-image" />Featured Image</template>
                  <div class="col-md-6">
                    <b-form-group horizontal label="Set featured image">
                      <ImageCropper
                        class="cropper"
                        :original-server-image-url="editedEvent.imageUrl"
                        :aspect-ratio="aspectRatio"
                        :target-folder="imageFolder"
                        :cover-image-action="coverImageAction"
                        @fileUploaded="updateSelectedFileUrl"
                      />
                    </b-form-group>
                  </div>
                </b-tab>
                <b-tab v-if="eventType == 'exhibitions'" @click="GetSubmissions">
                  <template slot="title"> <i class="ti-image" />Submissions</template>
                  <div v-show="loadingSubmissions">loading submissions</div>
                  <SubmissionsTable v-show="!loadingSubmissions" :submissions="submissionArtworks" />
                </b-tab>
                <b-tab>
                  <template slot="title"> <i class="ti-image" />Artworks</template>
                  <DraggableList
                    v-model="editedEvent.artworks"
                    :all-artworks="allArtworks"
                    title="Artworks"
                    image-field-name="cmsTableThumbUrl"
                    label-field-name="label"
                  />
                </b-tab>
                <hr />
                <b-btn variant="success" :disabled="saving" class="mr-2" type="submit">
                  <span>Save</span>
                </b-btn>
                <b-btn v-show="currentCancelButton === 'cancelEdit'" variant="light" @click="onCancelEdit">Cancel</b-btn>
                <b-btn v-show="currentCancelButton === 'cancelNew'" variant="light" @click="onCancelNew">Cancel</b-btn>
              </b-tabs>
            </b-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import InputControl from "@/components/UI/InputControl"
import ImageCropper from "@/components/UI/ImageCropper"
import CKEditor from "@/components/UI/CKEditor"
import DraggableList from "@/components/UI/DraggableList"
import SubmissionsTable from "./SubmissionsTable"

import { mapGetters } from "vuex"
const moments = require("@/mixins/moments").default

export default {
  layout: "dashboard",
  name: "EventForm",

  components: {
    InputControl,
    CKEditor,
    ImageCropper,
    DraggableList,
    SubmissionsTable,
  },

  props: {
    title: { type: String, required: true },
    eventType: { type: String, required: true },
    editAction: { type: String, required: true },
    coverImageAction: { type: String, required: true },
    event: { type: Object, required: true },
    allArtworks: { type: Array, required: true },
    cancelButton: {
      type: String,
      required: false,
      default() {
        return "cancelEdit"
      },
    },
  },

  data() {
    return {
      editedEvent: this.event
        ? { ...this.event }
        : {
            title: "",
            published: false,
            body: "",
            thumbUrl: "",
          },
      aspectRatio: 8 / 6,
      eventDates: [null, null],
      saving: false,
      currentCancelButton: this.cancelButton,
      loadingSubmissions: true,
    }
  },
  computed: {
    imageFolder() {
      return `${this.eventType}/${this.editedEvent.id}`
    },
    dateFormat() {
      return moments.dateFormat
    },
    submissionArtworks() {
      try {
        return this.$store.state.cms.exhibitions.submissionArtworks
      } catch (error) {
        return []
      }
    },
  },
  created() {
    if (this.event.eventStartDate) this.eventDates[0] = moments.ToDateTimeString(this.event.eventStartDate)
    if (this.event.eventEndDate) this.eventDates[1] = moments.ToDateTimeString(this.event.eventEndDate)
    if (this.event.submissionDeadline)
      this.editedEvent.submissionDeadline = moments.ToDateTimeString(this.event.submissionDeadline)
    if (this.event.notificationDate)
      this.editedEvent.notificationDate = moments.ToDateTimeString(this.event.notificationDate)
    this.editedEvent.artworks = this.editedEvent.artworks.map((a) => {
      return { ...a, label: `${a.title} by ${a.artistName}` }
    })
  },
  methods: {
    async GetSubmissions() {
      this.loadingSubmissions = true
      this.$store.dispatch("cms/exhibitions/fetchSubmissionArtworks", this.event.slug)
      this.loadingSubmissions = false
    },
    async onSave() {
      this.saving = true
      try {
        this.editedEvent.eventStartDate = this.eventDates[0]
        this.editedEvent.eventEndDate = this.eventDates[1]
        if (this.editedEvent.submissionFee === "") this.editedEvent.submissionFee = undefined
        if (this.editedEvent.submissionAllowedArtworks === "") this.editedEvent.submissionAllowedArtworks = 0
        await this.$store.dispatch(this.editAction, {
          ...this.editedEvent,
          utcStartTime: moments.LocalToUTCTime(this.eventDates[0]),
          utcEndTime: moments.LocalToUTCTime(this.eventDates[1]),
          utcSubmissionDeadline: moments.LocalToUTCTime(this.editedEvent.submissionDeadline),
          utcNotificationDate: moments.LocalToUTCTime(this.editedEvent.notificationDate),
        })
        this.currentCancelButton = "cancelEdit"
        this.$snotify.success("Succesfully updated!")
      } catch (error) {
        this.$snotify.error(error.message, { timeout: 3000 })
      }
      this.saving = false
    },
    onCancelEdit() {
      this.$emit("cancelEdit", this.editedEvent)
    },
    onCancelNew() {
      this.$emit("cancelNew", this.editedEvent)
    },
    updateSelectedFileUrl: function ({ imageUrl, thumbUrl, featureImageUrl }) {
      this.editedEvent.imageUrl = ""
      this.editedEvent.thumbUrl = ""
      this.editedEvent.featureImageUrl = ""

      this.$nextTick().then(() => {
        this.editedEvent.imageUrl = imageUrl
        this.editedEvent.thumbUrl = thumbUrl
        this.editedEvent.featureImageUrl = featureImageUrl
      })
    },
  },
}
</script>

<style lang="scss">
.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 400px;
}

.exhibition-img-profile {
  width: 130px;
  height: 130px;
  object-fit: contain;
}
.exhibition-title {
  padding: 0 0 0 1rem;
}
</style>
