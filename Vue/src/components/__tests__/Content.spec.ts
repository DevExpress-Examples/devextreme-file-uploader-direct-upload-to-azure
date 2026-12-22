import {
  describe, it, expect, vi,
} from 'vitest';

import { mount } from '@vue/test-utils';
import Content from '../HomeContent.vue';

vi.stubGlobal('fetch', () => new Promise(() => {}));

describe('Content', () => {
  it('renders properly', () => {
    const wrapper = mount(Content, { props: { text: 'count' } });
    expect(wrapper.find('.dx-fileuploader').exists()).toBe(true);
  });
});
