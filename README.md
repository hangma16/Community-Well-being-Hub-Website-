# Community Wellbeing Hub (plain HTML / CSS / JS)

Plain HTML pages (index, services, events, book, news, contact) + styles.css + script.js. Open `index.html` in a browser, or host the folder anywhere (GitHub Pages works as-is). No build step.

## Booking confirmation email (EmailJS, free tier)
1. Sign up at https://www.emailjs.com
2. **Email Services** → Add service (e.g. Gmail) → copy the **Service ID**
3. **Email Templates** → Create template:
   - **To Email:** `{{to_email}}`
   - **Subject:** `Booking confirmed: {{event_title}} ({{booking_ref}})`
   - **Body:**
     ```
     Hi {{to_name}},

     You are booked in for {{event_title}}.
     When: {{event_date}}, {{event_time}}
     Where: {{event_place}}
     Places: {{guests}}
     Reference: {{booking_ref}}
     Notes: {{notes}}

     Community Wellbeing Hub
     {{hub_address}} · {{hub_phone}} · {{hub_email}}
     ```
   Copy the **Template ID**.
4. **Account → General** → copy the **Public Key**
5. Paste the three values into `EMAILJS` at the top of `script.js`.

If the keys are blank or sending fails, the booking still completes and the page tells the user to note their reference.
