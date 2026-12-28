import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Query,
  Render,
  Res,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { featuredDrawings, galleryDrawings } from './db.images';
import { AppService } from './app.service';
import { getCommisionsPriceOptions } from './utils/utils.commisions';
import { ContactForm } from './types/ContactForm';
import {
  getContactFormContext,
  getContactFormData,
  validateFormData,
} from './utils/utils.contactForm';
import { RecaptchaGuard } from './guard.recaptcha';
import { ContactVerificationFilter } from './contact-verification.filter';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  root() {
    const headSlug = {
      title: 'index.head.title',
      description: 'index.head.description',
    };
    return {
      headSlug,
      heroImage: featuredDrawings[0],
      featuredImages: featuredDrawings,
      priceBoxes: getCommisionsPriceOptions(),
    };
  }

  @Get('/gallery')
  @Render('gallery')
  gallery() {
    return {
      headSlug: {
        title: 'gallery.head.title',
        description: 'gallery.head.description',
      },
      images: galleryDrawings,
      isGallery: true,
    };
  }

  @Get('/gallery/:slug')
  @Render('portrait')
  portrait(@Param('slug') slug: string) {
    const artwork = featuredDrawings.find((image) => image.slug === slug);
    if (!artwork) throw new NotFoundException();
    return {
      headSlug: {
        title: `portraits.${slug}.title`,
        description: `portraits.${slug}.story`,
      },
      artwork,
      isGallery: true,
      priceGroup: getCommisionsPriceOptions().find(
        (group) => group.subjects === artwork.subjects,
      ),
    };
  }

  @Get('/about')
  @Render('about')
  about() {
    const headSlug = {
      title: 'about.head.title',
      description: 'about.head.description',
    };
    return { headSlug, artwork: featuredDrawings[1] };
  }

  @Get('/faq')
  @Render('FAQ')
  FAQ() {
    const headSlug = {
      title: 'faq.head.title',
      description: 'faq.head.description',
    };
    return { headSlug };
  }

  @Get('/commission-portrait')
  @Render('commissions')
  commissionsPortrait() {
    const headSlug = {
      title: 'commissions.head.title',
      description: 'commissions.head.description',
    };
    const priceBoxes = getCommisionsPriceOptions();
    return { headSlug, priceBoxes };
  }

  @Get('/contact')
  @Render('contact')
  contact(@Query('option') option?: string) {
    return getContactFormContext(option);
  }

  @Post('/contact')
  @Render('contact')
  @UseGuards(RecaptchaGuard)
  @UseFilters(ContactVerificationFilter)
  async contactProcess(
    @Body() formData: ContactForm,
    @Res({ passthrough: true }) response: Response,
  ) {
    const data = getContactFormData(formData);
    const page = getContactFormContext(undefined, data);
    const errors = validateFormData(data);
    if (Object.keys(errors).length) return { ...page, errors };
    try {
      await this.appService.sendContactEmail(data);
      return { ...page, success: true };
    } catch {
      response.status(503);
      return { ...page, formError: 'contact.deliveryError' };
    }
  }
}
