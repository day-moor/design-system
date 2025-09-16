import type { Preview } from '@storybook/react';
import '@daymoor/tokens/dist/tokens.css';

const preview: Preview = {
  parameters: {
    backgrounds: { default: 'paper', values: [{ name: 'paper', value: '#f7f8fb' }, { name: 'harbor', value: '#0b2545' }] },
  },
};

export default preview;
