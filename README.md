# MEDIA VIBES STUDIO ONE

Creating Moments. Capturing Visions.  
Where Creativity Meets Excellence.

A responsive studio and creative academy website for MEDIA VIBES STUDIO ONE, Kampala, Uganda.

## Visit the website

- [Studio website](https://christevieishara4-star.github.io/mediavibesstudio/)
- [Manage videos, social profiles and classes](https://christevieishara4-star.github.io/mediavibesstudio/live-manager.html)
- [Payment link setup](https://christevieishara4-star.github.io/mediavibesstudio/payment-setup.html)
- [Message setup](https://christevieishara4-star.github.io/mediavibesstudio/message-setup.html)

## Automatic messages

The message setup page prepares EmailJS settings for booking enquiries and student access requests. Connect an email service in EmailJS and create an owner notification template addressed to `mediavibesstudio1@gmail.com`. Enter the service ID, template ID and public key on the setup page, then upload the downloaded settings file to GitHub. An optional second template can acknowledge access requests to the student using `{{email}}` as its recipient. The setup page lists the available template fields.

Until these settings are published, forms open an email draft for the visitor to send. Access requests are not authenticated student registrations. Never include passwords in messages.

## Update the website

1. Open the studio management page above.
2. Paste public video or live links, social profile links, and add class dates in Kampala time.
3. Select **Download settings**.
4. Open [GitHub upload](https://github.com/christevieishara4-star/mediavibesstudio/upload/main), upload the downloaded `site-config.js`, and select **Commit changes**.
5. Once GitHub Pages publishes the change, refresh the website. Class times appear in each visitor’s timezone.

The management page prepares a file on your device. Changes become public only after you commit the file to GitHub. Do not put passwords, private keys, or personal student records in this repository.

## What is included

- Studio information, services, packages, portfolio, booking enquiries, contact details and WhatsApp.
- Academy course guides, an automated learning guide, a sample student dashboard, and a live video area.
- Configurable video links for YouTube, TikTok, Instagram, Facebook and LinkedIn.
- Editable live timetable, countdown and local-time display.
- Payment enquiry form with UGX and estimated USD amounts.

## Current limits

This is a static GitHub Pages website. Student sign-in, approval emails, protected lessons, owner administration, automatic receipts and payment confirmation are not connected to a production backend. The student dashboard is a preview. Access and booking requests open an email draft for the visitor to send.

Payments require an approved provider account and a working hosted checkout link. The payment setup page can prepare public checkout links for upload. Mobile Money PINs and card details belong only on the provider’s checkout or the payer’s phone. The USD conversion is an estimate using a fixed rate of UGX 3,800 per USD.

Before accepting paid enrollments, connect a backend, an identity and email service, and provider-confirmed payments. Confirm the provider’s supported countries, payment methods and settlement destination directly with the provider.

## Local preview

Open `index.html` in a browser or serve this folder with a local static web server. No build step is required.

## Studio contact

- Email: [mediavibesstudio1@gmail.com](mailto:mediavibesstudio1@gmail.com)
- WhatsApp: [+256 769 142 297](https://wa.me/256769142297)
- Location: Kampala, Uganda


## Studio location and photos

The [location page](https://christevieishara4-star.github.io/mediavibesstudio/location.html) shows Kampala city and the studio logo. It does not claim an exact street address. Add the verified studio map link when the owner supplies it.

The homepage gallery currently displays the studio logo and business card. To publish original portfolio photos, upload the approved image files to the repository and add a figure for each inside the studio-gallery section of index.html. Use descriptive alternative text and captions. Only publish images with permission from their subjects and owners.
