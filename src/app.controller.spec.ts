import { AppController } from './app.controller';
import { AppService } from './app.service';
import { imageFilenames } from './db.images';
import type { Response } from 'express';

describe('AppController', () => {
  const controller = new AppController({} as AppService);

  it('shows six featured works at home and every portrait once in the gallery', () => {
    const page = controller.root();
    expect(page.headSlug.title).toBe('index.head.title');
    expect(page.heroImage.name).toBe('Bowie.jpg');
    expect(page.featuredImages).toHaveLength(6);
    const { images } = controller.gallery();
    expect(images.slice(0, 6)).toEqual(page.featuredImages);
    expect(images.map((image) => image.name).sort()).toEqual(
      imageFilenames.map((image) => image.name).sort(),
    );
    for (const language of ['es', 'en'] as const) {
      expect(new Set(images.map((image) => image.alt[language])).size).toBe(
        images.length,
      );
    }
    expect(controller.root().featuredImages).toEqual(page.featuredImages);
  });

  it('waits for email delivery before returning success', async () => {
    let finishDelivery!: () => void;
    const delivery = new Promise<void>((resolve) => {
      finishDelivery = resolve;
    });
    const sendContactEmail = jest.fn().mockReturnValue(delivery);
    const contactController = new AppController({
      sendContactEmail,
    } as unknown as AppService);
    let completed = false;
    const result = contactController
      .contactProcess(
        {
          name: 'Customer',
          email: 'customer@example.com',
          type: 'Help me choose',
          body: '',
        },
        {} as Response,
      )
      .then((page) => {
        completed = true;
        return page;
      });
    await Promise.resolve();
    expect(completed).toBe(false);
    finishDelivery();
    expect(await result).toMatchObject({ success: true });
  });
});
