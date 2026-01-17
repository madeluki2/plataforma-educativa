<template>
  <div class="form-group">
    <label v-if="label" :for="id">{{ label }}:</label>
    
    <input
      v-if="tipo !== 'textarea' && tipo !== 'select'"
      :id="id"
      :type="tipo"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :maxlength="maxlength"
      :min="min"
      :max="max"
      :accept="accept"
      @input="handleInput"
      @blur="handleBlur"
    />
    
    <textarea
      v-else-if="tipo === 'textarea'"
      :id="id"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :rows="rows"
      @input="handleInput"
      @blur="handleBlur"
    ></textarea>
    
    <select
      v-else-if="tipo === 'select'"
      :id="id"
      :value="modelValue"
      :required="required"
      :disabled="disabled"
      @change="handleInput"
      @blur="handleBlur"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option 
        v-for="option in options" 
        :key="option.value" 
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
    
    <div v-if="error" class="mensaje-error">{{ error }}</div>
    <div v-if="ayuda" class="texto-ayuda">{{ ayuda }}</div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  id: {
    type: String,
    required: true
  },
  tipo: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  required: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  },
  ayuda: {
    type: String,
    default: ''
  },
  maxlength: {
    type: Number,
    default: null
  },
  min: {
    type: [Number, String],
    default: null
  },
  max: {
    type: [Number, String],
    default: null
  },
  rows: {
    type: Number,
    default: 4
  },
  accept: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue', 'blur'])

function handleInput(event) {
  emit('update:modelValue', event.target.value)
}

function handleBlur(event) {
  emit('blur', event.target.value)
}
</script>

<style scoped>
.texto-ayuda {
  font-size: 0.85em;
  color: #666;
  margin-top: 5px;
}
</style>