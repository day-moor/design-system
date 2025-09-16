import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = { title: 'Actions/Button', component: Button, tags: ['autodocs'] };
export default meta;

export const Primary: StoryObj<typeof Button> = { args: { children: 'Track shipment' } };
export const Secondary: StoryObj<typeof Button> = { args: { children: 'Download BOL', variant: 'secondary' } };
export const Danger: StoryObj<typeof Button> = { args: { children: 'Cancel pickup', variant: 'danger' } };
