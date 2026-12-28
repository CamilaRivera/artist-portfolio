import type { ContactForm } from '../types/ContactForm';
import { getCommisionsPriceOptions } from './utils.commisions';
import { translate } from '../app.internationalization';

export const getContactFormData = (formData: ContactForm): ContactForm =>
  Object.fromEntries(
    ['name', 'email', 'type', 'body'].map((key) => {
      const value = formData?.[key as keyof ContactForm];
      return [key, typeof value === 'string' ? value : ''];
    }),
  );

export const validateFormData = (formData: ContactForm) => {
  const errors: { [inputName: string]: string } = {};
  if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'contactForm.errors.email';
  }
  if (!formData.name || !formData.name.trim()) {
    errors.name = 'contactForm.errors.name';
  }
  if (!formData.type || !formData.type.trim()) {
    errors.type = 'contactForm.errors.type';
  }
  return errors;
};

export const getContactFormContext = (
  option?: unknown,
  submitted?: ContactForm,
) => {
  const headSlug = {
    title: 'contact.head.title',
    description: 'contact.head.description',
  };
  const priceBoxes = getCommisionsPriceOptions();
  const help = translate('contactForm.inputs.helpOption');
  const custom = translate('contactForm.inputs.otherOption');
  const options = [
    ...priceBoxes.flatMap((group) =>
      group.sizes.map(({ id, label, shortLabel, amount }) => ({
        id,
        value: label,
        label: shortLabel,
        summary: `${translate('contact.price')} ${amount}`,
      })),
    ),
    {
      id: 'custom',
      value: custom,
      label: custom,
      summary: translate('contact.customHint'),
    },
    { id: '', value: help, label: help, summary: '' },
  ];
  const chosen = options.find((item) => item.id === option);
  const data = submitted
    ? getContactFormData(submitted)
    : { type: chosen?.value || help };
  // Preserve previously submitted descriptions, including existing form clients.
  if (data.type && !options.some((item) => item.value === data.type)) {
    options.unshift({
      id: '',
      value: data.type,
      label: data.type,
      summary: '',
    });
  }
  // Only the public ID may be shared across domains, never submitted text.
  const selectedOption = options.find((item) => item.value === data.type);
  return {
    headSlug,
    selectedOption,
    data,
    options: options.map((item) => ({
      ...item,
      selected: item.value === data.type,
    })),
  };
};
