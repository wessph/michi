/* Gerado por scripts/generate-types.ts a partir de schemas/. Não editar. */
/* eslint-disable */

export type ContentType = 'GRAMMAR' | 'VOCABULARY' | 'KANJI' | 'KANA' | 'LESSON' | 'EXERCISE' | 'TEXT' | 'AUDIO' | 'EXAM';
export type WorkflowStatus = 'AI_GENERATED' | 'SELF_CHECKED' | 'CHANGES_REQUIRED' | 'APPROVED';
export type ReviewDimensionStatus = 'NOT_REVIEWED' | 'PASSED' | 'CHANGES_REQUIRED';
export type PublicationEnvironment = 'PRIVATE_PROTOTYPE' | 'EDUCATIONAL_INTERNAL' | 'PUBLIC_DISTRIBUTION';
export type LevelScope = 'N5' | 'N4' | 'N3' | 'N2' | 'BASIC_SUPPORT';
export type JlptAlignment = 'N5_REFERENCE' | 'N4_REFERENCE' | 'N3_REFERENCE' | 'N2_REFERENCE' | 'BASIC_NOT_CLASSIFIED' | 'OUT_OF_SCOPE' | 'UNCONFIRMED';
export type PartOfSpeech = 'NOUN' | 'VERB' | 'I_ADJECTIVE' | 'NA_ADJECTIVE' | 'ADVERB' | 'PARTICLE' | 'PRONOUN' | 'COUNTER' | 'CONJUNCTION' | 'EXPRESSION' | 'AUXILIARY';
export type VerbClass = 'GODAN' | 'ICHIDAN' | 'IRREGULAR';
export type UsageScope = 'PRIVATE_ONLY' | 'ATTRIBUTION_REQUIRED' | 'LICENSED' | 'PERMISSION_REQUIRED' | 'UNKNOWN';
export type SourceType = 'BOOK' | 'WEBSITE' | 'VIDEO' | 'AUDIO' | 'ORIGINAL_AI' | 'TEACHER';
export type SkillType = 'KANA' | 'KANJI_RECOGNITION' | 'READING' | 'MEANING' | 'GRAMMAR' | 'PRODUCTION' | 'LISTENING';
export type PromptDirection = 'KANJI_TO_READING' | 'KANJI_TO_MEANING' | 'MEANING_TO_JP' | 'AUDIO_TO_MEANING' | 'AUDIO_TO_WRITING' | 'JP_TO_PT' | 'CONTEXT_TO_JP' | 'JP_TRANSFORM';
export type ExerciseType = 'KANA_RECOGNITION' | 'KANJI_READING' | 'VOCABULARY_CONTEXT' | 'PARTICLE_CLOZE' | 'GRAMMAR_SELECTION' | 'SENTENCE_ORDERING' | 'JP_PRODUCTION' | 'JP_COMPREHENSION' | 'LISTENING_CHOICE' | 'LISTENING_RESPONSE' | 'TEXT_INFORMATION_RETRIEVAL' | 'FREE_RESPONSE';
export type InputMode = 'IME_JAPANESE' | 'MULTIPLE_CHOICE' | 'TOKEN_ORDER' | 'TEXT_LATIN_ALLOWED';
export type RegisterType = 'STANDARD_POLITE' | 'PLAIN' | 'CASUAL' | 'CONTEXTUAL';
export type OrthographyMode = 'STRICT' | 'TEACHING_FLEXIBLE' | 'READING_ONLY';
export type PunctuationMode = 'OPTIONAL' | 'STRICT' | 'IGNORE_TERMINAL';
export type SpacingMode = 'IGNORE' | 'PRESERVE_NORMALIZED';
export type AllowedScript = 'HIRAGANA' | 'KATAKANA' | 'KANJI' | 'DIGITS' | 'LATIN_PROPER';
export type SlotRole = 'TOPIC_PARTICLE' | 'SUBJECT_PARTICLE' | 'OBJECT_PARTICLE' | 'TIME_PARTICLE' | 'DESTINATION_PARTICLE' | 'LOCATION_ACTION_PARTICLE' | 'COMPANION_PARTICLE' | 'POSSESSIVE_PARTICLE' | 'VERB_CONJUGATION' | 'ADJECTIVE_CONJUGATION' | 'CUSTOM_GRAMMAR_SLOT';
export type SlotValidationMode = 'MORPHOLOGICAL' | 'EXACT_TOKEN' | 'INFLECTION';
export type AmbiguityPolicy = 'NEEDS_REVIEW' | 'FAIL_TARGET';
export type SlotEvaluationStatus = 'PASSED' | 'PARTICLE_OMITTED' | 'PARTICLE_ERROR' | 'CONJUGATION_ERROR' | 'AMBIGUOUS_ANCHOR' | 'UNMATCHED_STRUCTURE' | 'SKIPPED_OPTIONAL';
export type ResultCode = 'EXACT_MATCH' | 'VALID_VARIANT' | 'PARTICLE_ERROR' | 'PARTICLE_OMITTED' | 'CONJUGATION_ERROR' | 'LEXICAL_ERROR' | 'ORTHOGRAPHY_ERROR' | 'READING_ERROR' | 'WORD_ORDER_ERROR' | 'CONTEXT_MISMATCH' | 'OUT_OF_SCOPE_FORM' | 'TYPO_ONLY' | 'INCOMPLETE' | 'NEEDS_REVIEW';
export type AcceptanceRuleType = 'OPTIONAL_TOPIC_OMISSION' | 'KANA_BEFORE_KANJI_TAUGHT' | 'KATAKANA_AS_HIRAGANA' | 'POLITE_VARIANT' | 'EXPLICIT_ALIAS';
export type RubricType = 'PRODUCTION_RUBRIC' | 'RECOGNITION_RUBRIC' | 'MULTIPLE_CHOICE_RUBRIC' | 'FREE_RESPONSE_RUBRIC';
export type SrsCardState = 'NEW' | 'LEARNING' | 'REVIEW' | 'RELEARNING';
export type SrsRating = 'AGAIN' | 'HARD' | 'GOOD' | 'EASY';
export type SrsRatingSource = 'SERVER_SUGGESTED' | 'LEARNER_SELF';
export type ExamKind = 'MODULE_TEST' | 'BLOCK_REVIEW' | 'N5_PART_A' | 'N5_PART_B' | 'N5_PART_C' | 'N5_MOCK' | 'N4_MOCK' | 'N3_MOCK' | 'N2_MOCK';
export type ExamSectionKind = 'KANA' | 'VOCABULARY' | 'GRAMMAR_READING' | 'READING' | 'LISTENING' | 'PRODUCTION';
export type MasteryStatus = 'INSUFFICIENT_DATA' | 'LEARNING' | 'CONSOLIDATING' | 'MASTERED';
export type ReviewBadge = 'REVIEWED' | 'NOT_REVIEWED';
export type TutorMode = 'EXPLAIN' | 'CORRECT' | 'ROLEPLAY' | 'REVIEW';
export type TutorIntent = 'EXPLANATION' | 'CORRECTION' | 'PRACTICE' | 'OUT_OF_SCOPE';
export type KanaScript = 'HIRAGANA' | 'KATAKANA';
export type KanaKind = 'BASIC' | 'DAKUTEN' | 'HANDAKUTEN' | 'YOON' | 'SOKUON' | 'LONG_VOWEL' | 'SYLLABIC_N';
export type PhonologicalContrast = 'SOKUON' | 'LONG_VOWEL' | 'DAKUTEN' | 'YOON' | 'SYLLABIC_N' | 'PITCH_NOT_GRADED';
export type TextBand = 'SENTENCE' | 'DIALOGUE' | 'SHORT_80' | 'MEDIUM_250' | 'NOTICE_250';
export type RecordingType = 'NATIVE' | 'TEACHER' | 'TTS';
export type SpeedLabel = 'NATURAL' | 'SLOW';
export type ReadingType = 'ON' | 'KUN' | 'SPECIAL';

