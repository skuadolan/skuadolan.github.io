import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AppButton from '~/components/ui/AppButton.vue'

describe('AppButton Component', () => {
  it('harus merender teks default slot dengan benar', () => {
    const wrapper = mount(AppButton, {
      slots: {
        default: 'Simpan Perubahan'
      }
    })
    expect(wrapper.text()).toContain('Simpan Perubahan')
    expect(wrapper.find('button').attributes('type')).toBe('button')
  })

  it('harus mengaplikasikan class variant dan size yang sesuai', () => {
    const wrapper = mount(AppButton, {
      props: {
        variant: 'danger',
        size: 'sm'
      }
    })
    expect(wrapper.classes()).toContain('bg-danger')
    expect(wrapper.classes()).toContain('px-3')
  })

  it('harus memicu emit click ketika tombol ditekan', async () => {
    const wrapper = mount(AppButton)
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('harus disable tombol dan menampilkan spinner saat loading: true', async () => {
    const wrapper = mount(AppButton, {
      props: {
        loading: true
      }
    })
    const button = wrapper.find('button')
    expect(button.attributes('disabled')).toBeDefined()
    expect(wrapper.find('svg').exists()).toBe(true)
  })

  it('harus disable tombol saat props disabled: true', async () => {
    const wrapper = mount(AppButton, {
      props: {
        disabled: true
      }
    })
    const button = wrapper.find('button')
    expect(button.attributes('disabled')).toBeDefined()
  })
})
