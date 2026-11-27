# Frontend UI Design System — Coy

Design the frontend using a distinctive, playful, modern dating/social-app aesthetic. The UI should be minimal, spacious, youthful, and polished, with a strong contrast between white backgrounds, near-black typography, pastel surfaces, and vibrant pink accents.

The design should feel like a professionally designed consumer mobile app rather than a generic web dashboard.

## 1. Color System

Use the following color palette consistently throughout the entire application:

| Purpose | Color |
|---|---|
| Main background | `#FFFFFF` |
| Primary text | `#17141F` |
| Primary accent pink | `#FF3783` |
| Secondary surface | `#F5F2F8` |
| Lavender highlight | `#E7DFFF` |
| Muted text | `#716D7D` |
| Light pink | `#FFE3ED` |
| Light blue | `#D8ECFF` |
| Light peach | `#FFE2D1` |
| Divider | `#EAE6F0` |
| Destructive red | `#E73545` |

The app should primarily use white backgrounds. Pink is the main brand color and should be used selectively for primary actions, selected navigation items, active toggles, badges, and important visual highlights.

Do not use gradients. Do not introduce unnecessary colors.

---

## 2. Brand Logo

The application logo should be positioned prominently at the top of pages.

The logo style consists of:

- Lowercase lettering.
- Thick, bold, rounded typography.
- Near-black color.
- A small bright-pink circular dot immediately after the word.
- Simple, compact appearance.

The logo should not be oversized. It should act as a subtle brand identity element at the top of the interface.

---

## 3. Typography

Use a modern geometric sans-serif font such as **Inter, Manrope, or Plus Jakarta Sans**.

The typography should be bold, rounded, and highly readable.

### Typography hierarchy

- Page titles: 48–64px desktop, 36–48px mobile, font weight 800 or 900.
- Section headings: 28–36px, font weight 700–800.
- Card headings: 20–26px, font weight 700.
- Body text: 17–21px, font weight 400–500.
- Secondary information: 17–20px, muted gray-purple.
- Buttons: 18–22px, font weight 700.
- Navigation labels: 16–18px, bold.

Headings should have tight line spacing and a strong visual presence.

Avoid thin typography. The overall design should use a mixture of heavy headings and regular-weight secondary text.

---

## 4. Spacing and Layout

The interface should have generous whitespace.

Use a consistent spacing system based on approximately:

- 8px: small spacing.
- 12px: compact spacing.
- 16px: standard spacing.
- 24px: card internal spacing.
- 32px: section spacing.
- 48px: major section separation.
- 64px or more: separation between major content areas.

On mobile, use approximately 24px horizontal page padding.

Content should not touch the edges of the screen.

On desktop, constrain the content to a centered maximum-width container rather than allowing content to stretch excessively across the screen.

Avoid clutter and unnecessary UI elements.

---

## 5. Cards

Cards are an important component of the design.

### Standard cards

Use:

- Very light lavender-gray background: `#F5F2F8`.
- Rounded corners: 28–36px.
- No visible border in most cases.
- No heavy shadows.
- Internal padding of approximately 28–32px.
- Comfortable vertical spacing between cards.

Cards should feel soft, clean, and spacious.

The background should be subtly distinguishable from the white page without looking dark.

### Highlighted cards

For promotional or instructional cards:

- Use a pale lavender background such as `#E7DFFF`.
- Add a 2–3px near-black border.
- Use rounded corners of approximately 30–36px.
- Add a hard offset black shadow approximately 6–8px toward the bottom-right.
- Use bold, large headings.
- Separate the card's sections with a thin dark horizontal line where appropriate.

These highlighted cards should feel slightly playful and tactile, similar to sticker-like or illustrated UI elements.

---

## 6. Buttons

Buttons should have a unique visual identity rather than resembling default browser or Bootstrap buttons.

### Primary button

Use:

- Bright pink background `#FF3783`.
- Near-black text.
- 2–3px near-black border.
- Pill-shaped border radius: `999px`.
- Bold text.
- Generous horizontal padding.
- A hard offset dark shadow toward the bottom-right.

Example styling:

```css
.btn-primary {
    background-color: #FF3783;
    color: #17141F;
    border: 2.5px solid #17141F;
    border-radius: 999px;
    padding: 14px 28px;
    font-weight: 700;
    box-shadow: 5px 6px 0 #17141F;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
}
```

On hover, move the button slightly upward or change its appearance subtly.

On press:

```css
transform: translate(3px, 4px);
box-shadow: 2px 2px 0 #17141F;
```

