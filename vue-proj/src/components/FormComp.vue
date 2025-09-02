<template>
  <div>
    <h1>Form Registration</h1>
    <form @submit.prevent="onSubmit">
      <div class="field">
        <input
          type="text"
          v-model="name"
          placeholder="Name"
          :class="{ 'error': errors.name }"
        />
        <span class="error-message">{{ errors.name }}</span>
      </div>

      <!-- Поле телефона с маской -->
      <div class="field">
        <input
          v-model="phone"
          v-maska="'+7 (###) ###-##-##'"
          placeholder="+7 (___) ___-__-__"
          :class="{ 'error': errors.phone }"
        />
        <span class="error-message">{{ errors.phone }}</span>
      </div>

      <!-- Поле email -->
      <div class="field">
        <input
          type="email"
          v-model="email"
          placeholder="Email"
          :class="{ 'error': errors.email }"
        />
        <span class="error-message">{{ errors.email }}</span>
      </div>

      <!-- Поле файла -->
      <div class="file-upload">
        <input 
          type="file" 
          @change="handleFileChange" 
          accept="image/*" 
          ref="fileInput"
        >
        <div v-if="imagePreview" class="image-preview">
          <img :src="imagePreview" alt="Preview">
          <button @click.prevent="removeImage" class="remove-btn">×</button>
        </div>
        <label v-else for="avatar" class="upload-label">
          Выберите изображение
        </label>
      </div>

      <!-- Поле пароля -->
      <div class="field">
        <input
          type="password"
          v-model="password"
          placeholder="Password (min 8 chars)"
          :class="{ 'error': errors.password }"
        />
        <span class="error-message">{{ errors.password }}</span>
      </div>
      <button type="submit" :class="{ active: isActive, 'bg-red': red }">
        Login
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useForm, useField } from 'vee-validate';
import { vMaska } from "maska/vue"
import { validationRules } from '@/helpers/validationHelpers';
import { useRouter } from 'vue-router'; // Добавляем импорт роутера

const router = useRouter(); // Получаем экземпляр роутера

const isActive = ref(false);
const red = ref(true);
const fileInput = ref(null);
const imagePreview = ref(null);

// Инициализация формы с автоматической валидацией
const { errors, handleSubmit } = useForm({
  validateOnBlur: true,
  validateOnChange: true,
  validateOnInput: true,
   validateOnInputDelay: 300 // Задержка 300мс
});

const { value: name } = useField('name', validationRules.name);
const { value: phone } = useField('phone', validationRules.phone);
const { value: email } = useField('email', validationRules.email);
const { value: password } = useField('password', validationRules.password);

// Обработка файла (без изменений)
const handleFileChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (event) => {
    imagePreview.value = event.target.result;
  };
  reader.readAsDataURL(file);
};

const removeImage = () => {
  imagePreview.value = null;
  fileInput.value.value = '';
};

// Отправка формы с обработкой ошибок
const onSubmit = handleSubmit(async (values) => {
  try {
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('phone', values.phone);
    formData.append('email', values.email);
    formData.append('password', values.password);
    
    if (fileInput.value?.files[0]) {
      formData.append('avatar', fileInput.value.files[0]);
    }

     console.log('Form data: (Передаем данные куда то)', Object.fromEntries(formData));
    // await fetch('/login', { method: 'POST', body: formData });
    
    // После успешной отправки перенаправляем на другую страницу
    router.push('/login'); // или любой другой путь
  } catch (error) {
    console.error('Form submission error:', error);
  }
});
</script>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 400px;
  margin: 0 auto;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

input.error {
  border-color: #ff4444;
}

.error-message {
  color: #ff4444;
  font-size: 12px;
  min-height: 18px;
}

.file-upload {
  position: relative;
  border: 2px dashed #ccc;
  padding: 20px;
  text-align: center;
  border-radius: 8px;
}

.upload-label {
  cursor: pointer;
}

input[type="file"] {
  position: absolute;
  opacity: 0;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  cursor: pointer;
}

.image-preview {
  position: relative;
  margin-top: 10px;
}

.image-preview img {
  max-width: 100%;
  max-height: 150px;
}

.remove-btn {
  position: absolute;
  top: -10px;
  right: -10px;
  background: red;
  color: white;
  border: none;
  border-radius: 50%;
  width: 25px;
  height: 25px;
  cursor: pointer;
}

.bg-red {
  padding: 10px 10px;
  background-color: red;
}
</style>