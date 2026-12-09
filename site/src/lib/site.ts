/**
 * Facts the layout repeats on every page. Each is set here once, so changing
 * one is a one-line edit.
 */

/**
 * The public contact address. It moved from steven@okarthur.com to Steven's
 * Outlook address in December 2026, when the Google Workspace mailbox behind
 * okarthur.com was due to close. Every page reads it from here.
 */
export const CONTACT_EMAIL = 'stevenyule1@outlook.com';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/stevenyule';

/**
 * The 30-minute booking page on Calendly. A link out, not a form on the site,
 * so the decision of 14 July that contact is one named address still holds.
 * Calendly sees a visitor's name and email when they book, which is why the
 * privacy page names it. The slug is whatever Calendly holds, so if the event
 * is renamed there, change it here and nowhere else.
 */
export const BOOKING_URL =
	'https://calendly.com/stevenyule1/portfolio-integration-30-minutes-clone';
