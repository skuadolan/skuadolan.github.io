import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AppInput from '~/components/ui/AppInput.vue'

describe('AppInput Component', () => {
  it('harus menghubungkan label for dengan input id', () => {
    const wrapper = mount(AppInput, {
      props: {
        id: 'user-email',
        label: 'Alamat Email',
        name: 'email'
      }
    })
    const label = wrapper.find('label')
    const input = wrapper.find('input')

    expect(label.exists()).toBe(true)
    expect(label.attributes('for')).toBe('user-email')
    expect(input.attributes('id')).toBe('user-email')
    expect(label.text()).toContain('Alamat Email')
  })

  it('harus mengatur aria-invalid dan menampilkan pesan error saat props error aktif', () => {
    const wrapper = mount(AppInput, {
      props: {
        id: 'user-name',
        label: 'Nama Lengkap',
        error: 'Nama wajib diisi minimal 3 karakter'
      }
    })
    const input = wrapper.find('input')
    const errorP = wrapper.find('#user-name-error')

    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('aria-describedby')).toBe('user-name-error')
    expect(errorP.exists()).toBe(true)
    expect(errorP.text()).toContain('Nama wajib diisi minimal 3 karakter')
  })

  it('harus mendukung two-way data binding v-model', async () => {
    const wrapper = mount(AppInput, {
      props: {
        modelValue: 'Initial Value',
        'onUpdate:modelValue': (e: string | number) => wrapper.setProps({ modelValue: e })
      }
    })
    const input = wrapper.find('input')
    expect(input.element.value).toBe('Initial Value')

    await input.setValue('Updated Value')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['Updated Value'])
  })

  it('harus merender atribut inputmode dengan benar jika disediakan', () => {
    const wrapper = mount(AppInput, {
      props: {
        id: 'numeric-field',
        inputmode: 'numeric'
      }
    })
    const input = wrapper.find('input')
    expect(input.attributes('inputmode')).toBe('numeric')
  })
})
