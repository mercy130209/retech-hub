# Development Notes — ReTech Hub

## Purpose and Requirements (AC 2.1)

ReTech Hub is an e-commerce website that sells certified refurbished smartphones, tablets, and tech accessories. The purpose of the website is to give customers a reliable and affordable way to purchase second-hand devices that have been professionally restored. The site is designed primarily for budget-conscious consumers and environmentally aware shoppers who want quality technology without paying full retail price. A secondary audience is students and young professionals who need dependable devices at lower cost.

The website needed to include at least five linked pages covering core e-commerce functionality. It needed a homepage with featured products and trust-building content, a shop page where users can browse and filter products by category, individual product pages with full specifications, a shopping cart, and a checkout process. Beyond the shopping flow, the site also needed an about page explaining the company's mission, a contact page with a working form, a user account system with login and registration, and a search page. These requirements were driven by the need to create a realistic, functional online store rather than a static brochure-style website.

## Performance Factors (AC 4.1)

Several factors influence how well the website performs in terms of speed and user experience. The first and most important is file size. All the site's logic is contained in a single JavaScript file and a single CSS file, which means the browser only needs to make two requests for these resources rather than loading dozens of separate files. This reduces load time significantly compared to using a framework that bundles multiple modules.

Image loading also affects performance. The product images use onerror fallbacks so that if an image fails to load, a lightweight placeholder appears instead of a broken icon. This prevents layout shifts and keeps the page looking clean even on slow connections.

CSS transitions are used instead of JavaScript animations for hover effects, menu transitions, and scroll reveals. CSS transitions run on the browser's compositor thread rather than the main thread, so they do not block other scripts from executing. The scroll reveal feature uses the Intersection Observer API, which is far more efficient than listening to every scroll event because it only fires when an element actually enters the viewport.

The search functionality uses a debounce timer set to 300 milliseconds. This means the filtering logic only runs after the user stops typing, rather than on every single keystroke. Without this, rapid typing would cause the product list to re-render dozens of times in quick succession, which would make the interface feel sluggish.

## Security and Legal Constraints (AC 4.2)

The contact form sanitises all user inputs by stripping angle bracket characters before sending data to EmailJS. This is a basic defence against cross-site scripting attacks, where a malicious user could inject HTML or JavaScript code through a form field.

User authentication is handled entirely through Firebase Authentication, which manages password hashing, secure token storage, and login rate limiting. No passwords are ever stored or processed by the website's own code, which removes the risk of accidentally exposing credentials.

The website collects personal data through the contact form, newsletter signup, and account registration. Under UK GDPR regulations, this means the site would need a privacy policy explaining what data is collected, how it is used, and how users can request deletion of their data. For a production launch, cookie consent notices and a clear data retention policy would also be required. The site currently uses localStorage to store cart data and order history on the user's own device, which does not require consent since it is strictly necessary for the service to function. However, the newsletter email collection would need explicit opt-in consent with a clear explanation of how the email address will be used.
