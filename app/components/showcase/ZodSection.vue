<script setup lang="ts">
import { z } from 'zod'
import AppInput from '~/components/ui/AppInput.vue'
import AppButton from '~/components/ui/AppButton.vue'

const { $swal } = useNuxtApp()

const zodFormSchema = z.object({
  fullName: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Format email tidak valid'),
  age: z.coerce.number().min(18, 'Usia minimal 18 tahun').max(100, 'Usia maksimal 100 tahun')
})

interface FormState {
  fullName: string
  email: string
  age: string | number
}

const formData = reactive<FormState>({
  fullName: '',
  email: '',
  age: '20'
})
const formErrors = ref<Record<string, string>>({})
const formSuccess = ref(false)

const handleAgeInput = (val: string | number) => {
  // Sanitasi regex ASCII murni: hanya terima digit 0-9 (anti notasi e, +/-, atau non-angka)
  formData.age = String(val).replace(/\D/g, '')
}

const handleZodSubmit = () => {
  formErrors.value = {}
  formSuccess.value = false
  const parseResult = zodFormSchema.safeParse(formData)

  if (!parseResult.success) {
    const formatted = parseResult.error.format()
    if (formatted.fullName?._errors?.[0]) formErrors.value.fullName = formatted.fullName._errors[0]
    if (formatted.email?._errors?.[0]) formErrors.value.email = formatted.email._errors[0]
    if (formatted.age?._errors?.[0]) formErrors.value.age = formatted.age._errors[0]
  } else {
    formSuccess.value = true
    $swal?.fire({
      title: 'Validasi Zod Lolos!',
      text: `Data valid: ${JSON.stringify(parseResult.data)}`,
      icon: 'success',
      confirmButtonColor: '#198754'
    })
  }
}
</script>

<template>
  <section class="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-xs space-y-5">
    <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-3">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center font-bold text-sm">
          <Icon name="heroicons:shield-check-20-solid" class="w-5 h-5" />
        </div>
        <div>
          <h2 class="text-lg font-bold">7. Zod Form Validation (zod)</h2>
          <p class="text-xs text-slate-500">Validasi skema TypeScript yang aman & Accessible (WCAG 2.1 AA)</p>
        </div>
      </div>
      <span class="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700 font-mono text-slate-600 dark:text-slate-300">
        zod + AppInput
      </span>
    </div>

    <form class="grid grid-cols-1 md:grid-cols-3 gap-4" @submit.prevent="handleZodSubmit">
      <!-- Full Name Accessible Input -->
      <AppInput
        id="fullName"
        v-model="formData.fullName"
        name="fullName"
        label="Nama Lengkap (min 3 char)"
        placeholder="Misal: John Doe"
        :error="formErrors.fullName"
        required
      />

      <!-- Email Accessible Input -->
      <AppInput
        id="email"
        v-model="formData.email"
        name="email"
        type="email"
        label="Alamat Email"
        placeholder="nama@domain.com"
        :error="formErrors.email"
        required
      />

      <!-- Age Accessible Input (Anti type="number" mentah via regex digit ASCII) -->
      <AppInput
        id="age"
        :model-value="formData.age"
        name="age"
        type="text"
        inputmode="numeric"
        label="Usia (18 - 100 tahun)"
        placeholder="Misal: 25"
        :error="formErrors.age"
        required
        @update:model-value="handleAgeInput"
      />

      <!-- Submit Button -->
      <div class="md:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <span v-if="formSuccess" class="text-xs text-success font-semibold flex items-center gap-1">
          <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4" />
          Validasi Berhasil & Lolos Zod Schema!
        </span>
        <span v-else class="text-xs text-slate-400">Tekan tombol untuk menguji validator Zod</span>

        <AppButton
          type="submit"
          variant="primary"
          size="sm"
        >
          Uji Validasi Form (Zod)
        </AppButton>
      </div>
    </form>
  </section>
</template>
