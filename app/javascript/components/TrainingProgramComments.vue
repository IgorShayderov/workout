<template>
  <q-card tag="section" class="training-program-comments" flat bordered>
    <q-card-section>
      <h2 class="text-h6 q-mt-none q-mb-sm">Comments</h2>

      <q-list v-if="comments.length" tag="ul" class="training-program-comments__list q-pa-none q-mb-md" separator>
        <q-item v-for="comment in comments" :key="comment.id" tag="li" class="q-px-none">
          <q-item-section>{{ comment.body }}</q-item-section>
        </q-item>
      </q-list>

      <q-btn
        v-if="!showNewCommentForm"
        color="primary"
        label="Add new comment"
        no-caps
        outline
        @click="showNewCommentForm = true"
      />

      <q-form v-else class="new-comment q-gutter-y-md" @submit="addComment">
        <q-input
          v-model="newComment"
          class="new-comment__text"
          aria-label="New comment:"
          label="New comment:"
          type="textarea"
          rows="3"
          outlined
        />

        <div class="row q-gutter-x-sm">
          <q-btn type="submit" color="primary" label="Add comment" no-caps />
          <q-btn flat label="Close" no-caps @click="showNewCommentForm = false" />
        </div>
      </q-form>
    </q-card-section>
  </q-card>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  emits: ['clear-errors', 'comment-error'],
  props: {
    trainingProgramId: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      newComment: '',
      showNewCommentForm: false,
    };
  },
  watch: {
    trainingProgramId: {
      immediate: true,
      handler(trainingProgramId) {
        this.newComment = '';
        this.showNewCommentForm = false;

        if (this.comments.length === 0) {
          this.loadTrainingProgramComments(trainingProgramId);
        }
      },
    },
  },
  methods: {
    ...mapActions('trainingPrograms', ['loadTrainingProgramComments', 'saveComment']),
    addComment() {
      this.$emit('clear-errors');

      this.saveComment({
        comment: { body: this.newComment },
        trainingProgramId: this.trainingProgramId,
      }).then((data) => {
        if (data.errors) {
          this.$emit('comment-error', data.errors);
        }
      });

      this.newComment = '';
      this.showNewCommentForm = false;
    },
  },
  computed: {
    ...mapGetters('trainingPrograms', ['getCommentsByTrainingProgramId']),
    comments() {
      return this.getCommentsByTrainingProgramId(this.trainingProgramId) ?? [];
    },
  },
};
</script>
