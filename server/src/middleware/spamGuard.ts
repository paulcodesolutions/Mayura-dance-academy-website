import { NextFunction, Request, Response } from 'express';
import { env } from '../config/env';
import { AppError } from './errorHandler';

/**
 * Checks honeypot field (`website`) and optionally verifies Cloudflare Turnstile
 * or Google reCAPTCHA if the corresponding secret key is configured.
 */
export async function verifySpamProtection(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  const { website, captchaToken } = req.body as {
    website?: string;
    captchaToken?: string;
  };

  if (website && website.trim().length > 0) {
    return next(new AppError('Spam submission detected', 400));
  }

  if (env.turnstileSecretKey) {
    if (!captchaToken) {
      return next(new AppError('Please complete the verification challenge', 400));
    }
    const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: env.turnstileSecretKey,
        response: captchaToken,
      }),
    });
    const result = (await resp.json()) as { success?: boolean };
    if (!result.success) {
      return next(new AppError('Captcha verification failed', 400));
    }
  } else if (env.recaptchaSecretKey) {
    if (!captchaToken) {
      return next(new AppError('Please complete the reCAPTCHA challenge', 400));
    }
    const resp = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: env.recaptchaSecretKey,
        response: captchaToken,
      }),
    });
    const result = (await resp.json()) as { success?: boolean };
    if (!result.success) {
      return next(new AppError('reCAPTCHA verification failed', 400));
    }
  }

  next();
}