### Secondary buttons

- White or light lavender background.
- Near-black outline.
- Pill-shaped.
- Bold typography.
- Minimal shadow.

### Circular action buttons

For actions such as adding a person or initiating an interaction:

- Circular shape.
- Pink background.
- Thick dark border.
- Bold icon.
- Hard offset shadow.

### Text buttons

Some actions should simply be text, such as "Change", "Remove", and "Copy".

These should be bold and often underlined. Use the dark text color for ordinary actions and red for destructive actions.

---

## 7. Bottom Navigation

Use a fixed bottom navigation bar on mobile.

The navigation bar should:

- Have a pure white background.
- Have a thin 2–3px near-black border along the top.
- Span the entire width of the screen.
- Contain three equally spaced navigation items.
- Each item consists of an outline icon above a text label.

Inactive navigation items:

- Muted gray-purple icon.
- Muted gray-purple label.
- No background.

Active navigation item:

- Bright pink pill-shaped background around the icon.
- Near-black border.
- Hard offset black shadow toward the bottom-right.
- Near-black icon.
- Near-black bold label.

The selected pill should be compact and should surround the icon rather than the entire navigation column.

Navigation labels remain underneath the icon/pill.

Use simple outline icons such as home, chat/message, and user/profile. Use Lucide icons with consistent stroke width.

The navigation bar must be fixed to the bottom, with appropriate safe-area padding and enough bottom padding in the page content so that content is never hidden behind it.

---

## 8. Profile and Settings Screens

Profile and settings pages should use large page headings and vertically stacked rounded cards.

Each settings card should have:

- Light lavender-gray background.
- Approximately 30px corner radius.
- 24–32px internal padding.
- A bold title.
- Muted secondary information beneath the title.
- Actions aligned to the right where applicable.

Examples of settings sections:

- Name.
- Phone number.
- Email.
- Notifications.
- Invite link.
- Blocked users.

Use a clean two-column arrangement inside each card when an action is present:

Left:
- Label/title.
- Secondary information.

Right:
- Action text or toggle.

For example, "First name" appears in bold with the person's name below it, while "Change" appears on the right in bold, underlined text.

The settings screen should not look like a traditional form. It should look like a collection of clean, spacious information cards.

### Notification toggle

The enabled toggle should:

- Have a bright pink track.
- Have a white circular thumb.
- Be horizontally oriented.
- Have a fully rounded shape.

Disabled state should use a neutral muted background.

---

## 9. Home Screen

The home screen should be visually engaging but not crowded.

Use the following visual structure:

1. Logo at the top.
2. A large, prominent promotional/instructional card.
3. A large heading introducing the main content section.
4. A list of users or relevant items.
5. Additional action rows.
6. An optional instructional card near the bottom.

### Promotional card

Use a card with:

- Pale lavender background.
- Near-black border.
- Hard offset dark shadow.
- Large bold heading.
- Multiple numbered steps.

Each numbered step should have a small circular pastel badge containing a number.

Use different soft pastel backgrounds for the numbered badges, such as lavender, peach, and pink.

Place the main action button inside the card, preferably aligned toward the bottom-right when the layout allows.

The card should feel playful and slightly comic/sticker-inspired while remaining clean and professional.

---

## 10. List Design

For user lists, chat lists, contacts, or similar content:

Use a horizontal row containing:

### Left section
- Circular avatar.
- Avatar background in a soft pastel color.
- Initial in bold near-black text.
- Small badge overlapping the bottom of the avatar.

### Middle section
- Name in bold, approximately 22–26px.
- Secondary information below in muted gray-purple.
- Optional third line for notes or status.

### Right section
- Small circular action buttons where necessary.
- White background.
- Soft shadow.
- Icons in near-black.
- Small bright-pink notification dots when needed.

Separate rows using thin lavender-gray horizontal dividers.

Rows should have generous vertical padding. Avoid dense table layouts.

---

## 11. Avatar Styling

Use circular avatars.

If profile images are unavailable:

- Display the person's first initial.
- Use a pastel background.
- Use bold near-black text.
- Use approximately 80–100px avatar size for prominent lists.
- Use smaller sizes for chat lists.

Pastel avatar colors should be selected from:

- Light blue.
- Pale lavender.
- Light pink.
- Pale peach.

Use a small pill badge overlapping the avatar near its bottom edge.

Badge style:

- White background.
- Fully rounded.
- Bold near-black text.
- Subtle gray shadow.
- Small pink dot at the end of the text.

---

## 12. Chat Screen

The chat page should have a minimal layout.

