import { Catch, NotFoundException } from '@nestjs/common';
import type { ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import type { Request, Response } from 'express';

@Catch(NotFoundException)
export class PageNotFoundFilter extends BaseExceptionFilter {
  catch(exception: NotFoundException, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();
    res.vary('Accept');
    if (
      !['GET', 'HEAD'].includes(req.method) ||
      !res.locals.lang ||
      req.accepts('html', 'json') !== 'html'
    ) {
      return super.catch(exception, host);
    }
    const lang = res.locals.lang;
    res.status(404).render('notFound', {
      notFound: true,
      lang: {
        ...lang,
        esUrl: new URL('/', lang.esUrl).href,
        enUrl: new URL('/', lang.enUrl).href,
      },
      headSlug: {
        title: 'notFound.head.title',
        description: 'notFound.description',
      },
    });
  }
}