export type SourceItem = {
id: string
name: string
source_type: ("BOOK" | "WEBSITE" | "VIDEO" | "AUDIO" | "ORIGINAL_AI" | "TEACHER")
creator_or_owner: string
url_or_reference: string
license_name: string
usage_scope: ("PRIVATE_ONLY" | "ATTRIBUTION_REQUIRED" | "LICENSED" | "PERMISSION_REQUIRED" | "UNKNOWN")
/**
 * @minItems 1
 */
allowed_environments: ("PRIVATE_PROTOTYPE" | "EDUCATIONAL_INTERNAL" | "PUBLIC_DISTRIBUTION")[]
permission_evidence?: string
checked_at: string
}
export type GrammarPoint = (BaseContentProperties & {
content_type?: "GRAMMAR"
formation_rule: string
meaning_pt: string
usage_conditions: string
register: ("STANDARD_POLITE" | "PLAIN" | "CASUAL" | "CONTEXTUAL")
contrast_points: string[]
common_errors: string[]
/**
 * @minItems 1
 */
examples: ExampleSentence[]
})
export interface BaseContentProperties {
id: string
canonical_key: string
content_type: ("GRAMMAR" | "VOCABULARY" | "KANJI" | "KANA" | "LESSON" | "EXERCISE" | "TEXT" | "AUDIO" | "EXAM")
title: string
/**
 * @minItems 1
 */
level_scope: ("N5" | "N4" | "N3" | "N2" | "BASIC_SUPPORT")[]
jlpt_alignment: ("N5_REFERENCE" | "N4_REFERENCE" | "N3_REFERENCE" | "N2_REFERENCE" | "BASIC_NOT_CLASSIFIED" | "OUT_OF_SCOPE" | "UNCONFIRMED")
workflow_status: ("AI_GENERATED" | "SELF_CHECKED" | "CHANGES_REQUIRED" | "APPROVED")
linguistic_review_status: ("NOT_REVIEWED" | "PASSED" | "CHANGES_REQUIRED")
pedagogical_review_status: ("NOT_REVIEWED" | "PASSED" | "CHANGES_REQUIRED")
publication_authorized: boolean
/**
 * @minItems 1
 */
allowed_environments: ("PRIVATE_PROTOTYPE" | "EDUCATIONAL_INTERNAL" | "PUBLIC_DISTRIBUTION")[]
content_version: number
contract_version: "1.3.0"
/**
 * @minItems 1
 */
source_ids: string[]
prerequisite_ids: string[]
created_at: string
updated_at: string
created_by: string
reviewed_by?: string
review_notes?: string[]
}
export interface ExampleSentence {
id: string
ja: string
reading_kana: string
pt: string
notes_pt?: string
audio_asset_id?: string
/**
 * @minItems 1
 */
source_ids: string[]
}
export type VocabularyItem = (BaseContentProperties & {
content_type?: "VOCABULARY"
written_form: string
reading_kana: string
romaji?: string
/**
 * @minItems 1
 */
meanings_pt: string[]
part_of_speech: ("NOUN" | "VERB" | "I_ADJECTIVE" | "NA_ADJECTIVE" | "ADVERB" | "PARTICLE" | "PRONOUN" | "COUNTER" | "CONJUNCTION" | "EXPRESSION" | "AUXILIARY")
verb_class?: ("GODAN" | "ICHIDAN" | "IRREGULAR")
usage_notes?: string
audio_asset_id?: string
kanji_ids: string[]
examples: ExampleSentence[]
})
export type KanjiItem = (BaseContentProperties & {
content_type?: "KANJI"
character: string
/**
 * @minItems 1
 */
meanings_pt: string[]
on_readings: string[]
kun_readings: string[]
stroke_count?: number
/**
 * @minItems 1
 */
word_examples: {
vocabulary_id: string
written_form: string
reading_kana: string
meaning_pt: string
reading_type: ("ON" | "KUN" | "SPECIAL")
okurigana?: string
}[]
})
export type KanaItem = (BaseContentProperties & {
content_type?: "KANA"
character: string
script: ("HIRAGANA" | "KATAKANA")
kind: ("BASIC" | "DAKUTEN" | "HANDAKUTEN" | "YOON" | "SOKUON" | "LONG_VOWEL" | "SYLLABIC_N")
sound_reference_pt: string
romaji_reference?: string
audio_asset_id?: string
stroke_count?: number
minimal_pairs: {
word_a: string
word_b: string
meaning_a_pt: string
meaning_b_pt: string
contrast: ("SOKUON" | "LONG_VOWEL" | "DAKUTEN" | "YOON" | "SYLLABIC_N" | "PITCH_NOT_GRADED")
audio_a_id?: string
audio_b_id?: string
}[]
})
export type LessonItem = (BaseContentProperties & {
content_type?: "LESSON"
module_code: string
sequence: number
/**
 * @minItems 1
 */
learning_objectives_pt: string[]
estimated_minutes: number
content_item_ids: string[]
exercise_ids: string[]
is_transition_content?: boolean
})
export type TextItem = (BaseContentProperties & {
content_type?: "TEXT"
text_ja: string
reading_kana: string
translation_pt: string
character_count: number
difficulty_band: ("SENTENCE" | "DIALOGUE" | "SHORT_80" | "MEDIUM_250" | "NOTICE_250")
audio_asset_id?: string
questions: {
id: string
question_pt: string
/**
 * @minItems 2
 */
options: {
id: string
text: string
}[]
correct_option_id: string
explanation_pt: string
}[]
})
export type AudioAsset = (BaseContentProperties & {
content_type?: "AUDIO"
storage_uri: string
duration_ms: number
language: "ja-JP"
speaker_description: string
recording_type: ("NATIVE" | "TEACHER" | "TTS")
speed_label: ("NATURAL" | "SLOW")
script_ja: string
script_kana: string
translation_pt: string
})
export type ExerciseDefinition = (BaseContentProperties & {
content_type?: "EXERCISE"
lesson_id: string
exercise_type: ("KANA_RECOGNITION" | "KANJI_READING" | "VOCABULARY_CONTEXT" | "PARTICLE_CLOZE" | "GRAMMAR_SELECTION" | "SENTENCE_ORDERING" | "JP_PRODUCTION" | "JP_COMPREHENSION" | "LISTENING_CHOICE" | "LISTENING_RESPONSE" | "TEXT_INFORMATION_RETRIEVAL" | "FREE_RESPONSE")
prompt_direction: ("KANJI_TO_READING" | "KANJI_TO_MEANING" | "MEANING_TO_JP" | "AUDIO_TO_MEANING" | "AUDIO_TO_WRITING" | "JP_TO_PT" | "CONTEXT_TO_JP" | "JP_TRANSFORM")
prompt_pt?: string
prompt_ja?: string
context_pt?: string
target_skill: ("KANA" | "KANJI_RECOGNITION" | "READING" | "MEANING" | "GRAMMAR" | "PRODUCTION" | "LISTENING")
target_content_ids: string[]
/**
 * @minItems 1
 */
input_modes: ("IME_JAPANESE" | "MULTIPLE_CHOICE" | "TOKEN_ORDER" | "TEXT_LATIN_ALLOWED")[]
canonical_answer: string
canonical_reading_kana?: string
answer_policy?: AnswerPolicy
/**
 * @minItems 2
 */
options?: {
id: string
text: string
is_correct: boolean
}[]
/**
 * @minItems 2
 */
order_tokens?: string[]
audio_asset_id?: string
text_id?: string
hints_pt: string[]
max_audio_replays?: number
})
export type AnswerPolicy = {
answer_policy_version: string
target_feature_ids: string[]
required_feature_ids: string[]
optional_feature_ids: string[]
target_slots: TargetSlot[]
accepted_variants: AcceptedVariant[]
forbidden_variants: string[]
orthography_mode: ("STRICT" | "TEACHING_FLEXIBLE" | "READING_ONLY")
punctuation_mode: ("OPTIONAL" | "STRICT" | "IGNORE_TERMINAL")
allowed_terminal_punctuation: ("。" | "？" | "！")[]
spacing_mode: ("IGNORE" | "PRESERVE_NORMALIZED")
/**
 * @minItems 1
 */
allowed_scripts: ("HIRAGANA" | "KATAKANA" | "KANJI" | "DIGITS" | "LATIN_PROPER")[]
/**
 * @minItems 1
 */
allowed_latin_tokens?: string[]
register: ("STANDARD_POLITE" | "PLAIN" | "CASUAL" | "CONTEXTUAL")
allow_llm_semantic_fallback: boolean
rubric: {
rubric_type: ("PRODUCTION_RUBRIC" | "RECOGNITION_RUBRIC" | "MULTIPLE_CHOICE_RUBRIC" | "FREE_RESPONSE_RUBRIC")
meaning_weight: number
target_grammar_weight: number
general_grammar_weight: number
orthography_weight: number
}
}
export type TargetSlot = {
slot_id: string
role: ("TOPIC_PARTICLE" | "SUBJECT_PARTICLE" | "OBJECT_PARTICLE" | "TIME_PARTICLE" | "DESTINATION_PARTICLE" | "LOCATION_ACTION_PARTICLE" | "COMPANION_PARTICLE" | "POSSESSIVE_PARTICLE" | "VERB_CONJUGATION" | "ADJECTIVE_CONJUGATION" | "CUSTOM_GRAMMAR_SLOT")
/**
 * @minItems 1
 */
expected: string[]
expected_kana?: string[]
forbidden?: string[]
required: boolean
preceding_anchor?: string
preceding_anchor_kana?: string
following_anchor?: string
following_anchor_kana?: string
target_lemma?: string
validation_mode: ("MORPHOLOGICAL" | "EXACT_TOKEN" | "INFLECTION")
ambiguity_policy: ("NEEDS_REVIEW" | "FAIL_TARGET")
}
export type AcceptedVariant = {
variant_id: string
text?: string
condition_pt: string
acceptance_condition: {
rule_type: ("OPTIONAL_TOPIC_OMISSION" | "KANA_BEFORE_KANJI_TAUGHT" | "KATAKANA_AS_HIRAGANA" | "POLITE_VARIANT" | "EXPLICIT_ALIAS")
feature_id?: string
/**
 * @minItems 1
 */
requires_kanji_not_yet_taught?: string[]
/**
 * @minItems 1
 */
allowed_for_skills?: ("KANA" | "KANJI_RECOGNITION" | "READING" | "MEANING" | "GRAMMAR" | "PRODUCTION" | "LISTENING")[]
}
target_score_effect: ("FULL" | "PARTIAL")
authored_by: string
approved_by?: string
}
export interface LearnerExerciseDTO {
exercise_id: string
content_version: number
lesson_id: string
exercise_type: ("KANA_RECOGNITION" | "KANJI_READING" | "VOCABULARY_CONTEXT" | "PARTICLE_CLOZE" | "GRAMMAR_SELECTION" | "SENTENCE_ORDERING" | "JP_PRODUCTION" | "JP_COMPREHENSION" | "LISTENING_CHOICE" | "LISTENING_RESPONSE" | "TEXT_INFORMATION_RETRIEVAL" | "FREE_RESPONSE")
prompt_direction: ("KANJI_TO_READING" | "KANJI_TO_MEANING" | "MEANING_TO_JP" | "AUDIO_TO_MEANING" | "AUDIO_TO_WRITING" | "JP_TO_PT" | "CONTEXT_TO_JP" | "JP_TRANSFORM")
prompt_pt?: string
prompt_ja?: string
context_pt?: string
target_skill: ("KANA" | "KANJI_RECOGNITION" | "READING" | "MEANING" | "GRAMMAR" | "PRODUCTION" | "LISTENING")
/**
 * @minItems 1
 */
allowed_input_modes: ("IME_JAPANESE" | "MULTIPLE_CHOICE" | "TOKEN_ORDER" | "TEXT_LATIN_ALLOWED")[]
allow_romaji_hint: boolean
/**
 * @minItems 2
 */
options?: {
id: string
text: string
}[]
/**
 * @minItems 2
 */
shuffled_tokens?: string[]
audio?: LearnerAudioDTO
text?: LearnerTextDTO
total_hints_available: number
review_badge: ("REVIEWED" | "NOT_REVIEWED")
}
export interface LearnerAudioDTO {
audio_id: string
content_version: number
audio_url: string
duration_ms: number
speed_label: ("NATURAL" | "SLOW")
recording_type: ("NATIVE" | "TEACHER" | "TTS")
max_replays?: number
}
export interface LearnerTextDTO {
text_id: string
content_version: number
text_ja: string
character_count: number
difficulty_band: ("SENTENCE" | "DIALOGUE" | "SHORT_80" | "MEDIUM_250" | "NOTICE_250")
audio_url?: string
questions: {
id: string
question_pt: string
/**
 * @minItems 2
 */
options: {
id: string
text: string
}[]
}[]
}
export type CorrectionRequest = ({
attempt_id: string
exercise_session_id: string
exercise_id: string
content_version: number
client_submitted_at: string
input_mode: "IME_JAPANESE"
raw_input: string
composition_completed: boolean
} | {
attempt_id: string
exercise_session_id: string
exercise_id: string
content_version: number
client_submitted_at: string
input_mode: "MULTIPLE_CHOICE"
selected_option_id: string
} | {
attempt_id: string
exercise_session_id: string
exercise_id: string
content_version: number
client_submitted_at: string
input_mode: "TOKEN_ORDER"
/**
 * @minItems 1
 */
ordered_tokens: string[]
} | {
attempt_id: string
exercise_session_id: string
exercise_id: string
content_version: number
client_submitted_at: string
input_mode: "TEXT_LATIN_ALLOWED"
raw_input: string
})
export type CorrectionResult = {
attempt_id: string
exercise_id: string
content_version: number
answer_policy_version: string
contract_version: "1.3.0"
normalization_profile: "jp-norm-v1.2.0"
analyzer_profile: string
unicode_version: string
server_evaluated_at: string
raw_input: string
normalized_input: string
canonical_answer: string
accepted_variant_id?: string
feedback_pt?: string
is_correct: boolean
result_code: ("EXACT_MATCH" | "VALID_VARIANT" | "PARTICLE_ERROR" | "PARTICLE_OMITTED" | "CONJUGATION_ERROR" | "LEXICAL_ERROR" | "ORTHOGRAPHY_ERROR" | "READING_ERROR" | "WORD_ORDER_ERROR" | "CONTEXT_MISMATCH" | "OUT_OF_SCOPE_FORM" | "TYPO_ONLY" | "INCOMPLETE" | "NEEDS_REVIEW")
slot_results: SlotEvaluationResult[]
target_score: number
overall_score: number
errors: CorrectionErrorDetail[]
confidence: number
requires_human_review: boolean
srs_eligible: boolean
suggested_srs_rating?: ("AGAIN" | "HARD" | "GOOD")
srs_skill_type: ("KANA" | "KANJI_RECOGNITION" | "READING" | "MEANING" | "GRAMMAR" | "PRODUCTION" | "LISTENING")
server_recorded_hints_count: number
}
export type SlotEvaluationResult = {
slot_id: string
role: ("TOPIC_PARTICLE" | "SUBJECT_PARTICLE" | "OBJECT_PARTICLE" | "TIME_PARTICLE" | "DESTINATION_PARTICLE" | "LOCATION_ACTION_PARTICLE" | "COMPANION_PARTICLE" | "POSSESSIVE_PARTICLE" | "VERB_CONJUGATION" | "ADJECTIVE_CONJUGATION" | "CUSTOM_GRAMMAR_SLOT")
status: ("PASSED" | "PARTICLE_OMITTED" | "PARTICLE_ERROR" | "CONJUGATION_ERROR" | "AMBIGUOUS_ANCHOR" | "UNMATCHED_STRUCTURE" | "SKIPPED_OPTIONAL")
required: boolean
found_text?: string
/**
 * @minItems 1
 */
expected_texts: string[]
token_start_index?: number
token_end_index?: number
analysis_fallback: boolean
}
export interface CorrectionErrorDetail {
span: string
start_offset: number
end_offset: number
error_type: ("EXACT_MATCH" | "VALID_VARIANT" | "PARTICLE_ERROR" | "PARTICLE_OMITTED" | "CONJUGATION_ERROR" | "LEXICAL_ERROR" | "ORTHOGRAPHY_ERROR" | "READING_ERROR" | "WORD_ORDER_ERROR" | "CONTEXT_MISMATCH" | "OUT_OF_SCOPE_FORM" | "TYPO_ONLY" | "INCOMPLETE" | "NEEDS_REVIEW")
expected?: string
slot_id?: string
explanation_pt: string
}
export interface LearnerAttempt {
id: string
learner_id: string
exercise_id: string
content_version: number
answer_policy_version: string
contract_version: "1.3.0"
normalization_profile: "jp-norm-v1.2.0"
analyzer_profile: string
request: CorrectionRequest
result: CorrectionResult
created_at: string
}
export interface HintLogEntry {
id: string
learner_id: string
exercise_session_id: string
exercise_id: string
hint_index: number
opened_at: string
}
export interface SrsCard {
id: string
learner_id: string
content_item_id: string
skill_type: ("KANA" | "KANJI_RECOGNITION" | "READING" | "MEANING" | "GRAMMAR" | "PRODUCTION" | "LISTENING")
prompt_direction: ("KANJI_TO_READING" | "KANJI_TO_MEANING" | "MEANING_TO_JP" | "AUDIO_TO_MEANING" | "AUDIO_TO_WRITING" | "JP_TO_PT" | "CONTEXT_TO_JP" | "JP_TRANSFORM")
scheduler: "FSRS"
scheduler_version: "ts-fsrs@6.0.1/FSRS-6"
desired_retention: number
due_at: string
stability: number
difficulty: number
elapsed_days: number
scheduled_days: number
learning_steps: number
reps: number
lapses: number
state: ("NEW" | "LEARNING" | "REVIEW" | "RELEARNING")
last_reviewed_at?: string
}
export type SrsReview = {
id: string
card_id: string
attempt_id?: string
reviewed_at: string
rating: ("AGAIN" | "HARD" | "GOOD" | "EASY")
rating_source: ("SERVER_SUGGESTED" | "LEARNER_SELF")
response_time_ms: number
server_hints_used_count: number
was_answer_revealed: boolean
input_error_override: boolean
result_code?: ("EXACT_MATCH" | "VALID_VARIANT" | "PARTICLE_ERROR" | "PARTICLE_OMITTED" | "CONJUGATION_ERROR" | "LEXICAL_ERROR" | "ORTHOGRAPHY_ERROR" | "READING_ERROR" | "WORD_ORDER_ERROR" | "CONTEXT_MISMATCH" | "OUT_OF_SCOPE_FORM" | "TYPO_ONLY" | "INCOMPLETE" | "NEEDS_REVIEW")
state_before: ("NEW" | "LEARNING" | "REVIEW" | "RELEARNING")
state_after: ("NEW" | "LEARNING" | "REVIEW" | "RELEARNING")
scheduled_due_at: string
}
export type ExamDefinition = (BaseContentProperties & {
content_type?: "EXAM"
exam_kind: ("MODULE_TEST" | "BLOCK_REVIEW" | "N5_PART_A" | "N5_PART_B" | "N5_PART_C" | "N5_MOCK" | "N4_MOCK" | "N3_MOCK" | "N2_MOCK")
module_code?: string
internal_pass_threshold: number
/**
 * @minItems 1
 */
sections: {
section_id: string
section_kind: ("KANA" | "VOCABULARY" | "GRAMMAR_READING" | "READING" | "LISTENING" | "PRODUCTION")
title_pt: string
time_limit_minutes: number
/**
 * @minItems 1
 */
exercise_ids: string[]
reported_separately: boolean
}[]
official_score_disclaimer_pt: string
})
export interface ExamResult {
id: string
exam_id: string
content_version: number
learner_id: string
started_at: string
finished_at: string
/**
 * @minItems 1
 */
section_results: {
section_id: string
section_kind: ("KANA" | "VOCABULARY" | "GRAMMAR_READING" | "READING" | "LISTENING" | "PRODUCTION")
raw_score: number
max_score: number
percent: number
passed_internal: boolean
time_used_seconds: number
}[]
overall_internal_percent: number
passed_internal: boolean
readiness_note_pt?: string
attempt_ids: string[]
}
export type SkillMastery = {
learner_id: string
skill_type: ("KANA" | "KANJI_RECOGNITION" | "READING" | "MEANING" | "GRAMMAR" | "PRODUCTION" | "LISTENING")
attempts: number
recent_accuracy: (number | null)
retention_estimate: (number | null)
mastery_index: (number | null)
status: ("INSUFFICIENT_DATA" | "LEARNING" | "CONSOLIDATING" | "MASTERED")
computed_at: string
}
export type TutorContext = {
learner_id: string
learner_scope: ("N5" | "N4" | "N3" | "N2" | "BASIC_SUPPORT")
environment: ("PRIVATE_PROTOTYPE" | "EDUCATIONAL_INTERNAL" | "PUBLIC_DISTRIBUTION")
mode: ("EXPLAIN" | "CORRECT" | "ROLEPLAY" | "REVIEW")
language: "pt-BR"
completed_lesson_ids: string[]
studied_grammar_ids: string[]
studied_vocabulary_ids: string[]
introduced_kanji_ids: string[]
mastered_kanji_ids: string[]
recent_error_codes: ("EXACT_MATCH" | "VALID_VARIANT" | "PARTICLE_ERROR" | "PARTICLE_OMITTED" | "CONJUGATION_ERROR" | "LEXICAL_ERROR" | "ORTHOGRAPHY_ERROR" | "READING_ERROR" | "WORD_ORDER_ERROR" | "CONTEXT_MISMATCH" | "OUT_OF_SCOPE_FORM" | "TYPO_ONLY" | "INCOMPLETE" | "NEEDS_REVIEW")[]
retrieval_filter: {
/**
 * @minItems 1
 */
allowed_workflow_statuses: ("AI_GENERATED" | "SELF_CHECKED" | "CHANGES_REQUIRED" | "APPROVED")[]
publication_authorized_required: boolean
/**
 * @minItems 1
 */
level_scope: ("N5" | "N4" | "N3" | "N2" | "BASIC_SUPPORT")[]
}
}
export type TutorResponse = {
intent: ("EXPLANATION" | "CORRECTION" | "PRACTICE" | "OUT_OF_SCOPE")
answer_pt: string
judgment?: ("EXACT_MATCH" | "VALID_VARIANT" | "PARTICLE_ERROR" | "PARTICLE_OMITTED" | "CONJUGATION_ERROR" | "LEXICAL_ERROR" | "ORTHOGRAPHY_ERROR" | "READING_ERROR" | "WORD_ORDER_ERROR" | "CONTEXT_MISMATCH" | "OUT_OF_SCOPE_FORM" | "TYPO_ONLY" | "INCOMPLETE" | "NEEDS_REVIEW")
corrected_japanese?: string
explanation_pt: string
grammar_status: ("APPROVED_CONTENT" | "UNREVIEWED_CONTENT" | "INSUFFICIENT_EVIDENCE")
scope_status: ("ALREADY_STUDIED" | "NEW_CONTENT" | "OUT_OF_SCOPE")
confidence: number
unreviewed_evidence: boolean
evidence_refs: {
content_item_id: string
content_version: number
title: string
workflow_status: ("AI_GENERATED" | "SELF_CHECKED" | "CHANGES_REQUIRED" | "APPROVED")
}[]
suggested_next_step: string
}
