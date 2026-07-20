# ✈️ ChaloChale - Premium Travel & Tourism Portal

**ChaloChale** is a responsive, feature-packed travel and tourism web application designed to offer users a seamless experience when discovering destinations, exploring holiday packages, calculating custom travel itineraries in real time, and making bookings.

---

## 🌟 Key Features

- **🎨 Premium UI & Design System**: Modern aesthetic with dynamic glassmorphism navigation, custom HSL color palette, polished typography (`Outfit` & `Plus Jakarta Sans`), and subtle entry animations.
- **🔍 Interactive Search & Dynamic Filtering**: Instant destination filtering across categories like *Beaches*, *Mountains*, and *Heritage & Culture*.
- **🧮 Live Booking Calculator**: Real-time pricing calculator on the booking page that updates costs based on selected packages, traveler count, date, and optional add-on services (e.g., travel insurance, private guide, luxury hotel upgrade).
- **🗺️ Comprehensive Destination Itineraries**: Interactive modal views displaying day-by-day travel schedules and highlights for popular travel spots.
- **📱 Fully Responsive**: Fully optimized across all screen sizes (mobile, tablet, desktop) using Bootstrap 5 grid layout.
- **🔐 Auth Gateway**: Tabbed user interface for seamless switching between *Sign In* and *Create Account* forms with mock validation.
- **📩 Interactive Contact Portal**: Multi-channel contact section with client form validation and integrated Google Maps embed.

---

- **Tech Stack**

- HTML5
- CSS3
- Bootstrap 5.3.8
- JavaScript (ES6)

---

## 📁 Project Structure

```text
chalochale/
│
├── css/
│   └── style.css            # Main custom stylesheet (Variables, Glassmorphic UI, Animations)
│
├── js/
│   └── script.js             # Core JavaScript (Live calculator, Filtering, Tab switching, Form handling)
│
├── images/
│   ├── Agra Taj Mahal.jpg    # Destination card asset
│   ├── Goa Beach.jpg         # Destination card asset
│   ├── Manali Hills.jpg      # Destination card asset
│   └── travel_hero.png       # Hero banner background asset
│
├── html/
│   ├── index.html            # Homepage (Hero, Search Bar, Features, Top Destinations, Reviews)
│   ├── about.html            # About Us (Story, Key Milestones, Team Members)
│   ├── destinations.html     # Destinations Catalog (Category Filter & Interactive Modals)
│   ├── packages.html         # Holiday Packages (Package Breakdown & Inclusions)
│   ├── booking.html          # Trip Reservation (Form & Dynamic Price Calculator)
│   ├── contact.html          # Support & Contact (Office Details, Contact Form, Google Map)
│   └── login.html            # User Portal (Tabbed Sign In / Registration)
│
└── README.md                 # Project documentation
```

---

## 📄 Pages Overview

| Page | Description |
| :--- | :--- |
| **[Home](html/index.html)** | Hero section with call-to-action buttons, instant search filter, feature grid, trending places, client testimonials, and newsletter sign-up. |
| **[About Us](html/about.html)** | Brand story, company growth statistics, core values, and executive leadership profiles. |
| **[Destinations](html/destinations.html)** | Destination gallery with category filtering buttons and pop-up modals for full day-by-day itineraries. |
| **[Packages](html/packages.html)** | Detailed holiday packages highlighting inclusions (hotels, meals, cabs, guides) and direct booking links. |
| **[Booking Portal](html/booking.html)** | Interactive reservation form with real-time automated pricing calculator and booking confirmation screen. |
| **[Contact](html/contact.html)** | Contact details, office hours, customer inquiry form, and interactive location map. |
| **[Login / Register](html/login.html)** | Authentication page with interactive tab switcher for existing users and new registrations. |

---

## 🛠️ Built With

- **HTML5**: Semantic document architecture.
- **CSS3 / Vanilla CSS**: Custom properties (CSS variables), glassmorphism, responsive media queries.
- **Bootstrap 5.3.8**: Flexbox grid system, navbar components, buttons, forms, modals, tooltips.
- **JavaScript (ES6)**: DOM events, URL search params parsing, live arithmetic calculation, dynamic markup rendering.
- **Font Awesome 7**: Vector icons for navigation, features, and UI badges.
- **Animate.css**: Smooth entrance animations for cards and headers.
- **Google Fonts**: `Outfit` (Headings) & `Plus Jakarta Sans` (Body text).

---

## 🚀 Getting Started

1. **Clone or Download** the repository to your local machine:
   ```bash
   git clone https://github.com/your-username/chalochale.git
   ```

2. **Navigate** into the project directory:
   ```bash
   cd chalochale
   ```

3. **Launch the Application**:
   - Open `html/index.html` directly in any web browser.
   - Alternatively, serve the project using VS Code **Live Server** extension or any local HTTP server:
     ```bash
     npx serve .
     ```

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
