import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useAppStore } from '~/stores/app'

describe('Pinia App Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('harus memiliki state default yang benar', () => {
    const store = useAppStore()
    expect(store.appName).toBe('Nuxt Frontend Template')
    expect(store.counter).toBe(0)
    expect(store.isSidebarOpen).toBe(false)
  })

  it('harus mengoperasikan aksi increment, decrement, dan resetCounter', () => {
    const store = useAppStore()

    store.increment()
    expect(store.counter).toBe(1)
    expect(store.doubleCounter).toBe(2)

    store.increment()
    expect(store.counter).toBe(2)
    expect(store.doubleCounter).toBe(4)

    store.decrement()
    expect(store.counter).toBe(1)

    store.resetCounter()
    expect(store.counter).toBe(0)
    expect(store.doubleCounter).toBe(0)
  })

  it('harus mengoperasikan toggleSidebar', () => {
    const store = useAppStore()
    expect(store.isSidebarOpen).toBe(false)

    store.toggleSidebar()
    expect(store.isSidebarOpen).toBe(true)

    store.toggleSidebar()
    expect(store.isSidebarOpen).toBe(false)
  })
})
