# Project Design Documentation — ReTech Hub

## Tools and Techniques (AC 3.4)

The website was built using three core web technologies. HTML5 provides the structure and content of every page. CSS3 handles all visual styling, layout, and responsive design. Vanilla JavaScript powers the interactive features including the shopping cart, product filtering, search functionality, and form handling.

The code was written in Visual Studio Code, a free code editor with built-in support for HTML, CSS, and JavaScript. The Live Server extension was used during development to preview changes in the browser instantly without manually refreshing. Git was used for version control, allowing changes to be tracked and reverted if needed.

Two external services were integrated into the site. Firebase provides user authentication and a Firestore database for storing order data. EmailJS handles the contact form submissions and order confirmation emails without requiring a backend server. Both services have free tiers suitable for this project. The Phosphor Icons library was used for consistent, clean iconography throughout the navigation, footer, and content sections.

Google Fonts was used to import the Inter and Outfit typefaces. Inter is used for body text because of its high legibility at small sizes on screens. Outfit is used for headings to create a clear visual hierarchy between heading and body content.

## HTML Basics (AC 1.1)

HTML stands for HyperText Markup Language. It is the standard language used to create the structure of web pages. Every HTML document begins with a doctype declaration that tells the browser which version of HTML is being used. The document is then wrapped in an html element, which contains a head section for metadata and a body section for visible content.

HTML uses tags to define elements. Tags are written with angle brackets, and most come in pairs with an opening tag and a closing tag. For example, a paragraph is written as a p element with text between the opening and closing tags. Headings use h1 through h6 tags, with h1 being the most important. Links use the a tag with an href attribute pointing to the destination URL. Images use the self-closing img tag with src and alt attributes.

The ReTech Hub website uses semantic HTML5 elements including header, main, footer, section, and nav. These elements describe the purpose of the content rather than just its appearance, which improves accessibility for screen readers and helps search engines understand the page structure.

## How CSS Improves the Website (AC 1.4)

Without CSS, the website would display as plain black text on a white background with default browser styling. CSS transforms this into a professional, branded experience. The stylesheet defines a consistent colour palette using CSS custom properties, with deep charcoal for text, electric teal for accent elements, and off-white for backgrounds. This colour scheme creates a modern, trustworthy appearance that suits an electronics retailer.

CSS Grid and Flexbox are used for page layouts. The product grid uses CSS Grid with auto-fill and minmax values, which means the number of columns automatically adjusts based on screen width. This is more efficient than writing separate layouts for every screen size. Flexbox is used for simpler one-dimensional layouts like the navigation bar and button groups.

Media queries make the site responsive. At screen widths below 968 pixels, the desktop navigation is hidden and replaced with a hamburger menu. Below 480 pixels, multi-column layouts collapse to single columns. Typography uses the CSS clamp function for fluid scaling, so text sizes adjust smoothly between breakpoints rather than jumping abruptly.

CSS transitions and transforms handle all animations. Product cards lift upward on hover, the notification toast slides in from the right, and scroll reveal elements fade in as they enter the viewport. These effects run on the browser's GPU rather than the main JavaScript thread, so they feel smooth even on lower-powered devices.

## Design Evaluation (AC 2.3)

### Chosen Design: Clean-Tech-Minimal

The chosen design follows a clean, minimal aesthetic with a dark-and-teal colour scheme. The homepage features a large hero banner with a clear call-to-action, a trust badges section, and a featured products grid. Navigation uses a sticky header with a blur effect on scroll. Product cards have subtle hover animations. The overall look communicates professionalism, trust, and quality, which are essential for a refurbished electronics store where customers need confidence that the products are genuine and reliable.

### Alternative Design: Brutalist

The alternative considered was a brutalist design approach. This style uses bold, raw typography, thick visible borders, high-contrast colours, and unconventional layouts that deliberately break from traditional design rules. It has a striking visual impact and would differentiate the site from competitors.

### Evaluation and Justification

The brutalist design was rejected for several practical reasons. First, its unconventional layouts and raw aesthetic can confuse users who expect familiar navigation patterns on a shopping site. In e-commerce, usability directly affects sales, and anything that slows down the shopping flow is a problem. Second, brutalist design uses extreme contrast and large bold elements that can be difficult for users with visual impairments to navigate. Third, the raw, edgy appearance does not communicate the trust and reliability that customers need when buying refurbished electronics. Customers are already cautious about purchasing second-hand devices, so the design needs to reassure them rather than challenge them.

The clean-tech-minimal design was chosen because it prioritises clarity, trust, and ease of use. The muted colour palette with a single accent colour keeps the focus on the products. The generous whitespace makes content easy to scan. The consistent use of rounded corners, subtle shadows, and smooth transitions creates a polished, premium feel that positions refurbished devices as desirable rather than inferior. This approach directly supports the business goal of converting cautious browsers into confident buyers.

## Review and Testing (AC 3.2)

The website was tested against the original requirements to check whether each feature works correctly and whether the site matches the intended specification.

The homepage loads with the announcement bar, sticky navigation, hero banner, trust badges, featured products, category showcase, and newsletter signup. All sections render correctly and the scroll reveal animations trigger as elements enter the viewport. The newsletter form saves email addresses to local storage and displays a confirmation notification.

The shop page displays all 18 products on initial load with the "All" filter active. Clicking each category filter correctly shows only the relevant products and updates the result count. The sort dropdown reorders products by price or newness. The product page reads the ID from the URL and displays the correct device with all specifications including grade, storage, colour, battery health, and warranty. The add-to-cart button updates the cart count badge in the header and shows a slide-in notification.

The cart page lists all added items with images, details, and prices. Removing an item immediately updates the list and recalculates the totals. The checkout page validates shipping details, accepts promo codes, formats card numbers, detects card types, and creates an order object that is saved to local storage and optionally to Firestore. The contact form sends messages through EmailJS and displays success or error feedback. The account page allows registration, login, password reset, and profile updates through Firebase Authentication.

The site was tested on Chrome, Firefox, and Edge on desktop, and on Chrome for Android. Responsive behaviour was confirmed at desktop, tablet, and mobile breakpoints using browser developer tools.

## Improvements Based on Testing (AC 3.3)

During testing, three issues were identified and corrected to improve the effectiveness of the website.

The first issue was that the search page did not pre-populate the search input when arriving from a URL with a query parameter. Users clicking a search link from elsewhere on the site would see an empty search field. This was fixed by reading the URL query string on page load and setting the input value accordingly, then triggering the search automatically.

The second issue was that social proof notifications appeared too frequently on some page loads, which felt distracting rather than trustworthy. The interval was increased and a randomisation check was added so that notifications only appear roughly 25 percent of the time, making them feel more natural and less intrusive.

The third issue was related to the mobile hamburger menu. When the menu was open, the page behind it could still be scrolled, which created a confusing experience. A scroll lock was added by setting the body's overflow property to hidden when the menu is active, and removing it when the menu closes. This ensures the user's attention stays on the navigation overlay.