At the top:

- Brand logo.
- Large page title.
- Horizontal pill filters if required.

### Filter pills

Examples include All, Matches, Admirers, and Crushes.

Inactive pills:

- Light lavender-gray background.
- No heavy border.
- Bold near-black text.
- Fully rounded shape.

Active pill:

- Pale pink background.
- Near-black border.
- Hard offset black shadow.
- Bold text.

Chat rows should be clean and spacious.

Each row should contain:

- Pastel circular avatar.
- Small category badge.
- Bold name.
- Preview of the last message or status in muted text.
- Timestamp aligned to the right when appropriate.

Use a muted uppercase label for grouping sections, such as "START A CHAT", with bold typography and letter spacing.

---

## 13. Inputs and Forms

All input elements should use the same visual language.

Input fields:

- Light lavender-gray background.
- No harsh default browser border.
- Rounded corners, approximately 16–24px.
- Generous padding.
- Dark text.
- Muted placeholders.
- Comfortable height.

Focus state:

- Subtle pink outline or border.
- No bright blue browser-default focus ring.

Use custom styling for:

- Search fields.
- Text inputs.
- Textareas.
- Checkboxes.
- Radio buttons.
- Select menus.
- Toggles.

Forms should feel integrated into the app rather than generic HTML forms.

---

## 14. Shadows

Use two different shadow styles.

### Hard shadows

For important interactive elements:

```css
box-shadow: 5px 6px 0 #17141F;
```

Use hard shadows on:

- Primary buttons.
- Selected navigation items.
- Highlighted cards.
- Selected filter pills.
- Certain circular actions.

### Soft shadows

For floating elements:

```css
box-shadow: 0 3px 10px rgba(23, 20, 31, 0.12);
```

Use soft shadows on:

- Small avatar badges.
- Floating circular buttons.
- Small overlays.
- Dropdowns.

Do not apply shadows to everything.

---

## 15. Borders

The primary border color is near-black `#17141F`.

Use borders selectively:

- Primary buttons: 2–3px.
- Highlighted cards: 2–3px.
- Selected filter pills: 2–3px.
- Active navigation pill: 2–3px.
- Navigation separator: approximately 2px.

Most standard cards should have no border.

---

## 16. Responsive Behavior

Mobile is the primary design target.

### Mobile

- Full-width stacked layout.
- Approximately 20–24px horizontal padding.
- Large touch targets.
- Bottom navigation.
- Rounded cards.
- No horizontal scrolling.
- Proper spacing above the bottom navigation.

### Desktop

- Centered content.
- Maximum content width approximately 850–1100px depending on page.
- Preserve whitespace.
- Do not stretch cards unnecessarily.
- Adapt list layouts naturally.
- Keep the same colors, typography, button styling, and component identity.

The desktop UI should still feel like the same mobile-first consumer application, not a completely different dashboard.

---

## 17. Interaction Styling

Use subtle interaction feedback.

Buttons:
- Hover: slight movement or shadow adjustment.
- Active: move toward the shadow.
- Smooth transition.

Cards:
- Only interactive cards should receive hover effects.
- Keep effects subtle.

Navigation:
- Smoothly transition active states.

Toggles:
- Smooth thumb movement.

Filter pills:
- Smooth background and border transitions.

Avoid excessive animations, glowing effects, gradients, glassmorphism, or complex transitions.

---

## 18. Avoid These Design Patterns

Do not use:

- Generic SaaS dashboards.
- Dark mode as the default.
- Blue as the primary accent.
- Gradients.
- Glassmorphism.
- Excessive shadows.
- Excessive borders.
- Tiny text.
- Dense tables for user-oriented content.
- Square buttons.
- Default Bootstrap components without customization.
- Generic corporate UI styling.
- Excessive decorative icons.
- Overly complex layouts.
- Excessive use of cards when simple whitespace would be better.

---

## 19. Overall Visual Identity

The final UI should consistently communicate the following:

- White, spacious canvas.
- Large bold near-black typography.
- Bright pink accent color.
- Soft lavender-gray surfaces.
- Pastel circular avatars.
- Rounded pill-shaped controls.
- Thick dark outlines on important components.
- Playful hard-offset shadows.
- Minimal outline icons.
- Clean, spacious lists.
- Modern, youthful, slightly playful consumer-product aesthetic.

Build the entire frontend around this design system. All pages, components, forms, dialogs, navigation, loading states, empty states, and interactions should use the same design language.

Do not style each page independently. Create reusable global design tokens and reusable UI components first, then use them consistently throughout the application.